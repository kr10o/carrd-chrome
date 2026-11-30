/**
 * Lean 3-Tier Micro Cloudflare Free Tier Relay (~2% Workload)
 * - ZERO D1, ZERO Durable Objects, ZERO R2, ZERO KV reads on normal storefront traffic
 * - Uses Cloudflare Registrar Custom Domain caches.default to cache jsDelivr seo-routes.json & SSR HTML
 * - Passes through Carrd's 7 standards-only root files and native 301 Redirect shortlinks cleanly
 * - Parks remote buyer Ed25519-signed receipts & Carrd AJAX CRM leads into 7-day TTL DROPBOX_KV
 */

const SEO_CACHE_TTL_SECONDS = 300;
const HTML_CACHE_TTL_SECONDS = 300;
const CARRD_SHELL_TTL_SECONDS = 600;
const DROPBOX_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days auto-expiry safety net
const MAX_RECEIPT_DROP_BYTES = 750_000;       // ~550 KB PDF base64 + JSON envelope
const MAX_LEAD_DROP_BYTES = 24_000;

const CARRD_ROOT_SITE_FILES = new Set([
  "/service-worker.js",
  "/manifest.json",
  "/robots.txt",
  "/llms.txt",
  "/vcard.vcf",
  "/humans.txt",
  "/nostr.json",
  "/.well-known/nostr.json"
]);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();

    // 1. Canonicalize www -> apex
    if (url.hostname === `www.${env.SITE_DOMAIN}`) {
      url.hostname = env.SITE_DOMAIN;
      return Response.redirect(url.toString(), 301);
    }

    // 2. CORS preflight for Carrd preview domains & Chrome Extension diagnostics
    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: buildCorsHeaders(request, env) });
    }

    // 3. Lightweight Edge Health Endpoint
    if (url.pathname === "/api/health" && method === "GET") {
      return jsonResponse(
        { ok: true, mode: "lean-3-tier", domain: env.SITE_DOMAIN, kv_page_reads: 0 },
        200,
        request,
        env
      );
    }

    // 4. Dumb Drop-Box Endpoint (Receipts from Run Code + CRM Leads from Carrd Send-to-URL AJAX JSON)
    if (url.pathname === "/api/drop" && method === "POST") {
      return handleDropboxPost(request, env);
    }

    // 5. Dynamic /sitemap.xml generated from jsDelivr seo-routes.json (0 KV reads)
    if (url.pathname === "/sitemap.xml" && method === "GET") {
      return handleSitemapXml(env, ctx);
    }

    // 6. Pass through Carrd's 7 Standards-Only Root Site Files directly from origin
    if (CARRD_ROOT_SITE_FILES.has(url.pathname) && (method === "GET" || method === "HEAD")) {
      return proxyCarrdRootFile(request, env, url);
    }

    // 7. Pass through static Carrd media assets (/assets/images/*, favicons, fonts)
    if (
      url.pathname.startsWith("/assets/") ||
      /\.(jpg|jpeg|png|webp|avif|gif|svg|ico|css|js|woff2|woff|ttf)$/i.test(url.pathname)
    ) {
      return proxyStaticAsset(request, env, url);
    }

    // 8. Protect Carrd #gallery Asset Pool from duplicate search indexing
    if (url.pathname === "/gallery" || url.pathname === "/gallery/") {
      const originRes = await fetchCarrdShell(env, ctx);
      const headers = new Headers(originRes.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      headers.set("Cache-Control", "public, max-age=300");
      return new Response(originRes.body, { status: originRes.status, headers });
    }

    // 9. Clean-Path SSR SEO Routes (/, /product/:slug, /article/:slug)
    const cleanPath = normalizePath(url.pathname);
    const isSsrRoute =
      cleanPath === "/" ||
      cleanPath.startsWith("/product/") ||
      cleanPath.startsWith("/article/");

    if (isSsrRoute && (method === "GET" || method === "HEAD")) {
      return handlePasteOnlySeoPage(request, env, ctx, url, cleanPath);
    }

    // 10. Pass unmatched shortlinks (/revolut, /eth, /vcard) straight to Carrd so native 301 Redirects work
    if (method === "GET" || method === "HEAD") {
      return fetch(new URL(url.pathname + url.search, env.CARRD_ORIGIN).toString(), {
        method,
        redirect: "manual"
      });
    }

    return new Response("Method Not Allowed", { status: 405 });
  }
};

