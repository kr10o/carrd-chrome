// Pull-Only Published Carrd Harvester, Gemini Dynamic Autofill & AOT Manifest Compiler
export function stripCarrdImageQueryParams(urlStr) {
  return String(urlStr || "")
    .trim()
    .replace(/(\.(?:jpg|jpeg|png|webp|avif|gif))\?.*$/i, "$1");
}

export async function harvestPublishedCarrdSite(publicUrl) {
  const cleanUrl = String(publicUrl || "").trim();
  if (!/^https:\/\/[a-z0-9.-]+/i.test(cleanUrl)) {
    throw new Error("Enter a valid HTTPS published Carrd URL.");
  }

  const res = await fetch(cleanUrl, { headers: { Accept: "text/html" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${cleanUrl}`);

  const html = await res.text();
  const doc = new DOMParser().parseFromString(html, "text/html");

  const sections = Array.from(doc.querySelectorAll("section[id], [data-scroll-id]")).map((sec) => ({
    id: sec.id || sec.getAttribute("data-scroll-id") || "unnamed",
    textPreview: (sec.textContent || "").replace(/\s+/g, " ").trim().slice(0, 160)
  }));

  const galleryImages = Array.from(doc.querySelectorAll("#gallery img, .gallery img")).map((img) => {
    const rawSrc = img.getAttribute("data-src") || img.getAttribute("src") || "";
    const resolved = rawSrc ? new URL(rawSrc, cleanUrl).toString() : "";
    return {
      cleanUrl: stripCarrdImageQueryParams(resolved),
      alt: img.getAttribute("alt") || ""
    };
  });

  return {
    fetchedAt: new Date().toISOString(),
    sourceUrl: cleanUrl,
    sectionCount: sections.length,
    sections,
    galleryCount: galleryImages.length,
    galleryImages
  };
}

export async function geminiAutofillProduct(apiKey, productInput) {
  if (!apiKey) throw new Error("Save your Gemini API key in Tab 7 first.");

  // Discover active generateContent models dynamically (avoids retired model IDs)
  const modelsRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
  );
  if (!modelsRes.ok) throw new Error(`Gemini models list failed: HTTP ${modelsRes.status}`);
  const modelsData = await modelsRes.json();
  const supported = (modelsData.models || []).filter((m) =>
    (m.supportedGenerationMethods || []).includes("generateContent")
  );
  const chosenModel =
    supported.find((m) => /flash/i.test(m.name))?.name ||
    supported[0]?.name ||
    "models/gemini-3.8-flash";

  const prompt = [
    "Generate concise, high-converting e-commerce metadata for this product as strict JSON with keys: slug, short_description, image_alt.",
    `Title: ${productInput.title || "Studio Product"}`,
    `Category: ${productInput.category || "templates"}`
  ].join("\n");

  const genRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/${chosenModel}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    }
  );

  if (!genRes.ok) throw new Error(`Gemini generateContent failed: HTTP ${genRes.status}`);
  const genData = await genRes.json();
  const rawText = genData?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  return JSON.parse(rawText);
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}

export function compileAotManifestBundle({ domain, siteName, products, homeScene, paymentConfig }) {
  const cleanDomain = String(domain || "yourdomain.com").replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  const origin = `https://${cleanDomain}`;
  const now = new Date().toISOString();

  const normalizedProducts = products.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    short_description: p.short_description,
    price_cents: Number(p.price_cents),
    currency: "EUR",
    poster_webp_url: stripCarrdImageQueryParams(p.poster_webp_url),
    lqip_data_url: p.lqip_data_url || "",
    glb_url: p.glb_url || "",
    autoload_card_3d: Boolean(p.autoload_card_3d),
    image_alt: p.image_alt || p.title,
    variants: [
      {
        id: `var_${p.id}`,
        sku: p.sku,
        label: "Standard License",
        price_cents: Number(p.price_cents)
      }
    ]
  }));

  const catalogJson = {
    schema_version: "1.0.0",
    generated_at: now,
    payment_config: paymentConfig,
    products: normalizedProducts
  };

  // Pre-compile paste-only HTMLRewriter SEO routes for Tier 3 Cloudflare Worker
  const routes = {
    "/": {
      updated_at: now,
      head_html: [
        `<title>${escapeHtml(siteName)} — Interactive 3D E-Commerce</title>`,
        `<meta name="robots" content="index, follow" />`,
        `<meta name="description" content="Interactive 3D Carrd storefront with instant Croatian HUB-3A, Revolut QR, and ETH Wallet client-side receipts." />`,
        `<link rel="canonical" href="${origin}/" />`,
        homeScene.fallback_poster_url
          ? `<link rel="preload" as="image" href="${escapeAttr(homeScene.fallback_poster_url)}" />`
          : "",
        `<meta property="og:type" content="website" />`,
        `<meta property="og:title" content="${escapeAttr(siteName)}" />`,
        `<meta property="og:url" content="${origin}/" />`
      ]
        .filter(Boolean)
        .join("\n"),
      noscript_html: `<main><h1>${escapeHtml(siteName)}</h1><ul>${normalizedProducts
        .map((p) => `<li><a href="/product/${encodeURIComponent(p.slug)}">${escapeHtml(p.title)} (${(p.price_cents / 100).toFixed(2)} EUR)</a></li>`)
        .join("")}</ul></main>`
    }
  };

  for (const p of normalizedProducts) {
    const canonical = `${origin}/product/${encodeURIComponent(p.slug)}`;
    const priceEur = (p.price_cents / 100).toFixed(2);
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.title,
      description: p.short_description,
      image: p.poster_webp_url ? [p.poster_webp_url] : undefined,
      sku: p.variants[0].sku,
      offers: {
        "@type": "Offer",
        url: canonical,
        price: priceEur,
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock"
      }
    });

    routes[`/product/${p.slug}`] = {
      updated_at: now,
      head_html: [
        `<title>${escapeHtml(p.title)} | ${escapeHtml(siteName)}</title>`,
        `<meta name="robots" content="index, follow" />`,
        `<meta name="description" content="${escapeAttr(p.short_description)}" />`,
        `<link rel="canonical" href="${canonical}" />`,
        p.poster_webp_url ? `<link rel="preload" as="image" href="${escapeAttr(p.poster_webp_url)}" />` : "",
        `<meta property="og:type" content="product" />`,
        `<meta property="og:title" content="${escapeAttr(p.title)}" />`,
        p.poster_webp_url ? `<meta property="og:image" content="${escapeAttr(p.poster_webp_url)}" />` : "",
        `<script type="application/ld+json">${jsonLd}</script>`
      ]
        .filter(Boolean)
        .join("\n"),
      noscript_html: `<article><h1>${escapeHtml(p.title)}</h1><p>${escapeHtml(p.short_description)}</p><p>Price: ${priceEur} EUR</p></article>`
    };
  }

  // Pre-compile Lunr.js full-text search index inside Chrome Extension
  const lunrIndex = window.lunr(function () {
    this.ref("slug");
    this.field("title", { boost: 10 });
    this.field("category", { boost: 5 });
    this.field("short_description");
    for (const p of normalizedProducts) this.add(p);
  });

  return {
    catalogJson,
    sceneHomeJson: homeScene,
    seoRoutesJson: { generated_at: now, routes },
    searchIndexJson: lunrIndex.toJSON()
  };
}