// ============================================================================
// PASTE-ONLY HTMLREWRITER SEO ENGINE (0 KV READS — POWERED BY CACHES.DEFAULT)
// ============================================================================
async function handlePasteOnlySeoPage(request, env, ctx, url, cleanPath) {
  const cache = caches.default;
  const viewParam = url.searchParams.get("view") || "";
  const slugParam = url.searchParams.get("slug") || "";
  const cacheKey = new Request(
    `https://${env.SITE_DOMAIN}/__ssr_v1${cleanPath}?v=${encodeURIComponent(viewParam)}&s=${encodeURIComponent(slugParam)}`,
    { method: "GET" }
  );

  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const [carrdRes, seoManifest] = await Promise.all([
    fetchCarrdShell(env, ctx),
    fetchSeoManifestFromJsDelivr(env, ctx)
  ]);

  if (!carrdRes.ok) {
    return new Response("Carrd origin temporarily unavailable", { status: 502 });
  }

  // Resolve route key from clean path or query parameter (?view=product&slug=...)
  let routeKey = cleanPath;
  if (cleanPath === "/" && (viewParam === "product" || viewParam === "article") && slugParam) {
    routeKey = `/${viewParam}/${slugParam}`;
  }

  const routeEntry =
    seoManifest?.routes?.[routeKey] ||
    seoManifest?.routes?.["/"] ||
    buildDefaultRouteFallback(env);

  const isNotFound = cleanPath !== "/" && !seoManifest?.routes?.[routeKey];
  const headHtml = routeEntry.head_html || "";
  const noscriptHtml = routeEntry.noscript_html || "";

  // Strip Carrd's staging `robots=noindex` Meta Tag + default tags before pasting pre-compiled SEO <head>
  const rewriter = new HTMLRewriter()
    .on("title", { element(el) { el.remove(); } })
    .on(
      'meta[name="robots"], meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]',
      { element(el) { el.remove(); } }
    )
    .on("head", {
      element(el) {
        if (headHtml) el.append(headHtml, { html: true });
      }
    })
    .on("#carrd-app-root", {
      element(el) {
        if (noscriptHtml) el.append(`<noscript>${noscriptHtml}</noscript>`, { html: true });
      }
    });

  const transformed = rewriter.transform(carrdRes);
  const headers = new Headers(transformed.headers);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", `public, max-age=${HTML_CACHE_TTL_SECONDS}, stale-while-revalidate=3600`);
  headers.set("X-Edge-Mode", "Lean-3Tier-PasteOnly");
  headers.delete("Content-Length");

  const finalRes = new Response(transformed.body, {
    status: isNotFound ? 404 : 200,
    headers
  });

  if (!isNotFound) {
    ctx.waitUntil(cache.put(cacheKey, finalRes.clone()));
  }
  return finalRes;
}

// ============================================================================
// DUMB DROP-BOX ENDPOINT: POST /api/drop (RECEIPTS & CARRD AJAX CRM LEADS)
// ============================================================================
async function handleDropboxPost(request, env) {
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_RECEIPT_DROP_BYTES) {
    return jsonResponse({ ok: false, error: "Payload exceeds maximum size limit." }, 413, request, env);
  }

  const rawText = await request.text();
  if (rawText.length > MAX_RECEIPT_DROP_BYTES) {
    return jsonResponse({ ok: false, error: "Payload exceeds maximum size limit." }, 413, request, env);
  }

  let payload;
  try {
    const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
    if (contentType.includes("application/x-www-form-urlencoded")) {
      payload = Object.fromEntries(new URLSearchParams(rawText).entries());
    } else {
      payload = JSON.parse(rawText);
    }
  } catch {
    return jsonResponse({ ok: false, error: "Malformed request payload." }, 400, request, env);
  }

  // Optional Cloudflare Turnstile server-side check when TURNSTILE_SECRET_KEY is configured
  const turnstileToken = payload?.turnstile_token || payload?.["cf-turnstile-response"] || "";
  if (env.TURNSTILE_SECRET_KEY && turnstileToken) {
    const validHuman = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, turnstileToken, request.headers.get("CF-Connecting-IP"));
    if (!validHuman) {
      return jsonResponse({ ok: false, error: "Turnstile verification failed." }, 403, request, env);
    }
  }

  const isReceipt = payload?.kind === "receipt" || Boolean(payload?.order_code && payload?.receipt_data);
  if (!isReceipt && rawText.length > MAX_LEAD_DROP_BYTES) {
    return jsonResponse({ ok: false, error: "CRM lead payload exceeds 24 KB limit." }, 413, request, env);
  }

  const now = new Date().toISOString();
  const ticketId = isReceipt
    ? sanitizeId(payload.order_code, 40)
    : `CRM-${new Date().getUTCFullYear()}-${randomHex(3)}`;

  if (!ticketId) {
    return jsonResponse({ ok: false, error: "Missing order_code or invalid identifier." }, 400, request, env);
  }

  const kvKey = isReceipt ? `drop:receipt:${ticketId}` : `drop:lead:${ticketId}`;
  const dropEnvelope = {
    kind: isReceipt ? "receipt" : "lead",
    ticket_id: ticketId,
    received_at: now,
    country: request.cf?.country || "HR",
    payload
  };

  await env.DROPBOX_KV.put(kvKey, JSON.stringify(dropEnvelope), {
    expirationTtl: DROPBOX_TTL_SECONDS
  });

  // HTTP 200 JSON satisfies Carrd Send-to-URL AJAX forms and expands {{crmlead_response.ticket_id}}
  return jsonResponse(
    {
      ok: true,
      ticket: {
        id: ticketId,
        kind: dropEnvelope.kind,
        eta: "24h",
        stored_at: now
      }
    },
    200,
    request,
    env
  );
}

// ============================================================================
// SITEMAP, CARRD ORIGIN & JSDELIVR CACHED FETCHERS
// ============================================================================
async function handleSitemapXml(env, ctx) {
  const manifest = await fetchSeoManifestFromJsDelivr(env, ctx);
  const origin = `https://${env.SITE_DOMAIN}`;
  const urls = [`<url><loc>${origin}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>`];

  if (manifest?.routes && typeof manifest.routes === "object") {
    for (const [path, meta] of Object.entries(manifest.routes)) {
      if (path === "/" || path === "/gallery") continue;
      const lastmod = meta?.updated_at ? `<lastmod>${escapeXml(meta.updated_at)}</lastmod>` : "";
      const priority = path.startsWith("/product/") ? "0.9" : "0.8";
      urls.push(`<url><loc>${origin}${escapeXml(path)}</loc>${lastmod}<priority>${priority}</priority></url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=1800"
    }
  });
}

async function fetchSeoManifestFromJsDelivr(env, ctx) {
  const cache = caches.default;
  const cacheKey = new Request(`https://${env.SITE_DOMAIN}/__seo_manifest_v1`, { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) {
    try { return await cached.json(); } catch {}
  }

  const base = String(env.JSDELIVR_DATA_BASE || "").replace(/\/+$/, "");
  if (!base) return null;

  try {
    const res = await fetch(`${base}/seo-routes.json`, {
      headers: { Accept: "application/json" }
    });
    if (!res.ok) return null;
    const text = await res.text();
    const parsed = JSON.parse(text);
    const cacheable = new Response(text, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": `public, max-age=${SEO_CACHE_TTL_SECONDS}`
      }
    });
    ctx.waitUntil(cache.put(cacheKey, cacheable));
    return parsed;
  } catch {
    return null;
  }
}

async function fetchCarrdShell(env, ctx) {
  const cache = caches.default;
  const shellKey = new Request(`https://${env.SITE_DOMAIN}/__carrd_shell_v1`, { method: "GET" });
  const cached = await cache.match(shellKey);
  if (cached) return cached;

  const originRes = await fetch(env.CARRD_ORIGIN, {
    headers: { Accept: "text/html", "User-Agent": "Cloudflare-Lean-3Tier/1.0" },
    redirect: "follow"
  });

  if (originRes.ok) {
    const cloneable = new Response(originRes.body, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": `public, max-age=${CARRD_SHELL_TTL_SECONDS}`
      }
    });
    ctx.waitUntil(cache.put(shellKey, cloneable.clone()));
    return cloneable;
  }
  return originRes;
}

async function proxyCarrdRootFile(request, env, url) {
  const originRes = await fetch(new URL(url.pathname, env.CARRD_ORIGIN).toString(), {
    method: request.method,
    headers: { Accept: request.headers.get("Accept") || "*/*" }
  });
  const headers = new Headers(originRes.headers);
  if (url.pathname === "/service-worker.js") {
    headers.set("Content-Type", "application/javascript; charset=utf-8");
    headers.set("Cache-Control", "no-cache, no-store, must-revalidate");
    headers.set("Service-Worker-Allowed", "/");
  } else {
    headers.set("Cache-Control", "public, max-age=1800");
  }
  return new Response(originRes.body, { status: originRes.status, headers });
}

async function proxyStaticAsset(request, env, url) {
  const originRes = await fetch(new URL(url.pathname + url.search, env.CARRD_ORIGIN).toString(), {
    method: request.method,
    headers: { Accept: request.headers.get("Accept") || "*/*" }
  });
  const headers = new Headers(originRes.headers);
  headers.set("Cache-Control", "public, max-age=86400, immutable");
  return new Response(originRes.body, { status: originRes.status, headers });
}

async function verifyTurnstile(secret, token, remoteIp) {
  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", token);
    if (remoteIp) form.set("remoteip", remoteIp);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form
    });
    const data = await res.json();
    return Boolean(data?.success);
  } catch {
    return false;
  }
}

// ============================================================================
// HELPERS
// ============================================================================
function buildDefaultRouteFallback(env) {
  const name = escapeXml(env.SITE_NAME || "Studio Architecture Store");
  const origin = `https://${env.SITE_DOMAIN}`;
  return {
    head_html: [
      `<title>${name}</title>`,
      `<meta name="robots" content="index, follow" />`,
      `<link rel="canonical" href="${origin}/" />`,
      `<meta property="og:title" content="${name}" />`,
      `<meta property="og:url" content="${origin}/" />`
    ].join("\n"),
    noscript_html: `<main><h1>${name}</h1><p>Enable JavaScript to browse the interactive 3D catalog and generate client-side receipts.</p></main>`
  };
}

function buildCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed =
    origin === `https://${env.SITE_DOMAIN}` ||
    origin === `https://www.${env.SITE_DOMAIN}` ||
    /^https:\/\/[a-z0-9-]+\.carrd\.co$/i.test(origin) ||
    origin.startsWith("chrome-extension://");

  return {
    "Access-Control-Allow-Origin": allowed ? origin : `https://${env.SITE_DOMAIN}`,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function jsonResponse(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...buildCorsHeaders(request, env)
    }
  });
}

function normalizePath(p) {
  const clean = p.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

function sanitizeId(v, max) {
  return String(v || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, max);
}

function randomHex(bytes) {
  const buf = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
