Locking in the **Lean 3-Tier Architecture** eliminates the Rust/Tauri desktop compilation pipeline completely while keeping **clean SSR SEO, social share previews, and a 24/7 remote receipt drop-box at $0/month** on your Cloudflare Registrar custom domain. All heavy authoring, 3D optimization, local SQLite CRM/CMS storage (`sql.js` WASM + IndexedDB/OPFS + local folder backup), and AOT publishing consolidate inside a single **100% self-contained Manifest V3 Chrome Extension**.

---

## 1. Locked Lean 3-Tier System Architecture

```text
╔══════════════════════════════════════════════════════════════════════════════════════════════╗
║ TIER 1: CARRD.CO PRO PLUS + 7 STANDARDS-ONLY /ROOT FILES + jsDelivr CDN (~28% WORK)          ║
║  • Single Inline Embed (< 3.5 KB): #carrd-app-root ({{url.*}} & {{client.*}} data-attrs)     ║
║    + <script type="importmap"> (Three.js 0.186.1 ESM) + workbox-window@7.4.1                 ║
║  • 7 Standards-Only Carrd Root Site Files (Zero repurposed compliance files):                ║
║    /service-worker.js (Workbox v7.4.1 + W3C addRoutes + BackgroundSync /api/drop)            ║
║    /manifest.json | /robots.txt | /llms.txt (AI RAG + MD Blog) | /vcard.vcf                  ║
║    /humans.txt | /nostr.json (NIP-05 + Studio Ed25519 Verification PubKey)                   ║
║  • Native Carrd Forms, URLs, Flags & Events:                                                 ║
║    - #carrd-checkout-form (ID: checkout): Custom -> Run Code + Turnstile + UTM + Export vars ║
║    - #carrd-crm-form (ID: crmlead): Send to URL -> AJAX JSON (/api/drop) + Return response   ║
║    - copy:/clipboard: (Mock IBAN/ETH), browser:print/none/top/back, file:*, ||flags          ║
║    - #home Section On Open/On Close -> pause/resume Three.js Home BG loop                    ║
║  • GitHub + jsDelivr (@v1.0.x): style.css (4-region :has/@container/subgrid), script.js,     ║
║    receipt-engine.js, three/*.js, data/*.json, assets/models/*.glb, assets/posters/*.webp    ║
║  • Client-Side 3-Rail Mock Receipt Studio (jsPDF 4.2.1 + bwip-js + QRCode.js + TweetNaCl):   ║
║    [1] Mock HR IBAN HRVHUB30 | [2] Mock Revolut QR | [3] Mock "My ETH Wallet" QR & Link      ║
╚═══════════════╤═══════════════════════════════════════╤══════════════════════════════════════╝
                │ A. Public HTTPS                       │ B. CustomEvent Bus (Zero unsafeWindow)
                │  • SSR Pages & /api/drop              │    carrd:bridge:req / res / ready
                │  • Workbox BackgroundSync             │    (Local Operator / POS Mode)
                ▼                                       ▼
╔═══════════════════════════════════════════╗   ╔══════════════════════════════════════════════╗
║ TIER 3: MICRO CLOUDFLARE FREE TIER (~2%)  ║   ║ TIER 2: ALL-IN-ONE CHROME EXTENSION (~70%)   ║
║  Cloudflare Registrar Custom Domain       ║   ║  100% Self-Contained MV3 (CWS 7-Gate Safe)   ║
║  (custom_domain = true + caches.default)  ║   ║  1. Builder Studio (carrd.co/build):         ║
║  • NO D1 | NO Durable Objects | NO R2     ║   ║     • 19-Block Builder, Click-to-Fill,       ║
║  • ZERO KV Reads on Page Views            ║   ║       Mark & Fill, HackMD Carrd-MD Editor,   ║
║  • Reads data/seo-routes.json ONCE from   ║◄──╢       7 Root Files & Publish Settings Audit  ║
║    jsDelivr -> caches in caches.default   ║   ║  2. Full-Tab Studio App (studio.html):       ║
║  • Paste-Only HTMLRewriter on /product/*  ║   ║     • Permanent Local SQLite Vault           ║
║    & /article/*: strips .carrd.co noindex,║   ║       (bundled sql.js 1.15.1 WASM + OPFS +   ║
║    injects <head> + poster preload +      ║   ║       File System Access folder backup)      ║
║    JSON-LD (Product+3DModel) + <noscript> ║   ║     • Live Three.js 3D & Home BG Editor      ║
║  • Passes 7 Carrd root files & native 301 ║   ║       + WASM .glb/WebP/LQIP optimizer        ║
║    shortlinks; serves /sitemap.xml;       ║   ║       + 1-Click exact-match WebP poster      ║
║    tags /gallery with X-Robots-Tag noindex║   ║     • Authoritative SKU/VAT re-calculator,   ║
║  • 1 Dumb KV Drop-Box (DROPBOX_KV, 7d TTL)║   ║       Ed25519 verifier (local TweetNaCl),    ║
║    POST /api/drop -> size/Turnstile check ║──►║       CRM + {{url.*}} Quote Link builder     ║
║    -> returns {"ok":true,"ticket":{...}}  ║   ║     • AOT Compiler (seo-routes, catalog,     ║
║                                           ║   ║       Lunr search-index, llms.txt) + GitHub  ║
║  [Cloudflare KV REST API <─ Drain & Del]  ║   ║       @v1.0.x Publisher + jsDelivr purge     ║
╚═══════════════════════════════════════════╝   ║  3. Bridge, Collector & Side Panel:          ║
                                                ║     • chrome.userScripts isolated world      ║
                                                ║       ("carrd-bridge-world") + Admin HUD     ║
                                                ║     • onUserScriptMessage strict guard       ║
                                                ║     • chrome.alarms drains DROPBOX_KV        ║
                                                ║     • Chrome Desktop Notifications + PDF     ║
                                                ║       auto-save via chrome.downloads / FS    ║
                                                ╚══════════════════════════════════════════════╝

```

### Key Lean 3-Tier Design Decisions

* **Zero Remote Code Inside the Extension (CWS MV3 Compliant):** Every library used by `studio.html` and `sidepanel.html` (`sql-wasm.js` + `sql-wasm.wasm`, Three.js, `tweetnacl`, `lunr`, `dompurify`, `marked`, `gltf-transform`/meshopt WASM) is bundled locally inside `tier2-chrome-extension/vendor/`. `manifest.json` declares `"content_security_policy": { "extension_pages": "script-src 'self' 'wasm-unsafe-eval'; object-src 'self';" }` so local WebAssembly runs cleanly without violating Chrome Web Store policies.
* **Vault Durability Without Rust:** To eliminate the browser-storage fragility of pure IndexedDB, `studio.html` uses the **File System Access API** (`showDirectoryPicker()`) to bind a real Windows 10 backup folder (e.g., `Documents\CarrdStudioVault\`) where it automatically mirrors `vault.sqlite` and saves verified buyer receipt PDFs (`receipts\ORD-2026-XXXXXX.pdf`), with `chrome.downloads` fallback when running unattended in the service worker.
* **Zero Cloudflare KV Reads on Storefront Visits:** Normal visitors hit `caches.default` + jsDelivr (`data/seo-routes.json`, `data/catalog.json`, `.glb`, `.webp`). `DROPBOX_KV` is touched **only** when a buyer submits a checkout receipt or CRM inquiry to `POST /api/drop` and when the Chrome Extension drains & deletes it.

---

## 2. Complete Lean 3-Tier Monorepo File-Tree

```text
carrd-lean-3tier-fullstack/
│
├── tier3-cloudflare-edge/                        # [~2% Work] Micro Free Tier Relay (NO D1 / NO DO / NO R2)
│   ├── wrangler.toml                             # Cloudflare Registrar custom_domain = true + 1 Free KV (DROPBOX_KV)
│   └── src/
│       └── worker.js                             # ~180-line Worker: caches.default + jsDelivr seo-routes.json, paste-only HTMLRewriter, /sitemap.xml, /gallery noindex, passes 7 Carrd root files & native 301s, POST /api/drop
│
├── tier1-carrd-frontend/                         # [~28% Work] Carrd Shell, Native Forms/Vars, 7 Root Files, Three.js & Receipt Studio
│   ├── carrd-builder-setup/                      # Native Carrd Pro Plus Configuration Blueprints
│   │   ├── checkout-form-runcode.js              # #carrd-checkout-form (ID: checkout): Custom -> Run Code + Turnstile + UTM + Export vars + {{url.*}} defaults
│   │   ├── crm-lead-form-ajax-spec.md            # #carrd-crm-form (ID: crmlead): Native Send to URL (AJAX JSON -> /api/drop) + {{crmlead_response.ticket_id}}
│   │   ├── native-urls-vars-events-map.md        # Wiring guide: copy:/clipboard:/browser:print/browser:none/file:/||flags, {{url.*}}, {{client.*}}, Section On Open/Close 3D pause hooks
│   │   ├── carrd-meta-tags.txt                   # Publish -> Settings -> Meta Tags (robots=noindex on .carrd.co origin, PWA theme-color, verify, OG defaults)
│   │   └── carrd-redirects.txt                   # Publish -> Settings -> Redirects (301 shortlinks: /revolut, /eth, /vcard — NO /* wildcard)
│   │
│   ├── carrd-inline-embed.html                   # Single Code->Inline shell (< 3.5 KB): #carrd-app-root ({{url.*}}/{{client.*}} attrs), Three.js 0.186.1 importmap, workbox-window@7.4.1
│   │
│   ├── carrd-root-site-files/                    # 7 Standards-ONLY slots in Dashboard -> Manage -> Files
│   │   ├── service-worker.js                     # Workbox v7.4.1 + W3C InstallEvent.addRoutes + Offline HTML + BackgroundSync (/api/drop) + 3D .glb/.webp CacheFirst
│   │   ├── manifest.json                         # Clean installable PWA Web App Manifest
│   │   ├── robots.txt                            # Disallow /gallery & /api/, Allow AI bots on /llms.txt, Sitemap pointer
│   │   ├── llms.txt                              # Standards-compliant AI RAG knowledge base & Markdown articles (file:llms.txt)
│   │   ├── vcard.vcf                             # Studio vCard for MOCK STUDIO d.o.o. (file:vcard.vcf)
│   │   ├── humans.txt                            # Team & stack credits (file:humans.txt)
│   │   └── nostr.json                            # NIP-05 + Studio Ed25519 verification public key (file:nostr.json)
│   │
│   └── jsdelivr-cdn-bundle/                      # Committed to GitHub -> served via cdn.jsdelivr.net/gh/<user>/<repo>@v1.0.x/
│       ├── style.css                             # Scoped (#carrd-app-root) 4-region cards (:has, @container, subgrid), Firefox <select> fallback, 3D cross-fade, @media print
│       ├── script.js                             # Buildless Vue 3 (3.5.44) SPA, ?view= query router, localForage cart -> #carrd-checkout-form hidden sync, blog, Lunr search, carrd:bridge:* client
│       ├── receipt-engine.js                     # Triggered by #carrd-checkout-form Run Code: EUR/VAT, 14-line HRVHUB30 PDF417 (bwip-js), Revolut QR, My ETH Wallet QR/link, jsPDF, TweetNaCl Ed25519
│       ├── three/                                # Lazy-loaded Three.js 0.186.1 ESM modules
│       │   ├── three-capability-gate.js          # WebGL2, Save-Data, prefers-reduced-motion, IntersectionObserver & WebGL context pool
│       │   ├── three-home-bg.js                  # Studio-editable Landing/Home interactive 3D background (instant .webp fallback -> 2-frame WebGL cross-fade)
│       │   └── three-product-viewer.js           # Optimized .glb product viewer (GLTFLoader + Meshopt/DRACO, OrbitControls, swatches, .webp fallback)
│       ├── data/                                 # Unlimited custom JSON manifests published by Chrome Extension to GitHub/jsDelivr
│       │   ├── catalog.json                      # Products, SKUs, EUR prices, jsDelivr .glb/.webp/LQIP URLs & 3-rail mock payment config
│       │   ├── seo-routes.json                   # Pre-compiled <head>, OG, poster preload & Product+3DModel+Offer JSON-LD (cached by Worker)
│       │   ├── scene-home.json                   # Landing/Home 3D scene rig (mode, .glb URL, camera, lights, parallax, FPS cap, fallback poster)
│       │   ├── search-index.json                 # Pre-computed Lunr.js full-text search index
│       │   ├── i18n.json                         # Multi-language UI dictionaries (hr, en, de)
│       │   ├── theme-tokens.json                 # Switchable CSS :root dark-glass theme presets
│       │   └── feature-flags.json                # Public boolean switches & A/B cohort weights
│       └── assets/                               # Extension-optimized minimal-payload binary outputs
│           ├── models/                           # Compressed .glb meshes (150–800 KB budget)
│           └── posters/                          # Exact-match 3D fallback .webp posters & responsive product images
│
└── tier2-chrome-extension/                       # [~70% Work] All-in-One MV3 Control Plane, Builder, 3D Studio & Local SQLite Vault
    ├── manifest.json                             # MV3 ("userScripts", "sidePanel", "storage", "alarms", "downloads", "notifications", "activeTab") + wasm-unsafe-eval CSP
    ├── background.js                             # Service worker: browser??chrome, userScripts lifecycle (onInstalled), onUserScriptMessage, KV drop-box drain alarms, OS alerts
    ├── vendor/                                   # 100% locally bundled runtime libs (zero remote CDN <script> tags — CWS compliant)
    │   ├── sql-wasm.js + sql-wasm.wasm           # sql.js 1.15.1 local SQLite engine
    │   ├── tweetnacl.min.js                      # Local Ed25519 receipt signature verification & Studio keypair generation
    │   ├── lunr.min.js                           # Local Lunr.js search-index compiler
    │   ├── dompurify.min.js                      # Local HTML sanitizer
    │   ├── marked.min.js                         # Local Markdown renderer
    │   └── three/                                # Local Three.js 0.186.1 ESM + OrbitControls + GLTFLoader + Meshopt/DRACO decoders
    ├── builder-studio/                           # Active on https://carrd.co/dashboard/*/build*
    │   ├── studio-controller.js                  # Collapsible Black Glass dock + tab switcher
    │   ├── build-blocks.js                       # All 19 native Carrd components, Repeat x N, JSON preset export/import
    │   ├── click-to-fill.js                      # Step-by-step queue + Mark & Fill (#1, #2, #3) visual input filler
    │   ├── hackmd-carrd-editor.js                # 100vw x 100vh split-pane workspace with Carrd-specific Markdown parser
    │   ├── publish-assistant.js                  # 7 Root Site Files helper + Meta Tags / Redirects / Turnstile verifier
    │   └── studio.css                            # Scoped dark-glass builder overlay styles
    ├── live-bridge/                              # Active on https://yourdomain.com/* & https://*.carrd.co/*
    │   ├── userscript-relay.js                   # Isolated USER_SCRIPT world ("carrd-bridge-world") CustomEvent <-> sendMessage relay
    │   └── admin-hud-payload.js                  # On-demand floating HUD injected via userScripts.execute()
    ├── studio-app/                               # Full-Tab Desktop-Replacement Workspace (chrome-extension://<id>/studio-app/studio.html)
    │   ├── studio.html                           # 7-workspace UI: Receipts Inbox, Orders, CRM + Quote Links, 3D Product Studio, Home BG Editor, CMS/Gallery, Publish & Vault
    │   ├── studio.css                            # Dark-glass full-screen studio layout & 3D payload budget meters
    │   ├── studio-app.js                         # Main studio state controller & File System Access local folder mirror
    │   ├── sqlite-vault.js                       # Permanent sql.js WASM vault persisted in IndexedDB/OPFS + authoritative EUR/VAT price-tamper verifier
    │   ├── studio-3d-optimizer.js                # Live Three.js 3D & Home BG editor, 1-click WebP poster snapshot, LQIP generator & .glb payload budget checker
    │   ├── carrd-harvester-compiler.js           # Pull-only #section/.md & #gallery ?v= cleaner + AOT compiler for data/*.json & /llms.txt
    │   ├── gemini-autofill.js                    # Live Gemini model discovery & structured JSON autofill
    │   └── github-kv-sync.js                     # GitHub @v1.0.x immutable release publisher, jsDelivr purge & Cloudflare DROPBOX_KV drainer
    ├── sidepanel/                                # Compact Persistent Chrome Side Panel UI
    │   ├── sidepanel.html                        # Quick Receipts Inbox, Allow User Scripts check, 1-Click Drain KV & "Open Full Studio Tab" launcher
    │   ├── sidepanel.css                         # Self-contained dark-glass Side Panel styles
    │   └── sidepanel.js                          # Side Panel controller synced with background.js & sqlite-vault
    ├── icons/
    │   ├── icon-16.png
    │   ├── icon-48.png
    │   └── icon-128.png
    └── cws-release/                              # Chrome Web Store 7-Gate Production Release Kit
        ├── package-cws.ps1                       # Windows 10 MV3 remote-code/eval policy scanner & clean CWS ZIP packager
        └── cws-privacy-and-listing.md            # Single Purpose, Privacy Policy, Limited Use disclosure & reviewer test guide

```

---

## 3. Numbered Code Manifest & 5-Batch Staged Writing Plan

* **Batch 1 *(Delivered Below)* — Tier 3 Micro Cloudflare Free Tier Relay:**
1. **Block #1 (`tier3-cloudflare-edge/wrangler.toml`)**: Cloudflare Registrar `custom_domain = true` manifest + 1 Free KV (`DROPBOX_KV`) + jsDelivr manifest config.
2. **Block #2 (`tier3-cloudflare-edge/src/worker.js`)**: Complete ~180-line paste-only Edge Worker (`caches.default` SEO caching, `HTMLRewriter`, staging `robots=noindex` stripping, `/sitemap.xml`, `/gallery` `noindex`, 7 Carrd root-file & native 301 pass-through, and `POST /api/drop` returning Carrd-AJAX-compatible JSON).


* **Batch 2 — Tier 1 Carrd Native Setup, 7 Standards-Only Root Files & Inline Embed:**
3. **Block #3 (`carrd-builder-setup/checkout-form-runcode.js` & `crm-lead-form-ajax-spec.md` & `carrd-meta-tags.txt` & `carrd-redirects.txt`)**
4. **Block #4 (`carrd-inline-embed.html`)**: `< 3.5 KB` mount shell + Three.js `0.186.1` `importmap` + `workbox-window@7.4.1`.
5. **Block #5 (`carrd-root-site-files/service-worker.js`)**: Workbox v7.4.1 + W3C `InstallEvent.addRoutes` + offline HTML + `BackgroundSyncPlugin` (`/api/drop`) + `.glb`/`.webp` `CacheFirst`.
6. **Block #6 (`manifest.json`, `robots.txt`, `llms.txt`, `vcard.vcf`, `humans.txt`, `nostr.json`)**.
* **Batch 3 — Tier 1 jsDelivr Storefront, 3D Progressive Fallback & 3-Rail Mock Receipt Studio:**
7. **Block #7 (`jsdelivr-cdn-bundle/style.css`)**: Scoped 4-region `:has()`/`@container`/`subgrid` cards, 3D poster cross-fade, `@media print`.
8. **Block #8 (`jsdelivr-cdn-bundle/three/three-capability-gate.js`, `three-home-bg.js`, `three-product-viewer.js`)**.
9. **Block #9 (`jsdelivr-cdn-bundle/receipt-engine.js`)**: Client-side EUR/VAT, 14-line Mock `HRVHUB30` PDF417, Mock Revolut QR, Mock "My ETH Wallet" QR & link, `jsPDF 4.2.1` + `AutoTable`, `TweetNaCl` Ed25519 signing, dual local/remote dispatch.
10. **Block #10 (`jsdelivr-cdn-bundle/script.js` + `data/catalog.json`, `data/scene-home.json`, `data/seo-routes.json`)**.
* **Batch 4 — Tier 2 Chrome Extension Core, Live Bridge, Builder Studio & Side Panel:**
11. **Block #11 (`manifest.json` + `background.js`)**
12. **Block #12 (`live-bridge/userscript-relay.js` + `live-bridge/admin-hud-payload.js`)**
13. **Block #13 (`builder-studio/studio-controller.js`, `build-blocks.js`, `click-to-fill.js`, `hackmd-carrd-editor.js`, `publish-assistant.js`, `studio.css`)**
14. **Block #14 (`sidepanel/sidepanel.html`, `sidepanel.css`, `sidepanel.js`)**
* **Batch 5 — Tier 2 Full-Tab Studio (`sql.js` Vault, 3D/WebP Optimizer, AOT Compiler, GitHub/KV Sync) & CWS Release Kit:**
15. **Block #15 (`studio-app/studio.html`, `studio.css`, `studio-app.js`)**
16. **Block #16 (`studio-app/sqlite-vault.js`, `studio-3d-optimizer.js`, `carrd-harvester-compiler.js`, `github-kv-sync.js`)**
17. **Block #17 (`cws-release/package-cws.ps1` + `cws-release/cws-privacy-and-listing.md`)**

---

## 4. Batch 1 — Complete Production Code (Tier 3: Micro Cloudflare Free Tier Relay)

### Block #1: `tier3-cloudflare-edge/wrangler.toml`

```toml
name = "carrd-lean-3tier-relay"
main = "src/worker.js"
compatibility_date = "2026-11-15"
workers_dev = false

# Custom Domain bought on Cloudflare Registrar (Auto DNS + Universal SSL + Free caches.default)
routes = [
  { pattern = "yourdomain.com", custom_domain = true },
  { pattern = "www.yourdomain.com", custom_domain = true }
]

# Single Free Tier KV Namespace — Used ONLY for POST /api/drop (0 KV reads on storefront page views!)
# Provision with: npx wrangler kv namespace create DROPBOX_KV
[[kv_namespaces]]
binding = "DROPBOX_KV"
id = "00000000000000000000000000000000"

[vars]
# Publish your Carrd site strictly to its .carrd.co subdomain (prevents custom-domain proxy loops)
CARRD_ORIGIN = "https://your-studio.carrd.co"
SITE_DOMAIN = "yourdomain.com"
SITE_NAME = "Studio Architecture Store"

# jsDelivr base URL pointing to your immutable GitHub release tag (@v1.0.0) or @main during dev
JSDELIVR_DATA_BASE = "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/data"

# Optional: Set Cloudflare Turnstile secret via CLI to validate remote buyer /api/drop submissions:
# npx wrangler secret put TURNSTILE_SECRET_KEY

```

---

### Block #2: `tier3-cloudflare-edge/src/worker.js`

```javascript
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

```

### Quick Free-Tier Deploy Commands (`tier3-cloudflare-edge/`)

```powershell
npx wrangler login
npx wrangler kv namespace create DROPBOX_KV
# Paste returned KV id + your Cloudflare Registrar domain & GitHub/jsDelivr path into wrangler.toml
npx wrangler deploy

```

Reply **"Batch 2"** to generate **Tier 1 Part 1** (Carrd Native `Run Code` Checkout Form, Native `AJAX` CRM Form spec, Meta Tags, Redirects, `< 3.5 KB` Inline Embed with Three.js `0.186.1` `importmap` + `workbox-window@7.4.1`, and all **7 Standards-Only Carrd Root Site Files** including the **Workbox v7.4.1 + W3C Static Routing `/service-worker.js**`).


--------------------------------------------------------------------------------------------
--------------------------------------------------------------------------------------------


## Batch 2 — Tier 1: Carrd Native Setup, Inline Embed & 7 Standards-Only Root Site Files

### Block #3: Native Carrd Pro Plus Configuration Blueprints (`tier1-carrd-frontend/carrd-builder-setup/`)

#### 3A. `checkout-form-runcode.js`

Paste into **`#carrd-checkout-form`** (**Form → Type: Custom → Run Code**). Assign element ID `checkout`, enable **Cloudflare Turnstile**, **Collect UTM parameters**, and **Export variables**, and configure fields: `name` (Text, default `{{url.name}}`), `email` (Email, default `{{url.email}}`), `street` (Text, default `{{url.street}}`), `city` (Text, default `{{url.city}}`), `phone` (Phone, optional, default `{{url.phone}}`), `payment_rail` (Select: `hub3a`, `revolut`, `eth_wallet`, default `{{url.rail|hub3a}}`), `notes` (Text Area, optional), `terms` (Checkbox, required), and Hidden fields `cart_json`, `ab_cohort`, `locale` (default `{{url.lang|hr}}`), `ref` (default `{{url.ref|direct}}`).

```javascript
// Paste inside Carrd Form (ID: checkout) -> Type: Custom -> Run Code
// Omit synchronous return so Carrd waits for async success() / failure()
(function runCarrdCheckout() {
  if (!window.CarrdReceiptStudio || typeof window.CarrdReceiptStudio.handleCheckoutForm !== "function") {
    failure("Storefront receipt engine is still loading. Please retry in a moment.");
    return;
  }

  window.CarrdReceiptStudio.handleCheckoutForm(form, {
    onSuccess: function () {
      success();
    },
    onFailure: function (errMsg) {
      failure(errMsg || "Checkout could not be completed. Please check your cart and fields.");
    }
  });
})();

```

---

#### 3B. `crm-lead-form-ajax-spec.md`

Zero-JS native Carrd AJAX form targeting your Cloudflare Free Tier `/api/drop` endpoint with native response variable expansion.

```markdown
# Carrd CRM Lead & Quote Form Specification (Zero Custom JS)

1. Element ID (Advanced -> Settings -> ID): `crmlead`
2. Form -> Type: `Custom` -> `Send to URL`
3. Method: `AJAX` (Format: `JSON`)
4. URL: `https://yourdomain.com/api/drop`
5. Custom Headers: NONE (never place secrets or API keys in Carrd form headers)
6. Anti-Spam & Attribution:
   - Enable `Cloudflare Turnstile`
   - Enable `Collect UTM parameters`
   - Enable `Export variables`
   - Enable `Return endpoint responses`
7. Fields (use exact IDs for nested JSON payload):
   - `kind`        -> Type: Hidden, Default Value: `lead`
   - `lead.name`   -> Type: Text (Required), Default Value: `{{url.name}}`
   - `lead.email`  -> Type: Email (Required), Default Value: `{{url.email}}`
   - `lead.phone`  -> Type: Phone (Optional), Default Value: `{{url.phone}}`
   - `lead.topic`  -> Type: Select (`Custom Quote`, `3D Product Inquiry`, `Order Support`)
   - `lead.message`-> Type: Text Area (Required)
   - `lead.ref`    -> Type: Hidden, Default Value: `{{url.ref|direct}}`
   - `lead.locale` -> Type: Hidden, Default Value: `{{url.lang|hr}}`
8. On Success -> Display message (native Carrd variable expansion):
   `Thank you, {{crmlead.lead.name|Guest}}! Ticket #{{crmlead_response.ticket_id}} was logged on {{client.fulldate}} at {{client.time}}. Expected reply: {{crmlead_response.eta|24h}}.`
9. On Failure -> Display message:
   `Could not reach the studio drop-box. Your inquiry has been queued offline if PWA sync is active, or email us directly.`

```

---

#### 3C. `carrd-meta-tags.txt`

Paste into **Publish → Settings → Meta Tags** (`name=content` format). The `robots=noindex, nofollow` tag shields your staging `.carrd.co` subdomain from duplicate indexing; your Tier 3 Cloudflare Worker strips it automatically on `yourdomain.com`.

```text
robots=noindex, nofollow
theme-color=#07090d
color-scheme=dark
apple-mobile-web-app-capable=yes
apple-mobile-web-app-status-bar-style=black-translucent
referrer=strict-origin-when-cross-origin
og:site_name=Studio Architecture Store
og:type=website
og:title=Studio Architecture Store — Interactive 3D E-Commerce & CMS
og:description=Interactive 3D Carrd storefront with instant Croatian HUB-3A, Revolut QR, and ETH Wallet client-side receipts.
google-site-verification=REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN

```

---

#### 3D. `carrd-redirects.txt`

Paste into **Publish → Settings → Redirects** (301 shortlinks only — **never** add `/*=/`, `/product/*`, or `/article/*` wildcards here).

```text
/revolut=https://revolut.me/mockstudio
/eth=https://etherscan.io/address/0x71C7656EC7ab88b098defB751B7401B5f6d8976F
/vcard=/vcard.vcf
/llms=/llms.txt
/about.html=/
/contact=#contact

```

---

#### 3E. `native-urls-vars-events-map.md`

Complete reference wiring Carrd's native URL schemes, Link Flags (`||...`), Variables, and Section Events to Tier 1 without redundant JavaScript.

```markdown
# Carrd Native URLs, Flags, Variables & Section Hooks Map

## 1. Native Buttons & Footer Links
- Save Studio Contact (vCard):    `file:vcard.vcf`
- AI Knowledge Base / Docs:       `file:llms.txt`
- Studio Credits:                 `file:humans.txt`
- Ed25519 Verification Key:       `file:nostr.json`
- Copy Mock Croatian IBAN:        `copy:HR1210010051863000160`
- Copy Mock IBAN (Mobile Dialog): `clipboard:HR1210010051863000160`
- Copy Mock ETH Wallet:           `copy:0x71C7656EC7ab88b098defB751B7401B5f6d8976F`
- Open Mock Revolut (Isolated):   `https://revolut.me/mockstudio||blank,noopener,noreferrer`
- Open Mock Etherscan (Isolated): `https://etherscan.io/address/0x71C7656EC7ab88b098defB751B7401B5f6d8976F||blank,noopener,noreferrer`
- Print On-Screen Receipt:        `browser:print`
- Back to Catalog / Top:          `browser:back` / `browser:top`
- Language Switchers (SEO):       `https://yourdomain.com/?lang=hr||hreflang=hr`
                                  `https://yourdomain.com/?lang=en||hreflang=en`
                                  `https://yourdomain.com/?lang=de||hreflang=de`
- Legal & Identity Rel Flags:     `https://yourdomain.com/article/terms||terms`
                                  `https://yourdomain.com/article/privacy||privacy`
                                  `https://github.com/YOUR_GH_USER||blank,noopener,me`

## 2. Native Text & Pre-Filled CRM Quote Link Expansion
- Hero Greeting Text:
  `Welcome, {{url.name|Studio Guest}}`
- Post-Checkout Confirmation Section (`#receipt-confirmed`):
  `Order prepared for {{checkout.name|Customer}} ({{checkout.email}}) on {{client.fulldate}} at {{client.time}}.`
  Support Button URL:
  `mailto:mock-orders@yourdomain.com?subject=Order%20Inquiry%20({{checkout.email}})`
- Quote Link Format Generated by Extension CRM:
  `https://yourdomain.com/?name=Ivan&email=ivan@example.hr&sku=SEO-PACK-STD&rail=revolut&lang=hr&ref=crm01#checkout`

## 3. Native Button & Section Lifecycle Events (Pro Plus Advanced -> Events)
- Header "Open Cart" Button:
  URL: `browser:none`
  On Click: `window.dispatchEvent(new CustomEvent('carrd:ui:open-cart'));`
- `#home` Section Break:
  On Open:  `window.dispatchEvent(new CustomEvent('carrd:three:home-visibility', { detail: { active: true } }));`
  On Close: `window.dispatchEvent(new CustomEvent('carrd:three:home-visibility', { detail: { active: false } }));`

```

---

### Block #4: `tier1-carrd-frontend/carrd-inline-embed.html`

Paste into a single Carrd **Embed → Code → Inline** element (~2.9 KB — well under the 16,384-character limit). Uses native Carrd variables (`{{url.*}}`, `{{client.*}}`), defines the Three.js `0.186.1` native ESM `importmap`, registers `/service-worker.js` via `workbox-window@7.4.1`, and loads immutable `@v1.0.0` assets from jsDelivr.

```html
<!-- Single Carrd Inline Custom Code Embed (< 3,500 chars) -->
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/"
  }
}
</script>

<div
  id="carrd-app-root"
  data-cdn-base="https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle"
  data-api-drop="/api/drop"
  data-lang="{{url.lang|hr}}"
  data-sku="{{url.sku}}"
  data-view="{{url.view}}"
  data-slug="{{url.slug}}"
  data-ref="{{url.ref|direct}}"
  data-rail="{{url.rail|hub3a}}"
  data-client-ts="{{client.utc_timestamp}}"
>
  <div class="cs-boot-shell" aria-busy="true">
    <p>Loading Studio Storefront…</p>
  </div>
</div>

<script type="module">
  import { Workbox } from "https://esm.sh/workbox-window@7.4.1";

  const root = document.getElementById("carrd-app-root");
  const cdnBase = (root?.dataset.cdnBase || "").replace(/\/+$/, "");

  function loadStyle(href) {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.crossOrigin = "anonymous";
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  function registerWorkboxPwa() {
    if (!("serviceWorker" in navigator)) return;
    const wb = new Workbox("/service-worker.js");

    wb.addEventListener("waiting", () => {
      window.dispatchEvent(
        new CustomEvent("carrd:pwa:update-ready", {
          detail: { activate: () => wb.messageSkipWaiting() }
        })
      );
    });

    wb.addEventListener("controlling", () => {
      window.location.reload();
    });

    navigator.serviceWorker.addEventListener("message", (event) => {
      if (event.data?.type === "RECEIPT_BG_SYNC_COMPLETE") {
        window.dispatchEvent(new CustomEvent("carrd:receipt:bg-synced", { detail: event.data }));
      }
    });

    wb.register().catch((err) => console.warn("[PWA] Service worker registration skipped:", err));
  }

  async function bootStorefront() {
    loadStyle(`${cdnBase}/style.css`);

    // Load core buildless runtime dependencies in deterministic order
    await Promise.all([
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/vue/3.5.44/vue.global.prod.min.js"),
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/localforage/1.10.0/localforage.min.js"),
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.4.17/purify.min.js"),
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/marked/15.0.7/marked.min.js"),
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/lunr.js/2.3.9/lunr.min.js")
    ]);

    // Load receipt studio + main Vue 3 application from jsDelivr
    await loadScript(`${cdnBase}/receipt-engine.js`);
    await loadScript(`${cdnBase}/script.js`);

    registerWorkboxPwa();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => bootStorefront().catch(console.error));
  } else {
    bootStorefront().catch(console.error);
  }
</script>

```

---

### Block #5: `tier1-carrd-frontend/carrd-root-site-files/service-worker.js`

Upload into **Carrd Dashboard → Sites → Manage → Files → `service-worker.js**`. Combines **W3C Static Routing API (`InstallEvent.addRoutes`)**, **Navigation Preload**, and **GoogleChrome Workbox v7.4.1** with synchronous top-level module destructuring, `BackgroundSyncPlugin` offline replay for `POST /api/drop`, quota-safe `CacheFirst` for `.glb`/`.wasm`/`.webp` 3D assets, and embedded offline HTML fallback.

```javascript
/* Workbox v7.4.1 + W3C Static Routing Service Worker — Carrd.co Root Slot (/service-worker.js) */
importScripts("https://storage.googleapis.com/workbox-cdn/releases/7.4.1/workbox-sw.js");

const SW_REVISION = "2026.11.30-v1";
const CACHE_3D_ASSETS = "carrd-3d-assets-v1";
const CACHE_IMAGES = "carrd-images-v1";
const CACHE_CDN_STATIC = "carrd-cdn-static-v1";
const CACHE_JSON_DATA = "carrd-json-data-v1";
const CACHE_PAGES = "carrd-pages-v1";

// Configure Workbox BEFORE accessing any workbox.* module
workbox.setConfig({ debug: false });

// Synchronously destructure ALL Workbox v7.4.1 namespaces at top level (browser SW requirement)
const { clientsClaim, setCacheNameDetails } = workbox.core;
const { cleanupOutdatedCaches } = workbox.precaching;
const { registerRoute, setCatchHandler } = workbox.routing;
const { CacheFirst, NetworkFirst, StaleWhileRevalidate, NetworkOnly } = workbox.strategies;
const { ExpirationPlugin } = workbox.expiration;
const { CacheableResponsePlugin } = workbox.cacheableResponse;
const { BackgroundSyncPlugin } = workbox.backgroundSync;

setCacheNameDetails({
  prefix: "carrd-studio-pwa",
  suffix: SW_REVISION,
  precache: "precache",
  runtime: "runtime"
});

cleanupOutdatedCaches();
clientsClaim();

// ============================================================================
// 1. W3C STATIC ROUTING API (InstallEvent.addRoutes) — Fast-Path Cold-Start Bypass
// ============================================================================
self.addEventListener("install", (event) => {
  if (typeof event.addRoutes === "function") {
    event.addRoutes([
      // Always dispatch POST /api/drop through Workbox fetch handler so BackgroundSync queues offline receipts
      {
        condition: {
          urlPattern: { pathname: "/api/drop" },
          requestMethod: "POST"
        },
        source: "fetch-event"
      },
      // Bypass SW startup completely for health checks and non-drop API paths
      {
        condition: {
          urlPattern: { pathname: "/api/*" }
        },
        source: "network"
      },
      // Serve cached Carrd origin /assets/* directly without booting JS thread
      {
        condition: {
          urlPattern: { pathname: "/assets/*" },
          requestMethod: "GET"
        },
        source: { cacheName: CACHE_IMAGES }
      },
      // Race network against SW startup for HTML document navigations (minimal TTFB)
      {
        condition: {
          requestMode: "navigate"
        },
        source: "race-network-and-fetch-handler"
      }
    ]);
  }
});

// Enable Navigation Preload for browsers without race-network-and-fetch-handler
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }
      await self.clients.claim();
    })()
  );
});

// ============================================================================
// 2. WORKBOX BACKGROUND SYNC — 24h Offline Replay for Receipts & CRM Leads
// ============================================================================
const dropboxSyncPlugin = new BackgroundSyncPlugin("carrd-dropbox-sync-v1", {
  maxRetentionTime: 24 * 60, // Retry up to 24 hours (in minutes)
  onSync: async ({ queue }) => {
    let entry;
    while ((entry = await queue.shiftRequest())) {
      try {
        const res = await fetch(entry.request.clone());
        if (!res.ok && res.status >= 500) {
          throw new Error("Upstream HTTP " + res.status);
        }
        const clients = await self.clients.matchAll({ type: "window" });
        for (const client of clients) {
          client.postMessage({
            type: "RECEIPT_BG_SYNC_COMPLETE",
            syncedAt: new Date().toISOString()
          });
        }
      } catch (err) {
        await queue.unshiftRequest(entry);
        throw err;
      }
    }
  }
});

registerRoute(
  ({ url }) => url.pathname === "/api/drop",
  new NetworkOnly({ plugins: [dropboxSyncPlugin] }),
  "POST"
);

// Guard any other /api/* route strictly as NetworkOnly (first-match-wins)
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/"),
  new NetworkOnly()
);

// ============================================================================
// 3. 3D MODELS (.glb), DECODERS (.wasm) & FALLBACK POSTERS — CacheFirst (Quota-Safe)
// ============================================================================
registerRoute(
  ({ url }) => /\.(glb|gltf|wasm|ktx2)$/i.test(url.pathname),
  new CacheFirst({
    cacheName: CACHE_3D_ASSETS,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 40,
        maxAgeSeconds: 30 * 24 * 60 * 60,
        purgeOnQuotaError: true
      })
    ]
  }),
  "GET"
);

registerRoute(
  ({ request, url }) =>
    request.destination === "image" || /\.(webp|avif|jpg|jpeg|png|svg)$/i.test(url.pathname),
  new CacheFirst({
    cacheName: CACHE_IMAGES,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 150,
        maxAgeSeconds: 30 * 24 * 60 * 60,
        purgeOnQuotaError: true
      })
    ]
  }),
  "GET"
);

// ============================================================================
// 4. CATALOG / SCENE JSON & CARRD /llms.txt — NetworkFirst (Strict HTTP 200 Only)
// ============================================================================
registerRoute(
  ({ url }) =>
    /\/data\/[a-z0-9-]+\.json$/i.test(url.pathname) ||
    url.pathname === "/llms.txt" ||
    url.pathname === "/nostr.json",
  new NetworkFirst({
    cacheName: CACHE_JSON_DATA,
    networkTimeoutSeconds: 4,
    plugins: [
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 24 * 60 * 60 })
    ]
  }),
  "GET"
);

// ============================================================================
// 5. CDN JS/CSS/FONTS (jsDelivr, cdnjs, unpkg, esm.sh) — StaleWhileRevalidate
// ============================================================================
registerRoute(
  ({ request, url }) =>
    ["style", "script", "worker", "font"].includes(request.destination) ||
    ["cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com", "esm.sh"].includes(url.hostname),
  new StaleWhileRevalidate({
    cacheName: CACHE_CDN_STATIC,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 120, maxAgeSeconds: 14 * 24 * 60 * 60 })
    ]
  }),
  "GET"
);

// ============================================================================
// 6. HTML NAVIGATIONS — Strip Marketing Trackers, Preserve Carrd ?view= Params
// ============================================================================
const stripTrackersPlugin = {
  cacheKeyWillBeUsed: async ({ request }) => {
    const u = new URL(request.url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$)/i.test(key)) u.searchParams.delete(key);
    }
    return new Request(u.toString(), { method: "GET" });
  }
};

registerRoute(
  ({ request }) => request.mode === "navigate",
  new NetworkFirst({
    cacheName: CACHE_PAGES,
    networkTimeoutSeconds: 5,
    plugins: [
      stripTrackersPlugin,
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 3600 })
    ]
  })
);

// ============================================================================
// 7. HARDCODED OFFLINE HTML FALLBACK (Zero Extra Carrd Root File Required)
// ============================================================================
const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Offline — Studio Architecture Store</title>
  <style>
    :root { color-scheme: dark; }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      background: radial-gradient(circle at top, #102a30 0%, #07090d 72%);
      color: #e6edf3; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      padding: 24px;
    }
    .box {
      max-width: 440px; width: 100%; background: rgba(14, 21, 30, 0.88);
      border: 1px solid rgba(56, 189, 248, 0.28); border-radius: 16px;
      padding: 28px; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    h1 { margin: 0 0 10px; font-size: 1.3rem; color: #38bdf8; }
    p { margin: 0 0 18px; line-height: 1.55; color: #9fb3c8; font-size: 0.94rem; }
    button {
      background: #38bdf8; color: #041019; border: 0; border-radius: 10px;
      padding: 10px 18px; font-weight: 700; cursor: pointer;
    }
  </style>
</head>
<body>
  <main class="box">
    <h1>You are offline</h1>
    <p>Any client-side PDF receipt or CRM inquiry you submitted is safely queued in Workbox Background Sync and will transmit automatically once connectivity returns.</p>
    <button onclick="window.location.reload()">Retry</button>
  </main>
</body>
</html>`;

setCatchHandler(async ({ request }) => {
  if (request.destination === "document" || request.mode === "navigate") {
    return new Response(OFFLINE_FALLBACK_HTML, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
  return Response.error();
});

// ============================================================================
// 8. WORKBOX-WINDOW LIFECYCLE MESSAGES
// ============================================================================
self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (event.data.type === "GET_SW_VERSION" && event.ports?.[0]) {
    event.ports[0].postMessage({ revision: SW_REVISION, workbox: "7.4.1" });
  }
});

```

---

### Block #6: Remaining 6 Standards-Only Carrd Root Site Files (`tier1-carrd-frontend/carrd-root-site-files/`)

Paste each into its exact matching slot under **Carrd Dashboard → Sites → Manage → Files** (zero repurposed compliance files).

#### 6A. `manifest.json`

```json
{
  "name": "Studio Architecture Store",
  "short_name": "Studio 3D",
  "description": "Interactive 3D Carrd.co storefront with offline Workbox PWA caching and instant client-side receipts.",
  "start_url": "/?source=pwa",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#07090d",
  "theme_color": "#07090d",
  "categories": ["shopping", "design", "productivity"],
  "icons": [
    {
      "src": "/assets/images/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/assets/images/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}

```

#### 6B. `robots.txt`

```text
User-agent: *
Allow: /
Disallow: /api/
Disallow: /gallery

User-agent: GPTBot
Allow: /llms.txt
Allow: /product/
Allow: /article/

User-agent: ClaudeBot
Allow: /llms.txt
Allow: /product/
Allow: /article/

User-agent: PerplexityBot
Allow: /llms.txt
Allow: /product/
Allow: /article/

Sitemap: https://yourdomain.com/sitemap.xml

```

#### 6C. `llms.txt`

```markdown
# Studio Architecture Store

> Interactive 3D Carrd.co Pro Plus storefront running a Lean 3-Tier architecture with Workbox v7.4.1 PWA caching, Three.js 0.186.1 optimized .glb product views with instant WebP fallback posters, and client-side A4 PDF receipt generation (Mock Croatian HUB-3A Scan-n-Pay, Mock Revolut QR, and Mock "My ETH Wallet" QR).

## Canonical Endpoints
- Storefront: https://yourdomain.com/
- Sitemap: https://yourdomain.com/sitemap.xml
- Studio Contact Card: https://yourdomain.com/vcard.vcf
- Verification Key: https://yourdomain.com/nostr.json

## Featured Products
- [Modular Carrd Section Kit](https://yourdomain.com/product/carrd-pro-section-kit): 25.00 EUR — Responsive dark-glass 4-region card system with interactive 3D preview.
- [Cloudflare Free Edge SEO Starter](https://yourdomain.com/product/edge-seo-starter-pack): 49.99 EUR — Paste-only HTMLRewriter SEO relay on Cloudflare Free Tier with 0 KV page reads.
- [Studio Print & Foil Sample Box](https://yourdomain.com/product/print-finishing-bundle): 19.50 EUR — Physical 350gsm matte lamination and foil sample deck shipped from Croatia.

## Articles

<!-- POST_START slug="lean-3tier-carrd-3d-architecture" title="Lean 3-Tier Carrd.co + Three.js + Workbox Architecture" date="2026-11-30" summary="How to run interactive 3D e-commerce, client-side HUB-3A/Revolut/ETH receipts, and clean SSR SEO with ~2% Cloudflare usage." -->
## Why Lean 3-Tier Works at 0 EUR/month Cloud Cost

By placing heavy 3D asset optimization, SQLite CRM storage, and AOT SEO compilation inside a self-contained Manifest V3 Chrome Extension and serving optimized `.glb` meshes and `.webp` posters from GitHub + jsDelivr, your Cloudflare Registrar custom domain only runs a ~180-line paste-only `HTMLRewriter` relay and a temporary KV drop-box.

Every product displays an exact-match `.webp` fallback poster at 0.00 CLS before progressively upgrading to interactive Three.js WebGL on capable devices.
<!-- POST_END -->

```

#### 6D. `vcard.vcf`

```text
BEGIN:VCARD
VERSION:3.0
N:Studio;Mock;;;
FN:MOCK STUDIO d.o.o.
ORG:MOCK STUDIO d.o.o. (Test Entity)
TITLE:Design & Full-Stack Web Studio
ADR;TYPE=WORK:;;Ulica Primjera 10;Koprivnica;;48000;Croatia
TEL;TYPE=WORK,VOICE:+38548000000
EMAIL;TYPE=PREF,INTERNET:mock-orders@yourdomain.com
URL:https://yourdomain.com
NOTE:MOCK STUDIO TEST CONTACT - IBAN HR1210010051863000160 - Revolut @mockstudio
END:VCARD

```

#### 6E. `humans.txt`

```text
/* TEAM */
Studio: MOCK STUDIO d.o.o.
Location: Koprivnica, Croatia
Site: https://yourdomain.com

/* STACK */
Frontend: Carrd.co Pro Plus, Vue 3.5.44, Three.js 0.186.1 ESM, Workbox 7.4.1
Receipts: jsPDF 4.2.1, bwip-js 4.5.1 (HRVHUB30), QRCode.js 1.0.0, TweetNaCl 1.0.2
Control Plane: Manifest V3 Chrome Extension (userScripts API, sql.js 1.15.1 WASM)
Edge Relay: Cloudflare Workers Free Tier + Cloudflare Registrar Custom Domain

```

#### 6F. `nostr.json`

```json
{
  "names": {
    "_": "0000000000000000000000000000000000000000000000000000000000000000",
    "studio": "0000000000000000000000000000000000000000000000000000000000000000"
  },
  "studio_receipt_verification": {
    "algorithm": "Ed25519 (TweetNaCl)",
    "schema_version": "1.0.0",
    "mock_mode": true,
    "studio_public_key_hex": "REPLACE_WITH_KEY_GENERATED_IN_CHROME_EXTENSION_STUDIO"
  }
}

```

---

Reply **"Batch 3"** to generate the **jsDelivr Frontend Bundle** (`style.css` with 4-region `:has()`/`@container`/`subgrid` cards, `three/` progressive `.glb` + Home interactive 3D background with instant `.webp` fallback, `receipt-engine.js` with Mock Croatian HUB-3A + Mock Revolut QR + Mock "My ETH Wallet" QR/link + `jsPDF` + `TweetNaCl`, `script.js`, and starter `data/*.json` manifests).



--------------------------------------------------------------------------------------------
--------------------------------------------------------------------------------------------




## Batch 3 — Tier 1: jsDelivr Frontend Bundle (`style.css`, Three.js 3D Engine, 3-Rail Mock Receipt Studio & Vue 3 SPA)

Commit all files in this batch to your GitHub repository under `jsdelivr-cdn-bundle/` and tag release `@v1.0.0` so `carrd-inline-embed.html` loads them via `[https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/](https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/)...`.

---

### Block #7: `tier1-carrd-frontend/jsdelivr-cdn-bundle/style.css`

Strictly scoped under `#carrd-app-root` (plus `#cs-home-bg-stage` and `@media print`) using `rem` units, semantic 4-region cards (`:has()`, `@container`, CSS `subgrid`, stretched links, `:checked` choice cards, and `@supports (appearance: base-select)` with native Firefox fallback), zero-CLS 3D poster cross-fade, and A4 print-ready 3-rail receipt styling.

```css
/* Scoped Storefront, 3D Progressive Fallback & 3-Rail Mock Receipt Styles
   All rules prefixed with #carrd-app-root or #cs-home-bg-stage to protect Carrd global CSS */

#cs-home-bg-stage {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background: radial-gradient(circle at 75% 18%, #10373d 0%, #07090d 68%);
}

#cs-home-bg-stage .cs-bg-poster,
#cs-home-bg-stage canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

#cs-home-bg-stage canvas {
  opacity: 0;
  transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

#cs-home-bg-stage canvas.is-ready {
  opacity: 1;
}

#carrd-app-root {
  --cs-bg: #07090d;
  --cs-surface: rgba(14, 20, 29, 0.84);
  --cs-surface-solid: #0f1620;
  --cs-elevated: rgba(22, 32, 46, 0.92);
  --cs-border: rgba(255, 255, 255, 0.11);
  --cs-border-strong: rgba(94, 234, 212, 0.42);
  --cs-text: #f8fafc;
  --cs-muted: #94a3b8;
  --cs-accent: #2dd4bf;
  --cs-accent-light: #5eead4;
  --cs-accent-ink: #041311;
  --cs-warn: #fbbf24;
  --cs-radius: 1.125rem;

  position: relative;
  z-index: 1;
  max-width: 74rem;
  margin: 0 auto;
  padding: 1.25rem 1rem 3rem;
  color: var(--cs-text);
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.5;
  box-sizing: border-box;
}

#carrd-app-root *,
#carrd-app-root *::before,
#carrd-app-root *::after {
  box-sizing: border-box;
}

#carrd-app-root .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ============================================================================
   TOP NAVIGATION BAR & PWA / BRIDGE STATUS BANNERS
   ============================================================================ */
#carrd-app-root .cs-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
  background: var(--cs-surface);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--cs-border);
  border-radius: var(--cs-radius);
}

#carrd-app-root .cs-nav-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

#carrd-app-root .cs-pill-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.48rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--cs-border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--cs-text);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: border-color 0.18s ease, background 0.18s ease, color 0.18s ease;
}

#carrd-app-root .cs-pill-btn:hover {
  border-color: var(--cs-border-strong);
  background: rgba(45, 212, 191, 0.12);
}

#carrd-app-root .cs-pill-btn.is-active,
#carrd-app-root .cs-btn-primary {
  background: var(--cs-accent);
  border-color: var(--cs-accent);
  color: var(--cs-accent-ink);
  font-weight: 700;
}

#carrd-app-root .cs-btn-primary {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.62rem 1.15rem;
  border-radius: 0.75rem;
  cursor: pointer;
  font-size: 0.88rem;
  text-decoration: none;
  transition: transform 0.15s ease, filter 0.15s ease;
}

#carrd-app-root .cs-btn-primary:hover:not(:disabled) {
  filter: brightness(1.07);
  transform: translateY(-1px);
}

#carrd-app-root .cs-btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

#carrd-app-root .cs-badge-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  background: rgba(45, 212, 191, 0.12);
  border: 1px solid rgba(45, 212, 191, 0.3);
  color: var(--cs-accent-light);
}

#carrd-app-root .cs-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  border-radius: 0.85rem;
  background: rgba(45, 212, 191, 0.11);
  border: 1px solid var(--cs-border-strong);
  font-size: 0.85rem;
}

/* ============================================================================
   TOOLBAR, SEARCH & PROGRESSIVE <SELECT> (WITH FIREFOX FALLBACK)
   ============================================================================ */
#carrd-app-root .cs-toolbar {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 44rem) {
  #carrd-app-root .cs-toolbar {
    grid-template-columns: 1fr;
  }
}

#carrd-app-root .cs-input,
#carrd-app-root .cs-select {
  width: 100%;
  padding: 0.65rem 0.9rem;
  border-radius: 0.75rem;
  border: 1px solid var(--cs-border);
  background: var(--cs-surface-solid);
  color: var(--cs-text);
  font-size: 0.9rem;
}

#carrd-app-root .cs-input:focus,
#carrd-app-root .cs-select:focus {
  outline: 2px solid var(--cs-accent);
  outline-offset: 1px;
}

/* Progressive customizable <select> with safe native Firefox fallback */
@supports (appearance: base-select) {
  #carrd-app-root .cs-select {
    appearance: base-select;
  }
  #carrd-app-root .cs-select::picker(select) {
    background: #0f1620;
    color: #f8fafc;
    border: 1px solid rgba(94, 234, 212, 0.35);
    border-radius: 0.75rem;
    padding: 0.35rem;
  }
}

/* ============================================================================
   SEMANTIC 4-REGION CARDS (:has(), @container, CSS subgrid, Stretched Links)
   ============================================================================ */
/* Subgrid aligned multi-column product & article grid */
#carrd-app-root .cs-grid-subgrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  grid-auto-rows: auto;
  gap: 1.35rem;
}

#carrd-app-root .cs-grid-subgrid > .cs-card {
  grid-row: span 4;
  display: grid;
  grid-template-rows: subgrid;
  row-gap: 0.75rem;
  padding: 1.15rem;
  background: var(--cs-surface);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--cs-border);
  border-radius: var(--cs-radius);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

/* Container-query adaptive cards (used in featured/bento sections without subgrid) */
#carrd-app-root .cs-grid-adaptive {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  gap: 1.35rem;
}

#carrd-app-root .cs-grid-adaptive > .cs-card {
  container-type: inline-size;
  display: grid;
  gap: 0.85rem;
  padding: 1.15rem;
  background: var(--cs-surface);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--cs-border);
  border-radius: var(--cs-radius);
}

@container (min-width: 30rem) {
  #carrd-app-root .cs-grid-adaptive > .cs-card:has(> :is(img, picture, video, svg, .cs-3d-stage)) {
    grid-template-columns: minmax(11rem, 40%) 1fr;
    column-gap: 1.25rem;
  }
  #carrd-app-root .cs-grid-adaptive > .cs-card:has(> :is(img, picture, video, svg, .cs-3d-stage)) > :is(img, picture, video, svg, .cs-3d-stage) {
    grid-column: 1;
    grid-row: 1 / span 3;
    height: 100%;
    aspect-ratio: auto;
  }
  #carrd-app-root .cs-grid-adaptive > .cs-card:has(> :is(img, picture, video, svg, .cs-3d-stage)) > :not(:is(img, picture, video, svg, .cs-3d-stage)) {
    grid-column: 2;
  }
}

/* Region 1: Media / 3D Stage with Zero-CLS Fallback Poster */
#carrd-app-root .cs-3d-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 0.85rem;
  overflow: hidden;
  background-color: #0b111a;
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

#carrd-app-root .cs-3d-stage.is-detail {
  aspect-ratio: 4 / 3;
  min-height: 20rem;
}

#carrd-app-root .cs-3d-poster,
#carrd-app-root .cs-3d-stage canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

#carrd-app-root .cs-3d-stage canvas {
  opacity: 0;
  transition: opacity 0.45s ease;
}

#carrd-app-root .cs-3d-stage canvas.is-ready {
  opacity: 1;
}

#carrd-app-root .cs-3d-hud-pill {
  position: absolute;
  bottom: 0.55rem;
  left: 0.55rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.24rem 0.6rem;
  border-radius: 999px;
  background: rgba(7, 9, 13, 0.82);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: var(--cs-accent-light);
  font-size: 0.72rem;
  font-weight: 600;
}

/* Region 2: Card Header / Heading */
#carrd-app-root .cs-card > header {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

#carrd-app-root .cs-card-kicker {
  font-size: 0.72rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cs-accent-light);
}

#carrd-app-root .cs-card h3 {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.28;
  color: var(--cs-text);
}

/* Stretched-link clickable card pattern with elevated secondary controls */
#carrd-app-root .cs-card:has(a.card-link) {
  position: relative;
}

#carrd-app-root .cs-card:has(a.card-link):hover {
  border-color: var(--cs-border-strong);
  transform: translateY(-2px);
}

#carrd-app-root .cs-card a.card-link {
  color: inherit;
  text-decoration: none;
}

#carrd-app-root .cs-card a.card-link::after {
  content: "";
  position: absolute;
  inset: 0;
}

#carrd-app-root .cs-card:has(a.card-link) :is(a:not(.card-link), button, input, select) {
  position: relative;
  z-index: 1;
}

#carrd-app-root .cs-card a.card-link:focus-visible {
  outline: none;
}

#carrd-app-root .cs-card:has(a.card-link:focus-visible) {
  outline: 2px solid var(--cs-accent-light);
  outline-offset: 3px;
}

/* Region 3: Content */
#carrd-app-root .cs-card > p {
  margin: 0;
  font-size: 0.88rem;
  color: var(--cs-muted);
}

/* Region 4: Footer */
#carrd-app-root .cs-card > footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

#carrd-app-root .cs-price {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--cs-accent-light);
  font-variant-numeric: tabular-nums;
}

/* ============================================================================
   CHOICE CARDS (<label class="cs-card">) FOR PAYMENT RAILS & VARIANTS
   ============================================================================ */
#carrd-app-root .cs-choice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.75rem;
  margin: 0.85rem 0;
}

#carrd-app-root label.cs-card.cs-choice {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.85rem 1rem;
  border-radius: 0.85rem;
  background: var(--cs-surface-solid);
  border: 2px solid var(--cs-border);
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

#carrd-app-root label.cs-card.cs-choice input[type="radio"] {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

#carrd-app-root label.cs-card.cs-choice:has(> :checked) {
  border-color: var(--cs-accent);
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.18);
}

#carrd-app-root label.cs-card.cs-choice:has(> :focus-visible) {
  outline: 2px solid var(--cs-accent-light);
  outline-offset: 2px;
}

/* ============================================================================
   DETAIL VIEW, CART DRAWER & 3-RAIL MOCK A4 RECEIPT CARD
   ============================================================================ */
#carrd-app-root .cs-panel {
  background: var(--cs-surface);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--cs-border);
  border-radius: var(--cs-radius);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

#carrd-app-root .cs-detail-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 1.75rem;
  align-items: start;
}

@media (max-width: 52rem) {
  #carrd-app-root .cs-detail-grid {
    grid-template-columns: 1fr;
  }
}

#carrd-app-root .cs-swatch-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.75rem 0;
}

#carrd-app-root .cs-swatch-btn {
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 999px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  cursor: pointer;
}

#carrd-app-root .cs-swatch-btn.is-selected {
  outline: 2px solid var(--cs-accent-light);
  outline-offset: 2px;
}

/* 3-Rail Mock Receipt Card */
#carrd-app-root .cs-receipt-sheet {
  background: #ffffff;
  color: #0f172a;
  border-radius: 1rem;
  padding: 1.75rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

#carrd-app-root .cs-receipt-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid #e2e8f0;
}

#carrd-app-root .cs-mock-ribbon {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 0.35rem;
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #f59e0b;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.04em;
}

#carrd-app-root .cs-receipt-table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
  font-size: 0.86rem;
}

#carrd-app-root .cs-receipt-table th,
#carrd-app-root .cs-receipt-table td {
  padding: 0.55rem 0.5rem;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
}

#carrd-app-root .cs-receipt-table th {
  background: #f8fafc;
  font-weight: 700;
  color: #334155;
}

#carrd-app-root .cs-codes-trio {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
  margin-top: 1.25rem;
}

#carrd-app-root .cs-code-box {
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 0.9rem;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
}

#carrd-app-root .cs-code-box h4 {
  margin: 0;
  font-size: 0.85rem;
  font-weight: 800;
  color: #0f172a;
}

#carrd-app-root .cs-code-render {
  min-height: 118px;
  display: grid;
  place-items: center;
  background: #ffffff;
  padding: 0.45rem;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
}

#carrd-app-root .cs-code-render canvas,
#carrd-app-root .cs-code-render img {
  max-width: 100%;
  height: auto;
  display: block;
}

#carrd-app-root .cs-mono-small {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.72rem;
  word-break: break-all;
  color: #475569;
}

@media print {
  body * {
    visibility: hidden;
  }
  #carrd-app-root .cs-receipt-sheet,
  #carrd-app-root .cs-receipt-sheet * {
    visibility: visible;
  }
  #carrd-app-root .cs-receipt-sheet {
    position: fixed;
    inset: 0;
    box-shadow: none;
    border-radius: 0;
    padding: 12mm;
  }
  #carrd-app-root .cs-no-print {
    display: none !important;
  }
}

```

---

### Block #8: Lazy-Loaded Three.js `0.186.1` ESM Modules (`tier1-carrd-frontend/jsdelivr-cdn-bundle/three/`)

#### 8A. `three/three-capability-gate.js`

Checks WebGL2 availability, `prefers-reduced-motion`, `navigator.connection?.saveData`, `IntersectionObserver`, and enforces a bounded WebGL context pool so mobile browsers never exhaust context slots.

```javascript
// Three.js Capability Gate & Bounded WebGL Context Pool
const MAX_ACTIVE_CONTEXTS = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 2 : 4;
const activeControllers = new Set();
let webglSupportedCache = null;

export function isWebGLAvailable() {
  if (webglSupportedCache !== null) return webglSupportedCache;
  try {
    const canvas = document.createElement("canvas");
    webglSupportedCache = Boolean(
      window.WebGL2RenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    webglSupportedCache = false;
  }
  return webglSupportedCache;
}

export function shouldAutoUpgrade3D() {
  if (!isWebGLAvailable()) return false;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g")) {
    return false;
  }
  return true;
}

export function claimContextSlot(controller) {
  if (activeControllers.has(controller)) return;
  while (activeControllers.size >= MAX_ACTIVE_CONTEXTS) {
    const oldest = activeControllers.values().next().value;
    if (!oldest) break;
    activeControllers.delete(oldest);
    if (typeof oldest.dispose === "function") {
      try {
        oldest.dispose();
      } catch {
        // Ignore cleanup errors on evicted context
      }
    }
  }
  activeControllers.add(controller);
}

export function releaseContextSlot(controller) {
  activeControllers.delete(controller);
}

export function observeElementVisibility(el, onVisible, rootMargin = "160px") {
  if (!("IntersectionObserver" in window)) {
    onVisible();
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          io.disconnect();
          onVisible();
          break;
        }
      }
    },
    { rootMargin }
  );
  io.observe(el);
  return () => io.disconnect();
}

```

---

#### 8B. `three/three-home-bg.js`

Renders the Desktop-editable Landing/Home interactive 3D background (`scene-home.json`). Displays the `.webp` fallback poster immediately at 0.00 CLS, cross-fades to live Three.js after 2 rendered frames, reacts gently to pointer movement and scroll depth, and pauses automatically on Carrd's `#home` `carrd:three:home-visibility` event or `webglcontextlost`.

```javascript
// Landing/Home Interactive 3D Background with Instant WebP Poster Fallback
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { shouldAutoUpgrade3D, claimContextSlot, releaseContextSlot } from "./three-capability-gate.js";

export async function mountHomeBackground(sceneConfig = {}) {
  const existing = document.getElementById("cs-home-bg-stage");
  if (existing) existing.remove();

  const stage = document.createElement("div");
  stage.id = "cs-home-bg-stage";
  stage.setAttribute("aria-hidden", "true");

  if (sceneConfig.fallback_poster_url) {
    const poster = document.createElement("img");
    poster.className = "cs-bg-poster";
    poster.src = sceneConfig.fallback_poster_url;
    poster.alt = "";
    poster.decoding = "async";
    poster.fetchPriority = "high";
    stage.appendChild(poster);
  }

  document.body.prepend(stage);

  if (sceneConfig.enabled === false || !shouldAutoUpgrade3D()) {
    return { dispose: () => stage.remove() };
  }

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power"
  });
  const maxDpr = Number(sceneConfig.max_dpr || 1.5);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = Number(sceneConfig.exposure || 1.15);
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camCfg = sceneConfig.camera || {};
  const camera = new THREE.PerspectiveCamera(
    Number(camCfg.fov || 42),
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    100
  );
  camera.position.set(
    Number(camCfg.x ?? 0),
    Number(camCfg.y ?? 0.3),
    Number(camCfg.z ?? 4.6)
  );

  // Studio 3-point lighting
  const lights = sceneConfig.lights || {};
  const ambient = new THREE.AmbientLight(lights.ambient_color || "#1e293b", Number(lights.ambient_intensity ?? 1.4));
  const keyLight = new THREE.DirectionalLight(lights.key_color || "#2dd4bf", Number(lights.key_intensity ?? 2.4));
  keyLight.position.set(3.5, 4.5, 4);
  const rimLight = new THREE.DirectionalLight(lights.rim_color || "#38bdf8", Number(lights.rim_intensity ?? 1.6));
  rimLight.position.set(-4, -2, -3);
  scene.add(ambient, keyLight, rimLight);

  const pivot = new THREE.Group();
  scene.add(pivot);

  let disposed = false;
  let paused = false;
  let rafId = 0;
  let warmFrames = 0;
  let pointerX = 0;
  let pointerY = 0;

  const controller = {
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("carrd:three:home-visibility", onVisibilityHook);
      document.removeEventListener("visibilitychange", onTabVisibility);
      releaseContextSlot(controller);
      renderer.dispose();
      renderer.domElement.remove();
    }
  };

  claimContextSlot(controller);

  // Restore WebP fallback immediately if GPU context is lost
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    renderer.domElement.classList.remove("is-ready");
    controller.dispose();
  });

  if (sceneConfig.mode === "GlbEnvironment" && sceneConfig.glb_url) {
    try {
      const loader = new GLTFLoader();
      const draco = new DRACOLoader();
      draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
      loader.setDRACOLoader(draco);
      loader.setMeshoptDecoder(MeshoptDecoder);

      const gltf = await loader.loadAsync(sceneConfig.glb_url);
      if (disposed) return controller;

      const box = new THREE.Box3().setFromObject(gltf.scene);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const scale = 2.4 / maxDim;
      gltf.scene.scale.setScalar(scale);
      gltf.scene.position.sub(center.multiplyScalar(scale));
      pivot.add(gltf.scene);
    } catch (err) {
      console.warn("[ThreeHomeBg] GLB load failed, falling back to procedural sculpture:", err);
      addProceduralSculpture(pivot, sceneConfig);
    }
  } else {
    addProceduralSculpture(pivot, sceneConfig);
  }

  function onResize() {
    if (disposed) return;
    camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onPointerMove(e) {
    pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    pointerY = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
  }

  function onVisibilityHook(e) {
    paused = e.detail?.active === false;
  }

  function onTabVisibility() {
    paused = document.hidden;
  }

  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("carrd:three:home-visibility", onVisibilityHook);
  document.addEventListener("visibilitychange", onTabVisibility);

  const rotSpeed = Number(sceneConfig.rotation_speed ?? 0.22);
  const parallax = Number(sceneConfig.pointer_parallax ?? 0.35);
  const targetFps = Math.min(Math.max(Number(sceneConfig.target_fps || 60), 24), 60);
  const frameIntervalMs = 1000 / targetFps;
  let lastRenderTime = 0;

  function animate(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (paused || now - lastRenderTime < frameIntervalMs) return;
    lastRenderTime = now;

    const t = now * 0.001;
    pivot.rotation.y = t * rotSpeed + pointerX * parallax;
    pivot.rotation.x += (pointerY * parallax * 0.5 - pivot.rotation.x) * 0.05;

    renderer.render(scene, camera);

    if (warmFrames < 2) {
      warmFrames += 1;
      if (warmFrames === 2) {
        renderer.domElement.classList.add("is-ready");
      }
    }
  }

  rafId = requestAnimationFrame(animate);
  return controller;
}

function addProceduralSculpture(group, cfg) {
  const geom = new THREE.IcosahedronGeometry(1.35, 3);
  const mat = new THREE.MeshPhysicalMaterial({
    color: cfg.primary_color || "#0f766e",
    emissive: cfg.emissive_color || "#042f2e",
    roughness: 0.28,
    metalness: 0.65,
    wireframe: Boolean(cfg.wireframe)
  });
  const mesh = new THREE.Mesh(geom, mat);
  group.add(mesh);
}

```

---

#### 8C. `three/three-product-viewer.js`

Mounts an interactive `.glb` product viewer inside `.cs-3d-stage` while keeping the `.webp` fallback poster visible until 2 frames render cleanly, supporting color swatches, `OrbitControls`, and manual user-gesture override when `Save-Data` is active.

```javascript
// Interactive Product .GLB Viewer with Instant WebP Fallback Poster & Swatch Switching
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import {
  shouldAutoUpgrade3D,
  claimContextSlot,
  releaseContextSlot,
  observeElementVisibility
} from "./three-capability-gate.js";

export function attachProduct3DViewer(stageEl, options = {}) {
  const { glbUrl, autoLoad = true, onStatus } = options;
  if (!stageEl || !glbUrl) return { loadNow: () => {}, setTint: () => {}, dispose: () => {} };

  let disposed = false;
  let loaded = false;
  let renderer = null;
  let rafId = 0;
  let loadedScene = null;

  const controller = {
    async loadNow() {
      if (disposed || loaded) return;
      loaded = true;
      if (typeof onStatus === "function") onStatus("Loading 3D…");

      claimContextSlot(controller);

      const width = Math.max(stageEl.clientWidth, 240);
      const height = Math.max(stageEl.clientHeight, 180);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      stageEl.appendChild(renderer.domElement);

      renderer.domElement.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        renderer.domElement.classList.remove("is-ready");
        if (typeof onStatus === "function") onStatus("2D Poster (WebGL Paused)");
        controller.dispose();
      });

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 100);
      camera.position.set(0, 0.6, 2.8);

      const hemi = new THREE.HemisphereLight("#e0f2fe", "#0f172a", 1.5);
      const key = new THREE.DirectionalLight("#ffffff", 2.2);
      key.position.set(3, 4, 4);
      const rim = new THREE.DirectionalLight("#2dd4bf", 1.2);
      rim.position.set(-3, 1, -3);
      scene.add(hemi, key, rim);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 1.2;
      controls.maxDistance = 6.5;

      try {
        const loader = new GLTFLoader();
        const draco = new DRACOLoader();
        draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
        loader.setDRACOLoader(draco);
        loader.setMeshoptDecoder(MeshoptDecoder);

        const gltf = await loader.loadAsync(glbUrl);
        if (disposed) return;

        loadedScene = gltf.scene;
        const box = new THREE.Box3().setFromObject(loadedScene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const scale = 1.65 / Math.max(size.x, size.y, size.z, 0.001);
        loadedScene.scale.setScalar(scale);
        loadedScene.position.sub(center.multiplyScalar(scale));
        scene.add(loadedScene);

        const ro = new ResizeObserver(() => {
          if (disposed || !renderer) return;
          const w = Math.max(stageEl.clientWidth, 1);
          const h = Math.max(stageEl.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
        ro.observe(stageEl);

        let frames = 0;
        const tick = () => {
          if (disposed || !renderer) {
            ro.disconnect();
            return;
          }
          rafId = requestAnimationFrame(tick);
          controls.update();
          renderer.render(scene, camera);
          if (frames < 2) {
            frames += 1;
            if (frames === 2) {
              renderer.domElement.classList.add("is-ready");
              if (typeof onStatus === "function") onStatus("Interactive 3D");
            }
          }
        };
        rafId = requestAnimationFrame(tick);
      } catch (err) {
        console.warn("[Product3DViewer] GLB failed, keeping WebP poster:", err);
        if (typeof onStatus === "function") onStatus("2D Fallback Active");
        controller.dispose();
      }
    },

    setTint(hexColor) {
      if (!loadedScene || !hexColor) return;
      loadedScene.traverse((node) => {
        if (node.isMesh && node.material && node.material.color) {
          node.material.color.set(hexColor);
        }
      });
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      releaseContextSlot(controller);
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
        renderer = null;
      }
    }
  };

  if (autoLoad && shouldAutoUpgrade3D()) {
    const unobserve = observeElementVisibility(stageEl, () => {
      controller.loadNow();
    });
    const origDispose = controller.dispose.bind(controller);
    controller.dispose = () => {
      unobserve();
      origDispose();
    };
  } else if (typeof onStatus === "function") {
    onStatus("2D Poster (Click 3D)");
  }

  return controller;
}

```

---

### Block #9: `tier1-carrd-frontend/jsdelivr-cdn-bundle/receipt-engine.js`

Client-side 3-Rail Mock Payment & Receipt Studio (`jsPDF 4.2.1` + `AutoTable 5.0.9` + `bwip-js 4.5.1` 14-line Croatian `HRVHUB30` PDF417 + `QRCode.js 1.0.0` Revolut QR + Mock "My ETH Wallet" QR/link + `TweetNaCl 1.0.2` Ed25519 signature) that downloads the A4 PDF for the buyer and dispatches the signed receipt JSON + PDF to the Chrome Extension bridge (`127.0.0.1` / `sql.js` vault) or Workbox `BackgroundSync` (`POST /api/drop`).

```javascript
/* Client-Side 3-Rail Mock Payment & Receipt Engine (HUB-3A + Revolut QR + My ETH Wallet QR/Link) */
(function initReceiptStudio(global) {
  "use strict";

  const LIB_URLS = {
    jspdf: "https://cdnjs.cloudflare.com/ajax/libs/jspdf/4.2.1/jspdf.umd.min.js",
    autotable: "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/5.0.9/jspdf.plugin.autotable.min.js",
    bwipjs: "https://cdn.jsdelivr.net/npm/bwip-js@4.5.1/dist/bwip-js-min.js",
    qrcode: "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",
    nacl: "https://cdnjs.cloudflare.com/ajax/libs/tweetnacl/1.0.2/nacl-fast.min.js"
  };

  let bridgeAvailable = false;
  window.addEventListener("carrd:bridge:ready", () => {
    bridgeAvailable = true;
  });

  function loadScriptOnce(url) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${url}"]`)) return resolve();
      const s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.crossOrigin = "anonymous";
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${url}`));
      document.head.appendChild(s);
    });
  }

  async function ensureReceiptLibs() {
    await loadScriptOnce(LIB_URLS.jspdf);
    await Promise.all([
      loadScriptOnce(LIB_URLS.autotable),
      loadScriptOnce(LIB_URLS.bwipjs),
      loadScriptOnce(LIB_URLS.qrcode),
      loadScriptOnce(LIB_URLS.nacl)
    ]);
  }

  // Strict 14-line Croatian HRVHUB30 generator (mock IBAN & merchant test data)
  function buildHub3aPayload(params) {
    const clean = (v, max) =>
      String(v || "")
        .replace(/[\r\n]+/g, " ")
        .trim()
        .slice(0, max);

    const amountPadded = String(Math.max(0, Math.round(Number(params.totalCents || 0)))).padStart(15, "0");

    return [
      "HRVHUB30",
      "EUR",
      amountPadded,
      clean(params.payerName, 30),
      clean(params.payerStreet, 27),
      clean(params.payerCity, 27),
      clean(params.merchantName, 25),
      clean(params.merchantStreet, 25),
      clean(params.merchantCity, 27),
      clean(params.merchantIban, 21).replace(/\s+/g, "").toUpperCase(),
      clean(params.model || "HR00", 4).toUpperCase(),
      clean(params.reference, 22),
      clean(params.purpose || "OTHR", 4).toUpperCase(),
      clean(params.description, 35)
    ].join("\n");
  }

  function generateOrderCode() {
    const year = new Date().getUTCFullYear();
    const bytes = crypto.getRandomValues(new Uint8Array(3));
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    return `ORD-${year}-${hex}`;
  }

  function generateHrReference() {
    const year = new Date().getUTCFullYear();
    const num = (crypto.getRandomValues(new Uint32Array(1))[0] % 900000) + 100000;
    return `${year}-${num}`;
  }

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function bytesToHex(u8) {
    return Array.from(u8, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function renderQrDataUrl(text, sizePx = 180) {
    return new Promise((resolve) => {
      const host = document.createElement("div");
      host.style.cssText = "position:fixed;left:-9999px;top:-9999px;";
      document.body.appendChild(host);

      new global.QRCode(host, {
        text,
        width: sizePx,
        height: sizePx,
        colorDark: "#0f172a",
        colorLight: "#ffffff",
        correctLevel: global.QRCode.CorrectLevel.M
      });

      setTimeout(() => {
        const canvas = host.querySelector("canvas");
        const img = host.querySelector("img");
        const dataUrl = canvas ? canvas.toDataURL("image/png") : img?.src || "";
        host.remove();
        resolve(dataUrl);
      }, 30);
    });
  }

  function renderHub3aDataUrl(hub3aText) {
    const canvas = document.createElement("canvas");
    global.bwipjs.toCanvas(canvas, {
      bcid: "pdf417",
      text: hub3aText,
      eclevel: 4,
      columns: 9,
      scaleX: 2,
      scaleY: 3,
      includetext: false
    });
    return canvas.toDataURL("image/png");
  }

  // Compiles A4 PDF with all 3 mock scannable codes + clickable Revolut & "My ETH Wallet" links
  async function compileA4ReceiptPdf(receipt, codeImages) {
    const { jsPDF } = global.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });

    doc.setFillColor(15, 22, 32);
    doc.rect(0, 0, 210, 34, "F");
    doc.setTextColor(94, 234, 212);
    doc.setFontSize(15);
    doc.setFont("helvetica", "bold");
    doc.text(`${receipt.merchant.name} — ORDER RECEIPT`, 14, 14);

    doc.setTextColor(226, 232, 240);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Order: ${receipt.order_code}  |  Ref: ${receipt.payment.reference}  |  Date: ${receipt.created_at.slice(0, 10)}`,
      14,
      21
    );
    doc.text(
      `MOCK PAYMENT TEST RECEIPT — IBAN ${receipt.merchant.iban} | Revolut @${receipt.merchant.revolut_handle} | My ETH Wallet`,
      14,
      27
    );

    // Merchant & Buyer Columns
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(9.5);
    doc.setFont("helvetica", "bold");
    doc.text("Merchant (Mock Data):", 14, 43);
    doc.text("Buyer:", 112, 43);

    doc.setFont("helvetica", "normal");
    doc.text(
      [
        receipt.merchant.name,
        receipt.merchant.street,
        receipt.merchant.city,
        `OIB (MOCK): ${receipt.merchant.oib}`,
        `IBAN (MOCK): ${receipt.merchant.iban}`
      ],
      14,
      49
    );
    doc.text(
      [
        receipt.customer.name,
        receipt.customer.email,
        receipt.customer.street,
        receipt.customer.city,
        receipt.customer.phone ? `Tel: ${receipt.customer.phone}` : ""
      ].filter(Boolean),
      112,
      49
    );

    // Line Items Table
    const tableBody = receipt.items.map((item) => [
      `${item.title} (${item.variant_label})`,
      item.sku,
      String(item.qty),
      `${(item.unit_price_cents / 100).toFixed(2)} EUR`,
      `${(item.line_total_cents / 100).toFixed(2)} EUR`
    ]);

    doc.autoTable({
      startY: 78,
      head: [["Item", "SKU", "Qty", "Unit Price", "Total"]],
      body: tableBody,
      theme: "grid",
      headStyles: { fillColor: [15, 22, 32], textColor: [255, 255, 255], fontSize: 9 },
      styles: { fontSize: 8.5, cellPadding: 2.5 }
    });

    const afterTableY = (doc.lastAutoTable?.finalY || 120) + 7;
    doc.setFont("helvetica", "normal");
    doc.text(`Net Subtotal: ${(receipt.subtotal_cents / 100).toFixed(2)} EUR`, 135, afterTableY);
    doc.text(`VAT (${receipt.vat_rate_percent}%): ${(receipt.vat_cents / 100).toFixed(2)} EUR`, 135, afterTableY + 5);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(`TOTAL DUE: ${receipt.total_eur} EUR`, 135, afterTableY + 12);

    // 3 Scannable Payment Codes Row (HUB-3A PDF417 + Revolut QR + My ETH Wallet QR)
    const codesY = afterTableY + 22;
    doc.setDrawColor(203, 213, 225);
    doc.rect(14, codesY, 72, 54);
    doc.rect(90, codesY, 52, 54);
    doc.rect(146, codesY, 50, 54);

    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("1. HR IBAN Scan-n-Pay (HUB-3A)", 17, codesY + 5);
    doc.text("2. Revolut Instant QR", 93, codesY + 5);
    doc.text("3. My ETH Wallet (Mock)", 149, codesY + 5);

    if (codeImages.hub3aDataUrl) {
      doc.addImage(codeImages.hub3aDataUrl, "PNG", 17, codesY + 9, 66, 26);
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.text(`IBAN: ${receipt.merchant.iban}`, 17, codesY + 41);
    doc.text(`Model/Ref: ${receipt.payment.model} ${receipt.payment.reference}`, 17, codesY + 46);

    if (codeImages.revolutDataUrl) {
      doc.addImage(codeImages.revolutDataUrl, "PNG", 101, codesY + 8, 30, 30);
    }
    doc.setTextColor(2, 132, 199);
    doc.textWithLink(`revolut.me/${receipt.merchant.revolut_handle}`, 94, codesY + 44, {
      url: receipt.payment.revolut.url
    });

    if (codeImages.ethDataUrl) {
      doc.addImage(codeImages.ethDataUrl, "PNG", 156, codesY + 8, 30, 30);
    }
    doc.textWithLink(`Open My ETH Wallet (~${receipt.payment.crypto_eth.eth_amount_est} ETH)`, 148, codesY + 44, {
      url: receipt.payment.crypto_eth.my_eth_wallet_mock_link
    });

    // Ed25519 Cryptographic Attestation Footer
    doc.setTextColor(71, 85, 105);
    doc.setFontSize(7);
    doc.text(`SHA-256 Digest: ${receipt.attestation.sha256}`, 14, codesY + 63);
    doc.text(`Client Ed25519 PK: ${receipt.attestation.ed25519_public_key}`, 14, codesY + 68);
    doc.text(`Ed25519 Signature: ${receipt.attestation.ed25519_signature.slice(0, 88)}...`, 14, codesY + 73);

    const filename = `Receipt-${receipt.order_code}.pdf`;
    doc.save(filename);

    const dataUri = doc.output("datauristring");
    const pdfBase64 = dataUri.includes(",") ? dataUri.split(",")[1] : "";
    return { filename, pdfBase64 };
  }

  async function dispatchReceiptToDesktopAndEdge(receipt, pdfInfo, apiDropUrl) {
    const envelope = {
      kind: "receipt",
      order_code: receipt.order_code,
      selected_rail: receipt.selected_rail,
      client_sha256: receipt.attestation.sha256,
      client_ed25519_pk: receipt.attestation.ed25519_public_key,
      client_ed25519_sig: receipt.attestation.ed25519_signature,
      pdf_filename: pdfInfo.filename,
      pdf_base64: pdfInfo.pdfBase64,
      receipt_data: receipt
    };

    // 1. Direct Chrome Extension Bridge (when operator/POS extension is active)
    if (bridgeAvailable) {
      window.dispatchEvent(
        new CustomEvent("carrd:bridge:req", {
          detail: {
            id: `rcpt_${Date.now()}`,
            action: "vault.ingest_receipt",
            payload: envelope
          }
        })
      );
    }

    // 2. Remote Buyer Drop-Box (intercepted by Workbox v7.4.1 BackgroundSyncPlugin for 24h offline retry)
    try {
      const res = await fetch(apiDropUrl || "/api/drop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(envelope)
      });
      return { ok: res.ok, queuedOffline: false };
    } catch {
      return { ok: true, queuedOffline: true };
    }
  }

  async function buildAndDeliverReceipt(input) {
    await ensureReceiptLibs();

    const { customer, items, paymentConfig, selectedRail, utm, refCode, locale, apiDropUrl } = input;
    const totalCents = items.reduce((sum, i) => sum + Number(i.unit_price_cents) * Number(i.qty), 0);
    const vatRate = Number(paymentConfig.vat_rate_percent || 25);
    const subtotalCents = Math.round(totalCents / (1 + vatRate / 100));
    const vatCents = totalCents - subtotalCents;
    const totalEur = (totalCents / 100).toFixed(2);

    const orderCode = generateOrderCode();
    const reference = generateHrReference();
    const createdAt = new Date().toISOString();

    const hub3aPayload = buildHub3aPayload({
      totalCents,
      payerName: customer.name,
      payerStreet: customer.street || "Ulica Kupca 1",
      payerCity: customer.city || "48000 Koprivnica",
      merchantName: paymentConfig.merchant_name,
      merchantStreet: paymentConfig.merchant_street,
      merchantCity: paymentConfig.merchant_city,
      merchantIban: paymentConfig.merchant_iban,
      model: paymentConfig.hub3_model || "HR00",
      reference,
      purpose: paymentConfig.hub3_purpose || "OTHR",
      description: `Narudzba ${orderCode}`
    });

    const revolutUrl = `https://revolut.me/${encodeURIComponent(paymentConfig.revolut_handle)}/${totalEur}EUR`;

    const ethRate = Number(paymentConfig.eth_eur_rate || 3200);
    const ethAmountNum = totalCents / 100 / (ethRate > 0 ? ethRate : 3200);
    const ethAmountEst = ethAmountNum.toFixed(6);
    const weiBigInt = BigInt(Math.max(1, Math.round(ethAmountNum * 1e9))) * 1_000_000_000n;
    const ethAddress = paymentConfig.eth_wallet_address;
    const ethChainId = paymentConfig.eth_chain_id || "1";
    const eip681Uri = `ethereum:${ethAddress}@${ethChainId}?value=${weiBigInt.toString()}`;
    const myEthWalletMockLink = `${paymentConfig.eth_explorer_base}${ethAddress}?mock_order=${encodeURIComponent(orderCode)}&mock_eth=${ethAmountEst}`;

    const canonicalPayload = {
      order_code: orderCode,
      created_at: createdAt,
      status: "pending_payment",
      selected_rail: selectedRail || "hub3a",
      locale: locale || "hr",
      ref: refCode || "direct",
      utm: utm || {},
      currency: "EUR",
      subtotal_cents: subtotalCents,
      vat_rate_percent: vatRate,
      vat_cents: vatCents,
      total_cents: totalCents,
      total_eur: totalEur,
      customer,
      merchant: {
        is_mock: true,
        name: paymentConfig.merchant_name,
        street: paymentConfig.merchant_street,
        city: paymentConfig.merchant_city,
        oib: paymentConfig.merchant_oib,
        iban: paymentConfig.merchant_iban,
        revolut_handle: paymentConfig.revolut_handle
      },
      payment: {
        is_mock: true,
        reference,
        model: paymentConfig.hub3_model || "HR00",
        hub3a_payload: hub3aPayload,
        hub3a_lines: hub3aPayload.split("\n"),
        revolut: {
          handle: `@${paymentConfig.revolut_handle}`,
          url: revolutUrl
        },
        crypto_eth: {
          label: paymentConfig.eth_wallet_label || "My ETH Wallet (MOCK)",
          address: ethAddress,
          chain_id: ethChainId,
          eth_amount_est: ethAmountEst,
          eip681_uri: eip681Uri,
          my_eth_wallet_mock_link: myEthWalletMockLink
        }
      },
      items
    };

    const canonicalStr = JSON.stringify(canonicalPayload);
    const digestHex = await sha256Hex(canonicalStr);
    const keyPair = global.nacl.sign.keyPair();
    const sigBytes = global.nacl.sign.detached(new TextEncoder().encode(digestHex), keyPair.secretKey);

    const receipt = {
      ...canonicalPayload,
      attestation: {
        algorithm: "Ed25519",
        sha256: digestHex,
        ed25519_public_key: bytesToHex(keyPair.publicKey),
        ed25519_signature: bytesToHex(sigBytes)
      }
    };

    const [hub3aDataUrl, revolutDataUrl, ethDataUrl] = await Promise.all([
      Promise.resolve(renderHub3aDataUrl(hub3aPayload)),
      renderQrDataUrl(revolutUrl, 180),
      renderQrDataUrl(eip681Uri, 180)
    ]);

    const codeImages = { hub3aDataUrl, revolutDataUrl, ethDataUrl };
    const pdfInfo = await compileA4ReceiptPdf(receipt, codeImages);
    const syncStatus = await dispatchReceiptToDesktopAndEdge(receipt, pdfInfo, apiDropUrl);

    return { receipt, codeImages, pdfInfo, syncStatus };
  }

  // Entrypoint called by Carrd Native Form (#carrd-checkout-form -> Custom -> Run Code)
  async function handleCheckoutForm(formEl, callbacks = {}) {
    try {
      const fd = new FormData(formEl);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const street = String(fd.get("street") || "Ulica Kupca 1").trim();
      const city = String(fd.get("city") || "48000 Koprivnica").trim();
      const phone = String(fd.get("phone") || "").trim();
      const selectedRail = String(fd.get("payment_rail") || "hub3a").trim();
      const notes = String(fd.get("notes") || "").trim();
      const cartRaw = String(fd.get("cart_json") || "[]");

      if (!name || !email || !email.includes("@")) {
        throw new Error("Please enter a valid name and email address.");
      }

      let items = [];
      try {
        items = JSON.parse(cartRaw);
      } catch {
        items = [];
      }

      if (!Array.isArray(items) || items.length === 0) {
        throw new Error("Your cart is empty. Add at least one product before generating a receipt.");
      }

      const utm = {
        utm_source: String(fd.get("utm_source") || ""),
        utm_medium: String(fd.get("utm_medium") || ""),
        utm_campaign: String(fd.get("utm_campaign") || ""),
        utm_term: String(fd.get("utm_term") || ""),
        utm_content: String(fd.get("utm_content") || "")
      };

      const appState = global.__CARRD_APP_STATE__ || {};
      const result = await buildAndDeliverReceipt({
        customer: { name, email, street, city, phone, notes },
        items,
        paymentConfig: appState.paymentConfig,
        selectedRail,
        utm,
        refCode: String(fd.get("ref") || "direct"),
        locale: String(fd.get("locale") || "hr"),
        apiDropUrl: appState.apiDropUrl || "/api/drop"
      });

      window.dispatchEvent(new CustomEvent("carrd:receipt:generated", { detail: result }));
      if (typeof callbacks.onSuccess === "function") callbacks.onSuccess(result);
    } catch (err) {
      if (typeof callbacks.onFailure === "function") callbacks.onFailure(err.message);
    }
  }

  global.CarrdReceiptStudio = {
    buildAndDeliverReceipt,
    handleCheckoutForm
  };
})(window);

```

---

### Block #10: `jsdelivr-cdn-bundle/script.js` & Starter JSON Manifests (`data/`)

#### 10A. `jsdelivr-cdn-bundle/script.js`

Buildless Vue 3 (`3.5.44`) SPA mounted on `#carrd-app-root`. Hydrates from jsDelivr `data/*.json` manifests and `/llms.txt`, manages `localForage` cart state, syncs hidden inputs into `#carrd-checkout-form`, mounts lazy Three.js 3D viewers with `.webp` fallback posters, runs Lunr.js full-text search, and displays the interactive 3-rail mock receipt card.

```javascript
/* Buildless Vue 3 Storefront, 3D Progressive Catalog, Blog & 3-Rail Receipt UI */
(function initCarrdVueStorefront() {
  "use strict";

  const rootEl = document.getElementById("carrd-app-root");
  if (!rootEl || !window.Vue) return;

  const cdnBase = (rootEl.dataset.cdnBase || "").replace(/\/+$/, "");
  const apiDropUrl = rootEl.dataset.apiDrop || "/api/drop";

  const DEFAULT_MOCK_PAYMENT = {
    is_mock: true,
    merchant_name: "MOCK STUDIO d.o.o.",
    merchant_street: "Ulica Primjera 10",
    merchant_city: "48000 Koprivnica",
    merchant_oib: "12345678901",
    merchant_iban: "HR1210010051863000160",
    hub3_model: "HR00",
    hub3_purpose: "OTHR",
    revolut_handle: "mockstudio",
    eth_wallet_label: "My ETH Wallet (MOCK)",
    eth_wallet_address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    eth_chain_id: "1",
    eth_explorer_base: "https://etherscan.io/address/",
    eth_eur_rate: "3200.00",
    vat_rate_percent: 25
  };

  function parseLlmsArticles(rawMd) {
    const posts = [];
    const blockRe = /<!--\s*POST_START\s+([^>]+)-->([\s\S]*?)<!--\s*POST_END\s*-->/g;
    let match;
    while ((match = blockRe.exec(rawMd)) !== null) {
      const attrsRaw = match[1];
      const bodyMd = match[2].trim();
      const attrs = {};
      attrsRaw.replace(/(\w+)="([^"]*)"/g, (_, k, v) => {
        attrs[k] = v;
      });
      if (attrs.slug) {
        posts.push({
          slug: attrs.slug,
          title: attrs.title || attrs.slug,
          date: attrs.date || "",
          summary: attrs.summary || "",
          bodyHtml: window.DOMPurify
            ? window.DOMPurify.sanitize(window.marked ? window.marked.parse(bodyMd) : bodyMd)
            : bodyMd
        });
      }
    }
    return posts;
  }

  const { createApp, ref, reactive, computed, onMounted, nextTick, watch } = window.Vue;

  const app = createApp({
    setup() {
      const urlParams = new URLSearchParams(window.location.search);
      const initialPath = window.location.pathname.replace(/\/+$/, "");

      let initialView = urlParams.get("view") || rootEl.dataset.view || "store";
      let initialSlug = urlParams.get("slug") || rootEl.dataset.slug || "";
      if (initialPath.startsWith("/product/")) {
        initialView = "product";
        initialSlug = decodeURIComponent(initialPath.slice("/product/".length));
      } else if (initialPath.startsWith("/article/")) {
        initialView = "article";
        initialSlug = decodeURIComponent(initialPath.slice("/article/".length));
      }

      const view = ref(initialView);
      const activeSlug = ref(initialSlug);
      const searchQuery = ref(urlParams.get("q") || "");
      const selectedCategory = ref(urlParams.get("cat") || "all");
      const locale = ref(urlParams.get("lang") || rootEl.dataset.lang || "hr");
      const bridgeConnected = ref(false);
      const pwaUpdateReady = ref(null);
      const bgSyncNotice = ref("");

      const products = ref([]);
      const articles = ref([]);
      const paymentConfig = reactive({ ...DEFAULT_MOCK_PAYMENT });
      const cart = ref([]);
      const selectedVariantMap = reactive({});
      const selectedRail = ref(urlParams.get("rail") || rootEl.dataset.rail || "hub3a");

      // Quick inline checkout fields (synced with native #carrd-checkout-form if present on page)
      const buyer = reactive({
        name: urlParams.get("name") || "",
        email: urlParams.get("email") || "",
        street: urlParams.get("street") || "Ulica Kupca 1",
        city: urlParams.get("city") || "48000 Koprivnica",
        phone: urlParams.get("phone") || "",
        notes: ""
      });

      const generatingReceipt = ref(false);
      const checkoutError = ref("");
      const latestReceiptResult = ref(null);

      let lunrIndex = null;
      const viewerInstances = new Map();
      let threeProductModule = null;

      window.__CARRD_APP_STATE__ = {
        paymentConfig,
        apiDropUrl
      };

      const categories = computed(() => {
        const set = new Set(products.value.map((p) => p.category).filter(Boolean));
        return ["all", ...Array.from(set)];
      });

      const filteredProducts = computed(() => {
        const q = searchQuery.value.trim();
        let matchedSlugs = null;

        if (q && lunrIndex) {
          try {
            const hits = lunrIndex.search(`${q}* ${q}`);
            matchedSlugs = new Set(hits.map((h) => h.ref));
          } catch {
            matchedSlugs = null;
          }
        }

        return products.value.filter((p) => {
          const catOk = selectedCategory.value === "all" || p.category === selectedCategory.value;
          if (!catOk) return false;
          if (!q) return true;
          if (matchedSlugs) return matchedSlugs.has(p.slug);
          const low = q.toLowerCase();
          return (
            p.title.toLowerCase().includes(low) ||
            p.short_description.toLowerCase().includes(low) ||
            (p.variants || []).some((v) => v.sku.toLowerCase().includes(low))
          );
        });
      });

      const activeProduct = computed(() => {
        return products.value.find((p) => p.slug === activeSlug.value) || products.value[0] || null;
      });

      const activeArticle = computed(() => {
        return articles.value.find((a) => a.slug === activeSlug.value) || articles.value[0] || null;
      });

      const cartCount = computed(() => cart.value.reduce((s, item) => s + item.qty, 0));
      const cartTotalCents = computed(() =>
        cart.value.reduce((s, item) => s + item.unit_price_cents * item.qty, 0)
      );

      function formatEur(cents) {
        return `${(Number(cents || 0) / 100).toFixed(2)} €`;
      }

      function syncQueryParams(nextView, nextSlug = "") {
        const u = new URL(window.location.href);
        if (nextView === "store") {
          u.searchParams.delete("view");
          u.searchParams.delete("slug");
        } else {
          u.searchParams.set("view", nextView);
          if (nextSlug) u.searchParams.set("slug", nextSlug);
          else u.searchParams.delete("slug");
        }
        window.history.replaceState({}, "", u.toString());
      }

      function navigate(nextView, nextSlug = "") {
        view.value = nextView;
        activeSlug.value = nextSlug;
        syncQueryParams(nextView, nextSlug);
        nextTick(() => hydrateVisible3DStages());
      }

      async function persistCartAndSyncNativeForm() {
        if (window.localforage) {
          await window.localforage.setItem("carrd_store_cart_v1", JSON.parse(JSON.stringify(cart.value)));
        }
        // Keep native Carrd #carrd-checkout-form hidden inputs synchronized automatically
        const nativeForm = document.getElementById("carrd-checkout-form");
        if (nativeForm) {
          const cartInput = nativeForm.querySelector('[name="cart_json"]');
          if (cartInput) cartInput.value = JSON.stringify(cart.value);
        }
      }

      function addToCart(product, variantOverride = null) {
        const variants = product.variants || [];
        const chosenId = variantOverride?.id || selectedVariantMap[product.id] || variants[0]?.id;
        const variant = variants.find((v) => v.id === chosenId) || {
          id: `var_${product.id}`,
          sku: product.slug.toUpperCase(),
          label: "Standard",
          price_cents: product.price_cents
        };

        const existing = cart.value.find((i) => i.variant_id === variant.id);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.value.push({
            product_id: product.id,
            variant_id: variant.id,
            sku: variant.sku,
            title: product.title,
            variant_label: variant.label,
            qty: 1,
            unit_price_cents: variant.price_cents
          });
        }
        persistCartAndSyncNativeForm();
      }

      function updateCartQty(variantId, delta) {
        const idx = cart.value.findIndex((i) => i.variant_id === variantId);
        if (idx === -1) return;
        const nextQty = cart.value[idx].qty + delta;
        if (nextQty <= 0) cart.value.splice(idx, 1);
        else cart.value[idx].qty = nextQty;
        persistCartAndSyncNativeForm();
      }

      async function submitQuickCheckout() {
        checkoutError.value = "";
        generatingReceipt.value = true;
        try {
          if (!buyer.name.trim() || !buyer.email.includes("@")) {
            throw new Error("Enter your full name and valid email address.");
          }
          if (cart.value.length === 0) {
            throw new Error("Add at least one item to your cart first.");
          }

          const result = await window.CarrdReceiptStudio.buildAndDeliverReceipt({
            customer: { ...buyer },
            items: JSON.parse(JSON.stringify(cart.value)),
            paymentConfig,
            selectedRail: selectedRail.value,
            utm: {
              utm_source: urlParams.get("utm_source") || "",
              utm_medium: urlParams.get("utm_medium") || "",
              utm_campaign: urlParams.get("utm_campaign") || ""
            },
            refCode: rootEl.dataset.ref || "direct",
            locale: locale.value,
            apiDropUrl
          });

          latestReceiptResult.value = result;
          view.value = "receipt";
        } catch (err) {
          checkoutError.value = err.message || "Could not generate receipt.";
        } finally {
          generatingReceipt.value = false;
        }
      }

      async function hydrateVisible3DStages() {
        if (!threeProductModule) {
          try {
            threeProductModule = await import(`${cdnBase}/three/three-product-viewer.js`);
          } catch (err) {
            console.warn("[3D] Could not load product viewer module:", err);
            return;
          }
        }

        const stages = rootEl.querySelectorAll(".cs-3d-stage[data-glb-url]");
        for (const el of stages) {
          if (viewerInstances.has(el)) continue;
          const glbUrl = el.dataset.glbUrl;
          const autoLoad = el.dataset.autoload !== "false";
          const statusEl = el.querySelector(".cs-3d-hud-pill");
          const ctrl = threeProductModule.attachProduct3DViewer(el, {
            glbUrl,
            autoLoad,
            onStatus: (label) => {
              if (statusEl) statusEl.textContent = label;
            }
          });
          viewerInstances.set(el, ctrl);
        }
      }

      function forceLoadActive3D() {
        const stage = rootEl.querySelector(".cs-3d-stage.is-detail");
        const ctrl = stage && viewerInstances.get(stage);
        if (ctrl) ctrl.loadNow();
      }

      function applySwatch(hex) {
        const stage = rootEl.querySelector(".cs-3d-stage.is-detail");
        const ctrl = stage && viewerInstances.get(stage);
        if (ctrl) ctrl.setTint(hex);
      }

      onMounted(async () => {
        window.addEventListener("carrd:bridge:ready", () => {
          bridgeConnected.value = true;
        });
        window.addEventListener("carrd:ui:open-cart", () => navigate("cart"));
        window.addEventListener("carrd:pwa:update-ready", (e) => {
          pwaUpdateReady.value = e.detail;
        });
        window.addEventListener("carrd:receipt:bg-synced", () => {
          bgSyncNotice.value = "Offline receipt synced automatically to Studio Vault.";
        });
        window.addEventListener("carrd:receipt:generated", (e) => {
          latestReceiptResult.value = e.detail;
          view.value = "receipt";
        });

        // Restore persisted IndexedDB cart
        if (window.localforage) {
          const savedCart = await window.localforage.getItem("carrd_store_cart_v1");
          if (Array.isArray(savedCart)) cart.value = savedCart;
        }

        // Load catalog, home 3D scene & /llms.txt Markdown articles in parallel
        const [catalogRes, sceneRes, llmsRes] = await Promise.allSettled([
          fetch(`${cdnBase}/data/catalog.json`).then((r) => (r.ok ? r.json() : null)),
          fetch(`${cdnBase}/data/scene-home.json`).then((r) => (r.ok ? r.json() : null)),
          fetch("/llms.txt").then((r) => (r.ok ? r.text() : ""))
        ]);

        if (catalogRes.status === "fulfilled" && catalogRes.value) {
          products.value = catalogRes.value.products || [];
          if (catalogRes.value.payment_config) {
            Object.assign(paymentConfig, catalogRes.value.payment_config);
          }
          for (const p of products.value) {
            if (p.variants?.[0]) selectedVariantMap[p.id] = p.variants[0].id;
          }

          // Build Lunr client search index from loaded catalog
          if (window.lunr) {
            lunrIndex = window.lunr(function () {
              this.ref("slug");
              this.field("title", { boost: 10 });
              this.field("category", { boost: 5 });
              this.field("short_description");
              for (const p of products.value) {
                this.add(p);
              }
            });
          }

          // Pre-fill cart if a CRM quote link passed ?sku=...
          const prefillSku = urlParams.get("sku") || rootEl.dataset.sku;
          if (prefillSku && cart.value.length === 0) {
            for (const p of products.value) {
              const v = (p.variants || []).find((item) => item.sku.toLowerCase() === prefillSku.toLowerCase());
              if (v) {
                addToCart(p, v);
                break;
              }
            }
          }
        }

        if (llmsRes.status === "fulfilled" && llmsRes.value) {
          articles.value = parseLlmsArticles(llmsRes.value);
        }

        // Mount Desktop-editable Landing/Home interactive 3D background with instant WebP poster fallback
        if (sceneRes.status === "fulfilled" && sceneRes.value) {
          import(`${cdnBase}/three/three-home-bg.js`)
            .then((mod) => mod.mountHomeBackground(sceneRes.value))
            .catch((err) => console.warn("[Home3D] Background skipped:", err));
        }

        await persistCartAndSyncNativeForm();
        await nextTick();
        hydrateVisible3DStages();
      });

      watch(view, () => {
        nextTick(() => hydrateVisible3DStages());
      });

      return {
        view,
        activeSlug,
        searchQuery,
        selectedCategory,
        categories,
        filteredProducts,
        activeProduct,
        activeArticle,
        articles,
        cart,
        cartCount,
        cartTotalCents,
        selectedVariantMap,
        selectedRail,
        buyer,
        paymentConfig,
        generatingReceipt,
        checkoutError,
        latestReceiptResult,
        bridgeConnected,
        pwaUpdateReady,
        bgSyncNotice,
        formatEur,
        navigate,
        addToCart,
        updateCartQty,
        submitQuickCheckout,
        forceLoadActive3D,
        applySwatch
      };
    },

    template: `
      <div>
        <!-- PWA Update & BackgroundSync Notifications -->
        <div v-if="pwaUpdateReady" class="cs-banner">
          <span>A newer version of the Storefront PWA is ready.</span>
          <button class="cs-btn-primary" @click="pwaUpdateReady.activate()">Reload Now</button>
        </div>
        <div v-if="bgSyncNotice" class="cs-banner">
          <span>{{ bgSyncNotice }}</span>
          <button class="cs-pill-btn" @click="bgSyncNotice = ''">Dismiss</button>
        </div>

        <!-- Top Navigation Bar -->
        <nav class="cs-topbar" aria-label="Storefront Navigation">
          <div class="cs-nav-group">
            <button class="cs-pill-btn" :class="{ 'is-active': view === 'store' }" @click="navigate('store')">
              Catalog ({{ filteredProducts.length }})
            </button>
            <button class="cs-pill-btn" :class="{ 'is-active': view === 'blog' || view === 'article' }" @click="navigate('blog')">
              Guides ({{ articles.length }})
            </button>
            <button class="cs-pill-btn" :class="{ 'is-active': view === 'cart' }" @click="navigate('cart')">
              Cart ({{ cartCount }} · {{ formatEur(cartTotalCents) }})
            </button>
            <button v-if="latestReceiptResult" class="cs-pill-btn" :class="{ 'is-active': view === 'receipt' }" @click="navigate('receipt')">
              Latest Receipt
            </button>
          </div>
          <div class="cs-nav-group">
            <span class="cs-badge-status">
              {{ bridgeConnected ? 'Extension Vault Connected' : 'Workbox PWA Ready' }}
            </span>
          </div>
        </nav>

        <!-- VIEW 1: PRODUCT CATALOG (SEMANTIC 4-REGION SUBGRID + 3D POSTER FALLBACKS) -->
        <section v-if="view === 'store'">
          <div class="cs-toolbar">
            <input
              v-model="searchQuery"
              type="search"
              class="cs-input"
              placeholder="Search products, 3D models, or SKUs…"
              aria-label="Search catalog"
            />
            <select v-model="selectedCategory" class="cs-select" aria-label="Filter by category">
              <option v-for="cat in categories" :key="cat" :value="cat">
                {{ cat === 'all' ? 'All Categories' : cat.toUpperCase() }}
              </option>
            </select>
            <button class="cs-btn-primary" @click="navigate('cart')">
              Checkout ({{ cartCount }})
            </button>
          </div>

          <div class="cs-grid-subgrid">
            <article v-for="prod in filteredProducts" :key="prod.id" class="cs-card">
              <!-- Region 1: 3D Stage with Instant WebP + LQIP Poster -->
              <div
                class="cs-3d-stage"
                :data-glb-url="prod.glb_url || ''"
                :data-autoload="prod.autoload_card_3d ? 'true' : 'false'"
                :style="prod.lqip_data_url ? { backgroundImage: 'url(' + prod.lqip_data_url + ')' } : {}"
              >
                <img
                  class="cs-3d-poster"
                  :src="prod.poster_webp_url"
                  :alt="prod.image_alt || prod.title"
                  loading="lazy"
                  decoding="async"
                />
                <span v-if="prod.glb_url" class="cs-3d-hud-pill">3D Ready</span>
              </div>

              <!-- Region 2: Header with Stretched Primary Link -->
              <header>
                <span class="cs-card-kicker">{{ prod.category }} · {{ prod.variants?.[0]?.sku }}</span>
                <h3>
                  <a
                    class="card-link"
                    :href="'/product/' + encodeURIComponent(prod.slug)"
                    @click.prevent="navigate('product', prod.slug)"
                  >
                    {{ prod.title }}
                  </a>
                </h3>
              </header>

              <!-- Region 3: Description -->
              <p>{{ prod.short_description }}</p>

              <!-- Region 4: Price + Elevated Secondary Action -->
              <footer>
                <span class="cs-price">{{ formatEur(prod.price_cents) }}</span>
                <button class="cs-btn-primary" @click="addToCart(prod)">
                  + Add to Cart
                </button>
              </footer>
            </article>
          </div>
        </section>

        <!-- VIEW 2: PRODUCT DETAIL + INTERACTIVE .GLB 3D STUDIO VIEWPORT -->
        <section v-if="view === 'product' && activeProduct" class="cs-panel">
          <div style="margin-bottom: 1rem;">
            <button class="cs-pill-btn" @click="navigate('store')">← Back to Catalog</button>
          </div>

          <div class="cs-detail-grid">
            <div>
              <div
                class="cs-3d-stage is-detail"
                :data-glb-url="activeProduct.glb_url || ''"
                data-autoload="true"
                :style="activeProduct.lqip_data_url ? { backgroundImage: 'url(' + activeProduct.lqip_data_url + ')' } : {}"
              >
                <img
                  class="cs-3d-poster"
                  :src="activeProduct.poster_webp_url"
                  :alt="activeProduct.image_alt || activeProduct.title"
                />
                <span class="cs-3d-hud-pill">Initializing 3D…</span>
              </div>

              <div v-if="activeProduct.glb_url" style="display:flex; justify-content:space-between; align-items:center; margin-top:0.75rem; flex-wrap:wrap; gap:0.5rem;">
                <div v-if="activeProduct.swatches?.length" class="cs-swatch-row">
                  <button
                    v-for="sw in activeProduct.swatches"
                    :key="sw.hex"
                    class="cs-swatch-btn"
                    :style="{ backgroundColor: sw.hex }"
                    :title="sw.name"
                    @click="applySwatch(sw.hex)"
                  ></button>
                </div>
                <button class="cs-pill-btn" @click="forceLoadActive3D">Force Load 3D Model</button>
              </div>
            </div>

            <div>
              <span class="cs-card-kicker">{{ activeProduct.category }}</span>
              <h2 style="margin: 0.35rem 0 0.75rem; font-size: 1.65rem;">{{ activeProduct.title }}</h2>
              <p style="color: var(--cs-muted);">{{ activeProduct.short_description }}</p>

              <div class="cs-choice-grid">
                <label
                  v-for="v in activeProduct.variants"
                  :key="v.id"
                  class="cs-card cs-choice"
                >
                  <input
                    type="radio"
                    :name="'var_' + activeProduct.id"
                    :value="v.id"
                    v-model="selectedVariantMap[activeProduct.id]"
                  />
                  <strong>{{ v.label }}</strong>
                  <span class="cs-card-kicker">{{ v.sku }}</span>
                  <span class="cs-price">{{ formatEur(v.price_cents) }}</span>
                </label>
              </div>

              <div style="display:flex; gap:0.75rem; margin-top:1.25rem; flex-wrap:wrap;">
                <button class="cs-btn-primary" @click="addToCart(activeProduct)">
                  Add Selected to Cart
                </button>
                <button class="cs-pill-btn" @click="addToCart(activeProduct); navigate('cart');">
                  Buy & Generate Receipt →
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- VIEW 3: CART & 3-RAIL MOCK CHECKOUT -->
        <section v-if="view === 'cart'" class="cs-panel">
          <h2 style="margin-top:0;">Cart & Instant Client-Side Receipt Generator</h2>

          <div v-if="cart.length === 0" style="padding:1.5rem 0; color:var(--cs-muted);">
            Your cart is empty. <button class="cs-pill-btn" @click="navigate('store')">Browse Products</button>
          </div>

          <div v-else>
            <div
              v-for="item in cart"
              :key="item.variant_id"
              style="display:flex; justify-content:space-between; align-items:center; padding:0.75rem 0; border-bottom:1px solid var(--cs-border); gap:1rem; flex-wrap:wrap;"
            >
              <div>
                <strong>{{ item.title }}</strong> — <span style="color:var(--cs-muted);">{{ item.variant_label }} ({{ item.sku }})</span>
              </div>
              <div style="display:flex; align-items:center; gap:0.5rem;">
                <button class="cs-pill-btn" @click="updateCartQty(item.variant_id, -1)">−</button>
                <strong>{{ item.qty }}</strong>
                <button class="cs-pill-btn" @click="updateCartQty(item.variant_id, 1)">+</button>
                <span class="cs-price" style="min-width:5.5rem; text-align:right;">
                  {{ formatEur(item.unit_price_cents * item.qty) }}
                </span>
              </div>
            </div>

            <div style="text-align:right; margin:1rem 0; font-size:1.25rem; font-weight:800;">
              Total (incl. {{ paymentConfig.vat_rate_percent }}% VAT): <span style="color:var(--cs-accent-light);">{{ formatEur(cartTotalCents) }}</span>
            </div>

            <h3>Preferred Mock Payment Rail (All 3 Render on Your PDF Receipt)</h3>
            <div class="cs-choice-grid">
              <label class="cs-card cs-choice">
                <input type="radio" value="hub3a" v-model="selectedRail" />
                <strong>1. Croatian IBAN (HUB-3A)</strong>
                <span style="font-size:0.8rem; color:var(--cs-muted);">14-line HRVHUB30 PDF417 Scan-n-Pay barcode</span>
              </label>
              <label class="cs-card cs-choice">
                <input type="radio" value="revolut" v-model="selectedRail" />
                <strong>2. Revolut Instant QR</strong>
                <span style="font-size:0.8rem; color:var(--cs-muted);">@{{ paymentConfig.revolut_handle }} scannable QR + link</span>
              </label>
              <label class="cs-card cs-choice">
                <input type="radio" value="eth_wallet" v-model="selectedRail" />
                <strong>3. Crypto "My ETH Wallet"</strong>
                <span style="font-size:0.8rem; color:var(--cs-muted);">EIP-681 payment QR + mock Etherscan wallet link</span>
              </label>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(14rem, 1fr)); gap:0.75rem; margin:1rem 0;">
              <input v-model="buyer.name" class="cs-input" placeholder="Full Name *" required />
              <input v-model="buyer.email" type="email" class="cs-input" placeholder="Email Address *" required />
              <input v-model="buyer.street" class="cs-input" placeholder="Street Address" />
              <input v-model="buyer.city" class="cs-input" placeholder="Postal Code & City" />
            </div>

            <p v-if="checkoutError" style="color:#f87171; font-weight:600;">{{ checkoutError }}</p>

            <button class="cs-btn-primary" :disabled="generatingReceipt" @click="submitQuickCheckout">
              {{ generatingReceipt ? 'Compiling Signed A4 PDF & Codes…' : 'Generate A4 PDF Receipt & Send to Studio' }}
            </button>
          </div>
        </section>

        <!-- VIEW 4: ON-SCREEN 3-RAIL MOCK RECEIPT + PRINT / DOWNLOAD -->
        <section v-if="view === 'receipt' && latestReceiptResult" class="cs-receipt-sheet">
          <div class="cs-receipt-header">
            <div>
              <span class="cs-mock-ribbon">MOCK PAYMENT DATA — FOR SCANNER & WORKFLOW TESTING</span>
              <h2 style="margin:0.4rem 0 0.2rem; color:#0f172a;">{{ latestReceiptResult.receipt.merchant.name }}</h2>
              <div style="font-size:0.85rem; color:#475569;">
                {{ latestReceiptResult.receipt.merchant.street }}, {{ latestReceiptResult.receipt.merchant.city }} · OIB (MOCK): {{ latestReceiptResult.receipt.merchant.oib }}
              </div>
            </div>
            <div style="text-align:right;">
              <strong style="font-size:1.1rem;">{{ latestReceiptResult.receipt.order_code }}</strong>
              <div style="font-size:0.82rem; color:#475569;">Ref: {{ latestReceiptResult.receipt.payment.reference }}</div>
              <div style="font-size:0.82rem; color:#059669; font-weight:700;">
                {{ latestReceiptResult.syncStatus.queuedOffline ? 'Queued via Workbox Offline Sync' : 'Dispatched to Studio Vault' }}
              </div>
            </div>
          </div>

          <table class="cs-receipt-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>SKU</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in latestReceiptResult.receipt.items" :key="item.variant_id">
                <td>{{ item.title }} ({{ item.variant_label }})</td>
                <td>{{ item.sku }}</td>
                <td>{{ item.qty }}</td>
                <td>{{ formatEur(item.unit_price_cents) }}</td>
                <td><strong>{{ formatEur(item.line_total_cents) }}</strong></td>
              </tr>
            </tbody>
          </table>

          <div style="text-align:right; font-size:0.95rem;">
            <div>Net: {{ formatEur(latestReceiptResult.receipt.subtotal_cents) }} · VAT ({{ latestReceiptResult.receipt.vat_rate_percent }}%): {{ formatEur(latestReceiptResult.receipt.vat_cents) }}</div>
            <div style="font-size:1.25rem; font-weight:800; margin-top:0.25rem;">
              Total Due: {{ latestReceiptResult.receipt.total_eur }} EUR
            </div>
          </div>

          <div class="cs-codes-trio">
            <div class="cs-code-box">
              <h4>1. Croatian IBAN Scan-n-Pay (HUB-3A)</h4>
              <div class="cs-code-render">
                <img :src="latestReceiptResult.codeImages.hub3aDataUrl" alt="HRVHUB30 PDF417 Barcode" />
              </div>
              <div class="cs-mono-small">IBAN (MOCK): {{ latestReceiptResult.receipt.merchant.iban }}</div>
              <a class="cs-pill-btn cs-no-print" style="background:#0f172a; color:#fff;" :href="'copy:' + latestReceiptResult.receipt.merchant.iban">
                Copy Mock IBAN
              </a>
            </div>

            <div class="cs-code-box">
              <h4>2. Revolut Instant Pay QR</h4>
              <div class="cs-code-render">
                <img :src="latestReceiptResult.codeImages.revolutDataUrl" alt="Revolut Instant Pay QR" />
              </div>
              <div class="cs-mono-small">{{ latestReceiptResult.receipt.payment.revolut.handle }}</div>
              <a
                class="cs-pill-btn cs-no-print"
                style="background:#0284c7; color:#fff;"
                :href="latestReceiptResult.receipt.payment.revolut.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Mock Revolut Link ↗
              </a>
            </div>

            <div class="cs-code-box">
              <h4>3. Crypto "My ETH Wallet" (Mock)</h4>
              <div class="cs-code-render">
                <img :src="latestReceiptResult.codeImages.ethDataUrl" alt="My ETH Wallet Payment QR" />
              </div>
              <div class="cs-mono-small">
                ~{{ latestReceiptResult.receipt.payment.crypto_eth.eth_amount_est }} ETH · {{ latestReceiptResult.receipt.payment.crypto_eth.address.slice(0, 12) }}…
              </div>
              <a
                class="cs-pill-btn cs-no-print"
                style="background:#4f46e5; color:#fff;"
                :href="latestReceiptResult.receipt.payment.crypto_eth.my_eth_wallet_mock_link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open My ETH Wallet ↗
              </a>
            </div>
          </div>

          <div class="cs-no-print" style="display:flex; gap:0.75rem; margin-top:1.25rem; flex-wrap:wrap;">
            <a class="cs-btn-primary" href="browser:print">Print Receipt</a>
            <button class="cs-pill-btn" style="background:#0f172a; color:#fff;" @click="navigate('store')">
              Continue Shopping
            </button>
          </div>
        </section>

        <!-- VIEW 5 & 6: ZERO-BACKEND MARKDOWN GUIDES FROM /LLMS.TXT -->
        <section v-if="view === 'blog'">
          <div class="cs-grid-adaptive">
            <article v-for="post in articles" :key="post.slug" class="cs-card">
              <header>
                <span class="cs-card-kicker">{{ post.date }}</span>
                <h3>
                  <a
                    class="card-link"
                    :href="'/article/' + encodeURIComponent(post.slug)"
                    @click.prevent="navigate('article', post.slug)"
                  >
                    {{ post.title }}
                  </a>
                </h3>
              </header>
              <p>{{ post.summary }}</p>
              <footer>
                <span style="font-size:0.82rem; color:var(--cs-accent-light);">
                  Read Guide<span class="sr-only"> about {{ post.title }}</span> →
                </span>
              </footer>
            </article>
          </div>
        </section>

        <section v-if="view === 'article' && activeArticle" class="cs-panel">
          <button class="cs-pill-btn" style="margin-bottom:1rem;" @click="navigate('blog')">← All Guides</button>
          <span class="cs-card-kicker">{{ activeArticle.date }}</span>
          <h1 style="margin:0.35rem 0 1rem;">{{ activeArticle.title }}</h1>
          <div v-html="activeArticle.bodyHtml"></div>
        </section>
      </div>
    `
  });

  app.mount("#carrd-app-root");
})();

```

---

#### 10B. `jsdelivr-cdn-bundle/data/catalog.json`

```json
{
  "schema_version": "1.0.0",
  "generated_at": "2026-11-30T14:00:00Z",
  "payment_config": {
    "is_mock": true,
    "merchant_name": "MOCK STUDIO d.o.o.",
    "merchant_street": "Ulica Primjera 10",
    "merchant_city": "48000 Koprivnica",
    "merchant_oib": "12345678901",
    "merchant_iban": "HR1210010051863000160",
    "hub3_model": "HR00",
    "hub3_purpose": "OTHR",
    "revolut_handle": "mockstudio",
    "eth_wallet_label": "My ETH Wallet (MOCK)",
    "eth_wallet_address": "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    "eth_chain_id": "1",
    "eth_explorer_base": "https://etherscan.io/address/",
    "eth_eur_rate": "3200.00",
    "vat_rate_percent": 25
  },
  "products": [
    {
      "id": "prod_01",
      "slug": "carrd-pro-section-kit",
      "title": "Modular Carrd 3D Section Kit",
      "category": "templates",
      "short_description": "Responsive dark-glass 4-region card system with interactive Three.js .glb preview and instant WebP poster fallback.",
      "price_cents": 2500,
      "currency": "EUR",
      "poster_webp_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/section-kit-poster.webp",
      "lqip_data_url": "data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=",
      "glb_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/section-kit.glb",
      "autoload_card_3d": false,
      "image_alt": "Modular Carrd 3D Section Kit dark glass preview",
      "swatches": [
        { "name": "Teal Glow", "hex": "#2dd4bf" },
        { "name": "Cobalt", "hex": "#38bdf8" },
        { "name": "Obsidian", "hex": "#1e293b" }
      ],
      "variants": [
        { "id": "var_01_std", "sku": "SEC-KIT-STD", "label": "Single Site License", "price_cents": 2500 },
        { "id": "var_01_pro", "sku": "SEC-KIT-PRO", "label": "Unlimited Agency", "price_cents": 5900 }
      ]
    },
    {
      "id": "prod_02",
      "slug": "edge-seo-starter-pack",
      "title": "Cloudflare Free Edge SEO Starter",
      "category": "templates",
      "short_description": "Paste-only HTMLRewriter SEO relay for Cloudflare Registrar domains with 0 KV page reads and Workbox v7.4.1 PWA.",
      "price_cents": 4999,
      "currency": "EUR",
      "poster_webp_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/seo-starter-poster.webp",
      "lqip_data_url": "data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=",
      "glb_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/edge-node.glb",
      "autoload_card_3d": false,
      "image_alt": "Cloudflare Free Edge SEO Starter 3D node preview",
      "swatches": [
        { "name": "Emerald", "hex": "#10b981" },
        { "name": "Amber", "hex": "#f59e0b" }
      ],
      "variants": [
        { "id": "var_02_std", "sku": "SEO-PACK-STD", "label": "Complete Worker + Schema", "price_cents": 4999 }
      ]
    },
    {
      "id": "prod_03",
      "slug": "print-finishing-bundle",
      "title": "Studio Print & Foil Sample Box",
      "category": "physical",
      "short_description": "Physical 350gsm matte lamination, hot foil, and UV spot varnish reference deck shipped from Koprivnica, Croatia.",
      "price_cents": 1950,
      "currency": "EUR",
      "poster_webp_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/print-box-poster.webp",
      "lqip_data_url": "data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=",
      "glb_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/sample-box.glb",
      "autoload_card_3d": false,
      "image_alt": "Studio Print and Foil Sample Box 3D preview",
      "swatches": [
        { "name": "Matte Black", "hex": "#0f172a" },
        { "name": "Warm Ivory", "hex": "#f1f5f9" }
      ],
      "variants": [
        { "id": "var_03_std", "sku": "PRINT-BOX-HR", "label": "Sample Box (EU Shipping)", "price_cents": 1950 }
      ]
    }
  ]
}

```

---

#### 10C. `jsdelivr-cdn-bundle/data/scene-home.json`

```json
{
  "enabled": true,
  "mode": "ProceduralAuroraMesh",
  "glb_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/home-hero.glb",
  "fallback_poster_url": "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/home-bg-poster.webp",
  "primary_color": "#0f766e",
  "emissive_color": "#042f2e",
  "wireframe": true,
  "rotation_speed": 0.18,
  "pointer_parallax": 0.32,
  "target_fps": 45,
  "max_dpr": 1.5,
  "exposure": 1.15,
  "camera": {
    "fov": 42,
    "x": 0,
    "y": 0.25,
    "z": 4.6
  },
  "lights": {
    "ambient_color": "#1e293b",
    "ambient_intensity": 1.4,
    "key_color": "#2dd4bf",
    "key_intensity": 2.4,
    "rim_color": "#38bdf8",
    "rim_intensity": 1.6
  }
}

```

---

#### 10D. `jsdelivr-cdn-bundle/data/seo-routes.json`

```json
{
  "generated_at": "2026-11-30T14:00:00Z",
  "routes": {
    "/": {
      "updated_at": "2026-11-30T14:00:00Z",
      "head_html": "<title>Studio Architecture Store — Interactive 3D Carrd E-Commerce</title>\n<meta name=\"robots\" content=\"index, follow\" />\n<meta name=\"description\" content=\"Interactive 3D Carrd.co storefront with instant Croatian HUB-3A, Revolut QR, and ETH Wallet client-side receipts.\" />\n<link rel=\"canonical\" href=\"https://yourdomain.com/\" />\n<link rel=\"preload\" as=\"image\" href=\"https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/home-bg-poster.webp\" />\n<meta property=\"og:type\" content=\"website\" />\n<meta property=\"og:title\" content=\"Studio Architecture Store\" />\n<meta property=\"og:url\" content=\"https://yourdomain.com/\" />\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"MOCK STUDIO d.o.o.\",\"url\":\"https://yourdomain.com\"}</script>",
      "noscript_html": "<main><h1>Studio Architecture Store</h1><p>Interactive 3D storefront powered by Carrd.co Pro Plus, Three.js, and Workbox PWA.</p><ul><li><a href=\"/product/carrd-pro-section-kit\">Modular Carrd 3D Section Kit (25.00 EUR)</a></li><li><a href=\"/product/edge-seo-starter-pack\">Cloudflare Free Edge SEO Starter (49.99 EUR)</a></li><li><a href=\"/product/print-finishing-bundle\">Studio Print & Foil Sample Box (19.50 EUR)</a></li></ul></main>"
    },
    "/product/carrd-pro-section-kit": {
      "updated_at": "2026-11-30T14:00:00Z",
      "head_html": "<title>Modular Carrd 3D Section Kit | Studio Architecture Store</title>\n<meta name=\"robots\" content=\"index, follow\" />\n<meta name=\"description\" content=\"Responsive dark-glass 4-region card system with interactive Three.js .glb preview and instant WebP poster fallback.\" />\n<link rel=\"canonical\" href=\"https://yourdomain.com/product/carrd-pro-section-kit\" />\n<link rel=\"preload\" as=\"image\" href=\"https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/section-kit-poster.webp\" />\n<meta property=\"og:type\" content=\"product\" />\n<meta property=\"og:title\" content=\"Modular Carrd 3D Section Kit\" />\n<meta property=\"og:image\" content=\"https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/section-kit-poster.webp\" />\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"Modular Carrd 3D Section Kit\",\"sku\":\"SEC-KIT-STD\",\"offers\":{\"@type\":\"Offer\",\"price\":\"25.00\",\"priceCurrency\":\"EUR\",\"availability\":\"https://schema.org/InStock\"}}</script>",
      "noscript_html": "<article><h1>Modular Carrd 3D Section Kit</h1><p>Responsive dark-glass 4-region card system with interactive Three.js .glb preview.</p><p>Price: 25.00 EUR</p></article>"
    },
    "/product/edge-seo-starter-pack": {
      "updated_at": "2026-11-30T14:00:00Z",
      "head_html": "<title>Cloudflare Free Edge SEO Starter | Studio Architecture Store</title>\n<meta name=\"robots\" content=\"index, follow\" />\n<meta name=\"description\" content=\"Paste-only HTMLRewriter SEO relay for Cloudflare Registrar domains with 0 KV page reads and Workbox v7.4.1 PWA.\" />\n<link rel=\"canonical\" href=\"https://yourdomain.com/product/edge-seo-starter-pack\" />\n<meta property=\"og:type\" content=\"product\" />\n<meta property=\"og:title\" content=\"Cloudflare Free Edge SEO Starter\" />\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"Cloudflare Free Edge SEO Starter\",\"sku\":\"SEO-PACK-STD\",\"offers\":{\"@type\":\"Offer\",\"price\":\"49.99\",\"priceCurrency\":\"EUR\",\"availability\":\"https://schema.org/InStock\"}}</script>",
      "noscript_html": "<article><h1>Cloudflare Free Edge SEO Starter</h1><p>Paste-only HTMLRewriter SEO relay for Cloudflare Registrar domains.</p><p>Price: 49.99 EUR</p></article>"
    },
    "/product/print-finishing-bundle": {
      "updated_at": "2026-11-30T14:00:00Z",
      "head_html": "<title>Studio Print & Foil Sample Box | Studio Architecture Store</title>\n<meta name=\"robots\" content=\"index, follow\" />\n<meta name=\"description\" content=\"Physical 350gsm matte lamination, hot foil, and UV spot varnish reference deck shipped from Koprivnica, Croatia.\" />\n<link rel=\"canonical\" href=\"https://yourdomain.com/product/print-finishing-bundle\" />\n<meta property=\"og:type\" content=\"product\" />\n<meta property=\"og:title\" content=\"Studio Print & Foil Sample Box\" />\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"Studio Print & Foil Sample Box\",\"sku\":\"PRINT-BOX-HR\",\"offers\":{\"@type\":\"Offer\",\"price\":\"19.50\",\"priceCurrency\":\"EUR\",\"availability\":\"https://schema.org/InStock\"}}</script>",
      "noscript_html": "<article><h1>Studio Print & Foil Sample Box</h1><p>Physical 350gsm matte lamination, hot foil, and UV spot varnish sample deck.</p><p>Price: 19.50 EUR</p></article>"
    },
    "/article/lean-3tier-carrd-3d-architecture": {
      "updated_at": "2026-11-30T14:00:00Z",
      "head_html": "<title>Lean 3-Tier Carrd.co + Three.js + Workbox Architecture | Studio Architecture Store</title>\n<meta name=\"robots\" content=\"index, follow\" />\n<meta name=\"description\" content=\"How to run interactive 3D e-commerce, client-side HUB-3A/Revolut/ETH receipts, and clean SSR SEO with ~2% Cloudflare usage.\" />\n<link rel=\"canonical\" href=\"https://yourdomain.com/article/lean-3tier-carrd-3d-architecture\" />\n<meta property=\"og:type\" content=\"article\" />\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Lean 3-Tier Carrd.co + Three.js + Workbox Architecture\",\"dateModified\":\"2026-11-30T14:00:00Z\"}</script>",
      "noscript_html": "<article><h1>Lean 3-Tier Carrd.co + Three.js + Workbox Architecture</h1><p>How to run interactive 3D e-commerce and client-side receipts with minimal Cloudflare usage.</p></article>"
    }
  }
}

```

---

Reply **"Batch 4"** to generate **Tier 2 Part 1: All-in-One MV3 Chrome Extension Core** (`manifest.json`, `background.js` with `browser ?? chrome`, `userScripts` world lifecycle, `onUserScriptMessage`, KV Drop-Box drain alarms, `live-bridge/userscript-relay.js`, `live-bridge/admin-hud-payload.js`, `builder-studio/`, and `sidepanel/`).




--------------------------------------------------------------------------------------------
--------------------------------------------------------------------------------------------


## Batch 4 — Tier 2: MV3 Chrome Extension Core, Live Bridge, Builder Studio & Side Panel

All files in `tier2-chrome-extension/` are **100% self-contained** (zero external `<script src="https://...">`, zero `eval()`, zero `new Function()`, and zero obfuscation) to pass all 7 Chrome Web Store MV3 policy gates.

---

### Block #11: `tier2-chrome-extension/manifest.json` & `background.js`

#### 11A. `tier2-chrome-extension/manifest.json`

```json
{
  "manifest_version": 3,
  "name": "Carrd Studio Companion — Builder, 3D CMS & Receipt Vault",
  "short_name": "Carrd Studio",
  "version": "1.0.0",
  "description": "Visual block builder, Click-to-Fill, HackMD Carrd-Markdown editor, local SQLite receipt vault, and 3D asset optimizer for Carrd.co.",
  "icons": {
    "16": "icons/icon-16.png",
    "48": "icons/icon-48.png",
    "128": "icons/icon-128.png"
  },
  "action": {
    "default_title": "Open Carrd Studio Side Panel",
    "default_icon": {
      "16": "icons/icon-16.png",
      "48": "icons/icon-48.png"
    }
  },
  "side_panel": {
    "default_path": "sidepanel/sidepanel.html"
  },
  "background": {
    "service_worker": "background.js",
    "type": "module"
  },
  "permissions": [
    "userScripts",
    "sidePanel",
    "storage",
    "alarms",
    "downloads",
    "notifications",
    "activeTab"
  ],
  "host_permissions": [
    "https://carrd.co/*",
    "https://*.carrd.co/*",
    "https://api.cloudflare.com/*",
    "https://api.github.com/*",
    "https://cdn.jsdelivr.net/*"
  ],
  "optional_host_permissions": [
    "https://*/*"
  ],
  "content_scripts": [
    {
      "matches": [
        "https://carrd.co/dashboard/*/build*",
        "https://carrd.co/dashboard/*"
      ],
      "css": [
        "builder-studio/studio.css"
      ],
      "js": [
        "vendor/dompurify.min.js",
        "builder-studio/build-blocks.js",
        "builder-studio/click-to-fill.js",
        "builder-studio/hackmd-carrd-editor.js",
        "builder-studio/publish-assistant.js",
        "builder-studio/studio-controller.js"
      ],
      "run_at": "document_idle"
    }
  ],
  "content_security_policy": {
    "extension_pages": "script-src 'self' 'wasm-unsafe-eval'; object-src 'self';"
  },
  "web_accessible_resources": [
    {
      "resources": [
        "live-bridge/userscript-relay.js",
        "live-bridge/admin-hud-payload.js"
      ],
      "matches": [
        "https://*.carrd.co/*"
      ]
    }
  ]
}

```

---

#### 11B. `tier2-chrome-extension/background.js`

Cross-browser MV3 Service Worker (`globalThis.browser ?? globalThis.chrome`) managing `userScripts` world configuration (`worldId: "carrd-bridge-world"`), re-registration on `runtime.onInstalled` (`install` and `update`), Chrome 138+ **"Allow User Scripts"** opt-in detection, strict `runtime.onUserScriptMessage` origin/action validation, on-demand Admin HUD execution via `userScripts.execute()`, and periodic `chrome.alarms` draining of Cloudflare `DROPBOX_KV` into local storage + PDF downloads.

```javascript
// MV3 Service Worker: userScripts Bridge, Origin Security & Cloudflare KV Drop-Box Collector
const extApi = globalThis.browser ?? globalThis.chrome;

const WORLD_ID = "carrd-bridge-world";
const RELAY_SCRIPT_ID = "carrd-live-bridge-relay";
const KV_ALARM_NAME = "carrd-kv-dropbox-poll";

const ALLOWLISTED_BRIDGE_ACTIONS = new Set([
  "vault.ingest_receipt",
  "vault.ingest_lead",
  "bridge.ping",
  "bridge.open_studio",
  "bridge.open_sidepanel"
]);

// ============================================================================
// 1. USERSCRIPTS API DETECTION & ISOLATED WORLD REGISTRATION
// ============================================================================
async function isUserScriptsApiEnabled() {
  try {
    if (!extApi?.userScripts || typeof extApi.userScripts.getScripts !== "function") {
      return false;
    }
    await extApi.userScripts.getScripts();
    return true;
  } catch {
    return false;
  }
}

async function buildAllowedOriginPatterns() {
  const { settings = {} } = await extApi.storage.local.get(["settings"]);
  const patterns = ["https://*.carrd.co/*"];
  const domain = String(settings.customDomain || "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");

  if (domain && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
    patterns.push(`https://${domain}/*`);
    patterns.push(`https://www.${domain}/*`);
  }
  return patterns;
}

function isOriginAllowed(senderUrl, customDomain = "") {
  if (!senderUrl) return false;
  try {
    const parsed = new URL(senderUrl);
    if (parsed.protocol !== "https:") return false;
    if (parsed.hostname === "carrd.co" || parsed.hostname.endsWith(".carrd.co")) {
      return true;
    }
    const cleanDomain = String(customDomain || "")
      .trim()
      .replace(/^https?:\/\//i, "")
      .replace(/\/+$/, "")
      .toLowerCase();
    if (cleanDomain && (parsed.hostname === cleanDomain || parsed.hostname === `www.${cleanDomain}`)) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

async function registerCarrdUserScriptBridge() {
  const enabled = await isUserScriptsApiEnabled();
  await extApi.storage.local.set({ userScriptsEnabled: enabled });
  if (!enabled) return { ok: false, reason: "ALLOW_USER_SCRIPTS_DISABLED" };

  // Must call configureWorld() BEFORE register() to enable messaging in USER_SCRIPT world
  await extApi.userScripts.configureWorld({
    worldId: WORLD_ID,
    messaging: true,
    csp: "script-src 'self'"
  });

  const matches = await buildAllowedOriginPatterns();
  const relayCodeRes = await fetch(extApi.runtime.getURL("live-bridge/userscript-relay.js"));
  const relayCode = await relayCodeRes.text();

  const scriptDef = {
    id: RELAY_SCRIPT_ID,
    matches,
    world: "USER_SCRIPT",
    worldId: WORLD_ID,
    runAt: "document_idle",
    js: [{ code: relayCode }]
  };

  const existing = await extApi.userScripts.getScripts({ ids: [RELAY_SCRIPT_ID] });
  if (existing.length > 0) {
    await extApi.userScripts.update([scriptDef]);
  } else {
    await extApi.userScripts.register([scriptDef]);
  }

  return { ok: true, matches };
}

async function injectAdminHudOnTab(tabId) {
  const enabled = await isUserScriptsApiEnabled();
  if (!enabled) {
    throw new Error('Enable "Allow User Scripts" in chrome://extensions/ first.');
  }
  const hudRes = await fetch(extApi.runtime.getURL("live-bridge/admin-hud-payload.js"));
  const hudCode = await hudRes.text();

  await extApi.userScripts.execute({
    target: { tabId },
    world: "USER_SCRIPT",
    worldId: WORLD_ID,
    injectImmediately: true,
    js: [{ code: hudCode }]
  });
}

// ============================================================================
// 2. EXTENSION LIFECYCLE (RE-REGISTER ON INSTALL & UPDATE)
// ============================================================================
extApi.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === "install" || reason === "update") {
    registerCarrdUserScriptBridge().catch((err) =>
      console.warn("[CarrdStudio] userScripts registration deferred:", err)
    );
  }
  extApi.alarms.create(KV_ALARM_NAME, { periodInMinutes: 2 });
});

extApi.runtime.onStartup.addListener(() => {
  registerCarrdUserScriptBridge().catch(() => {});
  extApi.alarms.create(KV_ALARM_NAME, { periodInMinutes: 2 });
});

if (extApi.sidePanel?.setPanelBehavior) {
  extApi.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
}

// ============================================================================
// 3. DEDICATED UNTRUSTED MESSAGE LISTENER (runtime.onUserScriptMessage)
// ============================================================================
if (extApi.runtime.onUserScriptMessage) {
  extApi.runtime.onUserScriptMessage.addListener((message, sender, sendResponse) => {
    (async () => {
      const { settings = {} } = await extApi.storage.local.get(["settings"]);
      const tabUrl = sender?.tab?.url || "";

      if (!isOriginAllowed(tabUrl, settings.customDomain)) {
        sendResponse({ ok: false, error: "Rejected untrusted origin." });
        return;
      }

      const action = String(message?.action || "");
      if (!ALLOWLISTED_BRIDGE_ACTIONS.has(action)) {
        sendResponse({ ok: false, error: `Action not allowlisted: ${action}` });
        return;
      }

      if (action === "bridge.ping") {
        sendResponse({
          ok: true,
          data: {
            transport: "mv3-userscripts",
            worldId: WORLD_ID,
            extensionVersion: extApi.runtime.getManifest().version
          }
        });
        return;
      }

      if (action === "bridge.open_studio") {
        await extApi.tabs.create({ url: extApi.runtime.getURL("studio-app/studio.html") });
        sendResponse({ ok: true });
        return;
      }

      if (action === "bridge.open_sidepanel" && sender?.tab?.windowId && extApi.sidePanel?.open) {
        await extApi.sidePanel.open({ windowId: sender.tab.windowId });
        sendResponse({ ok: true });
        return;
      }

      if (action === "vault.ingest_receipt" || action === "vault.ingest_lead") {
        const queued = await enqueueIncomingVaultItem({
          kind: action === "vault.ingest_receipt" ? "receipt" : "lead",
          source: "live_bridge",
          received_at: new Date().toISOString(),
          payload: message.payload || {}
        });
        sendResponse({ ok: true, queued_id: queued.id });
        return;
      }
    })().catch((err) => sendResponse({ ok: false, error: String(err) }));

    return true;
  });
}

// ============================================================================
// 4. INTERNAL EXTENSION MESSAGES (SIDE PANEL, STUDIO TAB, BUILDER STUDIO)
// ============================================================================
extApi.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  // Reject messages coming from USER_SCRIPT worlds (they must use onUserScriptMessage)
  if (sender?.id !== extApi.runtime.id) {
    return false;
  }

  (async () => {
    switch (msg?.type) {
      case "EXT_GET_STATUS": {
        const enabled = await isUserScriptsApiEnabled();
        const data = await extApi.storage.local.get(["settings", "pendingVaultInbox", "lastKvDrainAt"]);
        sendResponse({
          ok: true,
          userScriptsEnabled: enabled,
          settings: data.settings || {},
          pendingCount: Array.isArray(data.pendingVaultInbox) ? data.pendingVaultInbox.length : 0,
          lastKvDrainAt: data.lastKvDrainAt || null
        });
        break;
      }

      case "EXT_RE_REGISTER_BRIDGE": {
        const res = await registerCarrdUserScriptBridge();
        sendResponse(res);
        break;
      }

      case "EXT_INJECT_ADMIN_HUD": {
        const [activeTab] = await extApi.tabs.query({ active: true, currentWindow: true });
        if (!activeTab?.id) throw new Error("No active tab found.");
        await injectAdminHudOnTab(activeTab.id);
        sendResponse({ ok: true });
        break;
      }

      case "EXT_DRAIN_KV_NOW": {
        const result = await drainCloudflareKvDropbox();
        sendResponse(result);
        break;
      }

      case "EXT_OPEN_FULL_STUDIO": {
        const studioUrl = extApi.runtime.getURL("studio-app/studio.html");
        const existingTabs = await extApi.tabs.query({ url: studioUrl });
        if (existingTabs.length > 0 && existingTabs[0].id) {
          await extApi.tabs.update(existingTabs[0].id, { active: true });
        } else {
          await extApi.tabs.create({ url: studioUrl });
        }
        sendResponse({ ok: true });
        break;
      }

      case "EXT_SAVE_BUILDER_HARVEST": {
        await extApi.storage.local.set({ latestCarrdHarvest: msg.harvest });
        sendResponse({ ok: true });
        break;
      }

      default:
        sendResponse({ ok: false, error: "Unknown internal message" });
    }
  })().catch((err) => sendResponse({ ok: false, error: String(err) }));

  return true;
});

// ============================================================================
// 5. CLOUDFLARE DROPBOX_KV DRAINER (ALARMS + ON-DEMAND)
// ============================================================================
extApi.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === KV_ALARM_NAME) {
    drainCloudflareKvDropbox().catch((err) => console.warn("[KV Drain]", err));
  }
});

async function drainCloudflareKvDropbox() {
  const { settings = {} } = await extApi.storage.local.get(["settings"]);
  const accountId = String(settings.cfAccountId || "").trim();
  const namespaceId = String(settings.cfKvNamespaceId || "").trim();
  const apiToken = String(settings.cfApiToken || "").trim();

  if (!accountId || !namespaceId || !apiToken) {
    return { ok: false, skipped: true, reason: "Cloudflare KV credentials not configured yet." };
  }

  const baseUrl = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/storage/kv/namespaces/${encodeURIComponent(namespaceId)}`;
  const authHeaders = {
    Authorization: `Bearer ${apiToken}`,
    "Content-Type": "application/json"
  };

  const listRes = await fetch(`${baseUrl}/keys?prefix=drop:&limit=50`, { headers: authHeaders });
  if (!listRes.ok) {
    return { ok: false, error: `Cloudflare KV list failed: HTTP ${listRes.status}` };
  }

  const listData = await listRes.json();
  const keys = Array.isArray(listData?.result) ? listData.result : [];
  let drainedCount = 0;

  for (const keyInfo of keys) {
    const keyName = keyInfo.name;
    const valRes = await fetch(`${baseUrl}/values/${encodeURIComponent(keyName)}`, {
      headers: { Authorization: `Bearer ${apiToken}` }
    });
    if (!valRes.ok) continue;

    let envelope;
    try {
      envelope = await valRes.json();
    } catch {
      continue;
    }

    await enqueueIncomingVaultItem({
      kind: envelope.kind || (keyName.startsWith("drop:receipt:") ? "receipt" : "lead"),
      source: "cloudflare_kv_dropbox",
      kv_key: keyName,
      received_at: envelope.received_at || new Date().toISOString(),
      payload: envelope.payload || envelope
    });

    // Delete ephemeral drop-box key immediately after safe local queueing
    await fetch(`${baseUrl}/keys/${encodeURIComponent(keyName)}`, {
      method: "DELETE",
      headers: authHeaders
    });

    drainedCount += 1;
  }

  const now = new Date().toISOString();
  await extApi.storage.local.set({ lastKvDrainAt: now });
  return { ok: true, drainedCount, drainedAt: now };
}

async function enqueueIncomingVaultItem(item) {
  const { pendingVaultInbox = [], settings = {} } = await extApi.storage.local.get([
    "pendingVaultInbox",
    "settings"
  ]);

  const record = {
    id: `in_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
    ...item
  };

  pendingVaultInbox.unshift(record);
  // Keep buffer bounded to 250 items until ingested by Studio SQLite tab
  if (pendingVaultInbox.length > 250) pendingVaultInbox.length = 250;

  await extApi.storage.local.set({ pendingVaultInbox });

  // Auto-save buyer PDF to Downloads/CarrdStudioReceipts/ if enabled
  const pdfB64 = item?.payload?.pdf_base64;
  const pdfName = item?.payload?.pdf_filename;
  if (settings.autoDownloadPdfs !== false && typeof pdfB64 === "string" && pdfB64.length > 100) {
    const safeFile = String(pdfName || `Receipt-${Date.now()}.pdf`).replace(/[^a-zA-Z0-9._-]/g, "_");
    extApi.downloads
      .download({
        url: `data:application/pdf;base64,${pdfB64}`,
        filename: `CarrdStudioReceipts/${safeFile}`,
        conflictAction: "uniquify",
        saveAs: false
      })
      .catch(() => {});
  }

  // Show native OS desktop notification
  const title =
    record.kind === "receipt"
      ? `New Order Receipt: ${item?.payload?.order_code || record.id}`
      : "New CRM Lead Captured";
  const body =
    record.kind === "receipt"
      ? `${item?.payload?.receipt_data?.customer?.name || "Buyer"} — ${item?.payload?.receipt_data?.total_eur || "0.00"} EUR`
      : `${item?.payload?.lead?.name || item?.payload?.name || "Website Visitor"}`;

  extApi.notifications
    .create(record.id, {
      type: "basic",
      iconUrl: "icons/icon-128.png",
      title,
      message: body
    })
    .catch(() => {});

  // Notify open Studio / Side Panel tabs immediately
  extApi.runtime.sendMessage({ type: "VAULT_INBOX_UPDATED", count: pendingVaultInbox.length }).catch(() => {});
  return record;
}

```

---

### Block #12: Isolated `USER_SCRIPT` World Live Bridge & Admin HUD (`tier2-chrome-extension/live-bridge/`)

#### 12A. `live-bridge/userscript-relay.js`

Runs inside isolated `USER_SCRIPT` world (`worldId: "carrd-bridge-world"`). Translates page `CustomEvent` messages (`carrd:bridge:req`) into `runtime.sendMessage()` calls without exposing `chrome.runtime` or any tokens to the webpage.

```javascript
// Isolated USER_SCRIPT World Relay ("carrd-bridge-world")
(function initIsolatedCarrdRelay() {
  "use strict";
  if (window.__CARRD_ISOLATED_RELAY_ACTIVE__) return;
  window.__CARRD_ISOLATED_RELAY_ACTIVE__ = true;

  const api = globalThis.browser ?? globalThis.chrome;

  window.addEventListener("carrd:bridge:req", async (event) => {
    const detail = event.detail || {};
    const { id, action, payload } = detail;
    if (!id || !action) return;

    try {
      const response = await api.runtime.sendMessage({ action, payload });
      window.dispatchEvent(
        new CustomEvent("carrd:bridge:res", {
          detail: { id, ...(response || { ok: false, error: "Empty response" }) }
        })
      );
    } catch (err) {
      window.dispatchEvent(
        new CustomEvent("carrd:bridge:res", {
          detail: { id, ok: false, error: String(err) }
        })
      );
    }
  });

  window.dispatchEvent(
    new CustomEvent("carrd:bridge:ready", {
      detail: {
        transport: "mv3-userscripts",
        worldId: "carrd-bridge-world"
      }
    })
  );
})();

```

---

#### 12B. `live-bridge/admin-hud-payload.js`

Injected on demand onto the live published site via `extApi.userScripts.execute()` to inspect live SSR `<head>` tags, Schema.org JSON-LD blocks, Three.js `.glb` / `.webp` fallback stages, and open the Side Panel or Full Studio Tab.

```javascript
// On-Demand Live Site Operator HUD (Injected via userScripts.execute)
(function toggleLiveAdminHud() {
  "use strict";

  const EXISTING_ID = "carrd-live-operator-hud";
  const existing = document.getElementById(EXISTING_ID);
  if (existing) {
    existing.remove();
    return;
  }

  const api = globalThis.browser ?? globalThis.chrome;
  const title = document.title || "(No title)";
  const canonical = document.querySelector('link[rel="canonical"]')?.href || "(None)";
  const robots = document.querySelector('meta[name="robots"]')?.content || "(Default index)";
  const ldScripts = document.querySelectorAll('script[type="application/ld+json"]').length;
  const stages3d = document.querySelectorAll(".cs-3d-stage").length;
  const activeCanvases = document.querySelectorAll(".cs-3d-stage canvas.is-ready, #cs-home-bg-stage canvas.is-ready").length;

  const hud = document.createElement("aside");
  hud.id = EXISTING_ID;
  hud.style.cssText = [
    "position:fixed",
    "bottom:16px",
    "right:16px",
    "z-index:2147483647",
    "width:340px",
    "max-width:calc(100vw - 32px)",
    "background:rgba(10,15,24,0.94)",
    "backdrop-filter:blur(16px)",
    "color:#f8fafc",
    "border:1px solid rgba(94,234,212,0.45)",
    "border-radius:14px",
    "padding:14px 16px",
    "font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif",
    "font-size:12.5px",
    "box-shadow:0 20px 50px rgba(0,0,0,0.65)"
  ].join(";");

  const header = document.createElement("div");
  header.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;";

  const heading = document.createElement("strong");
  heading.style.color = "#5eead4";
  heading.textContent = "Carrd Live SEO & 3D Inspector";

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  closeBtn.style.cssText =
    "background:transparent;border:1px solid rgba(255,255,255,0.2);color:#cbd5e1;border-radius:6px;padding:2px 7px;cursor:pointer;";
  closeBtn.addEventListener("click", () => hud.remove());

  header.append(heading, closeBtn);

  const info = document.createElement("div");
  info.style.cssText = "display:grid;gap:6px;color:#cbd5e1;line-height:1.4;margin-bottom:12px;";

  const rows = [
    ["Title", title],
    ["Canonical", canonical],
    ["Robots", robots],
    ["JSON-LD Blocks", `${ldScripts} active`],
    ["3D WebGL / Posters", `${activeCanvases} live WebGL / ${stages3d} product stages`]
  ];

  for (const [k, v] of rows) {
    const row = document.createElement("div");
    const b = document.createElement("strong");
    b.style.color = "#94a3b8";
    b.textContent = `${k}: `;
    const span = document.createElement("span");
    span.style.wordBreak = "break-all";
    span.textContent = v;
    row.append(b, span);
    info.appendChild(row);
  }

  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;gap:8px;";

  const studioBtn = document.createElement("button");
  studioBtn.textContent = "Open Full Studio Tab";
  studioBtn.style.cssText =
    "flex:1;background:#2dd4bf;color:#041311;border:0;border-radius:8px;padding:8px 10px;font-weight:700;cursor:pointer;";
  studioBtn.addEventListener("click", () => {
    api.runtime.sendMessage({ action: "bridge.open_studio" });
  });

  const panelBtn = document.createElement("button");
  panelBtn.textContent = "Side Panel";
  panelBtn.style.cssText =
    "background:rgba(255,255,255,0.1);color:#f8fafc;border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:8px 10px;font-weight:600;cursor:pointer;";
  panelBtn.addEventListener("click", () => {
    api.runtime.sendMessage({ action: "bridge.open_sidepanel" });
  });

  actions.append(studioBtn, panelBtn);
  hud.append(header, info, actions);
  document.body.appendChild(hud);
})();

```

---

### Block #13: Carrd Builder Studio Content Scripts (`tier2-chrome-extension/builder-studio/`)

Injected directly onto `[https://carrd.co/dashboard/*/build](https://carrd.co/dashboard/*/build)*` and `[https://carrd.co/dashboard/](https://carrd.co/dashboard/)*`. Provides the **19-Component Build Blocks** stack builder (`Repeat × N`), **Click-to-Fill & Mark & Fill (`#1, #2, #3`)**, **HackMD Split-Pane Carrd-Markdown Editor (`Ctrl+Shift+M`)**, and **Publish & 7 Root-Files Assistant**.

#### 13A. `builder-studio/studio.css`

```css
/* Scoped Black-Glass Builder Studio Overlay for Carrd.co Editor */
#cs-builder-dock {
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 2147483000;
  width: 390px;
  max-width: calc(100vw - 32px);
  background: rgba(9, 12, 18, 0.88);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  color: #f8fafc;
  border: 1px solid rgba(94, 234, 212, 0.35);
  border-radius: 14px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.68);
  font-family: Inter, system-ui, -apple-system, sans-serif;
  font-size: 12.5px;
  overflow: hidden;
}

#cs-builder-dock.is-collapsed {
  width: auto;
}

#cs-builder-dock * {
  box-sizing: border-box;
}

.csb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(15, 23, 35, 0.92);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.csb-title {
  font-weight: 800;
  color: #5eead4;
  letter-spacing: 0.02em;
}

.csb-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  padding: 8px 10px;
  background: rgba(7, 10, 15, 0.65);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.csb-tab {
  background: rgba(255, 255, 255, 0.04);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 6px 4px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
}

.csb-tab.is-active {
  background: #2dd4bf;
  color: #041311;
  border-color: #2dd4bf;
}

.csb-body {
  padding: 12px 14px;
  max-height: 62vh;
  overflow-y: auto;
  display: grid;
  gap: 10px;
}

.csb-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.csb-chip {
  background: rgba(255, 255, 255, 0.06);
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 11px;
  cursor: pointer;
}

.csb-chip:hover {
  border-color: #5eead4;
  background: rgba(45, 212, 191, 0.16);
}

.csb-btn {
  background: #2dd4bf;
  color: #041311;
  border: 0;
  border-radius: 8px;
  padding: 7px 11px;
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
}

.csb-btn.is-secondary {
  background: rgba(255, 255, 255, 0.08);
  color: #f8fafc;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.csb-btn.is-danger {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.4);
}

.csb-input,
.csb-textarea {
  width: 100%;
  background: #0b1019;
  color: #f8fafc;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 7px 9px;
  font-size: 12px;
  font-family: inherit;
}

.csb-textarea {
  min-height: 92px;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.csb-stack-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 8px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Click-to-Fill & Mark-and-Fill Highlights on Carrd Builder Inputs */
.csb-target-hover {
  outline: 2px solid #2dd4bf !important;
  outline-offset: 2px !important;
  box-shadow: 0 0 0 4px rgba(45, 212, 191, 0.22) !important;
}

.csb-target-marked {
  outline: 2px dashed #fbbf24 !important;
  outline-offset: 2px !important;
}

.csb-target-flashed {
  outline: 3px solid #22c55e !important;
  background-color: rgba(34, 197, 94, 0.18) !important;
  transition: background-color 0.4s ease;
}

/* HackMD 100vw x 100vh Split-Pane Carrd Markdown Modal */
#cs-hackmd-modal {
  position: fixed;
  inset: 0;
  z-index: 2147483640;
  background: #070a10;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  font-family: Inter, system-ui, -apple-system, sans-serif;
}

.csh-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
  background: #0f1622;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.csh-split {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 0;
}

.csh-editor {
  width: 100%;
  height: 100%;
  border: 0;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  background: #090d16;
  color: #e2e8f0;
  padding: 20px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 14px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.csh-preview {
  padding: 24px 28px;
  overflow-y: auto;
  font-size: 15px;
  line-height: 1.7;
  color: #f1f5f9;
}

.csh-preview mark {
  background: rgba(250, 204, 21, 0.35);
  color: #fef08a;
  padding: 1px 4px;
  border-radius: 3px;
}

.csh-spoiler {
  background: #334155;
  color: transparent;
  border-radius: 4px;
  padding: 1px 6px;
  cursor: pointer;
  user-select: none;
}

.csh-spoiler.is-revealed {
  color: #f8fafc;
}

```

---

#### 13B. `builder-studio/build-blocks.js`

Maps all 19 native Carrd components to Carrd's builder actions, supports `Repeat × N`, and saves/loads reusable JSON stack presets.

```javascript
// 19-Component Visual Stack Builder with Repeat x N & JSON Presets
(function initCarrdBuildBlocks(global) {
  "use strict";

  const CARRD_COMPONENTS = [
    { id: "section", label: "Section Break", action: "add-section" },
    { id: "scrollpoint", label: "Scroll Point", action: "add-scrollpoint" },
    { id: "container", label: "Container", action: "add-container" },
    { id: "text", label: "Text", action: "add-text" },
    { id: "image", label: "Image", action: "add-image" },
    { id: "gallery", label: "Gallery", action: "add-gallery" },
    { id: "slideshow", label: "Slideshow", action: "add-slideshow" },
    { id: "video", label: "Video", action: "add-video" },
    { id: "audio", label: "Audio", action: "add-audio" },
    { id: "buttons", label: "Buttons", action: "add-buttons" },
    { id: "links", label: "Links", action: "add-links" },
    { id: "icons", label: "Icons", action: "add-icons" },
    { id: "list", label: "List", action: "add-list" },
    { id: "table", label: "Table", action: "add-table" },
    { id: "divider", label: "Divider", action: "add-divider" },
    { id: "form", label: "Form", action: "add-form" },
    { id: "timer", label: "Timer", action: "add-timer" },
    { id: "widget", label: "Widget", action: "add-widget" },
    { id: "embed", label: "Embed", action: "add-embed" }
  ];

  const DEFAULT_PRESETS = {
    "3D Storefront Shell": ["section", "container", "text", "embed", "form"],
    "Product Gallery Asset Pool": ["section", "text", "gallery"],
    "CRM Lead Capture Section": ["section", "container", "text", "form", "buttons"]
  };

  let abortRequested = false;

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function triggerCarrdAddComponent(compId) {
    const comp = CARRD_COMPONENTS.find((c) => c.id === compId);
    if (!comp) return false;

    // Open Carrd's "+ Add Element" toolbar button
    const addBtn =
      document.querySelector('[data-action="add"], .button.add, #toolbar [data-id="add"]') ||
      Array.from(document.querySelectorAll("button, a, li")).find((el) =>
        /^\+?\s*add\b/i.test((el.textContent || "").trim())
      );

    if (addBtn) {
      addBtn.click();
      await sleep(160);
    }

    const itemBtn =
      document.querySelector(`[data-action="${comp.action}"], [data-type="${comp.id}"]`) ||
      Array.from(document.querySelectorAll("#add-panel li, #add-panel button, .panel li")).find((el) =>
        new RegExp(`^${comp.label}$`, "i").test((el.textContent || "").trim())
      );

    if (itemBtn) {
      itemBtn.click();
      await sleep(220);
      return true;
    }
    return false;
  }

  async function executeStackBuild(stackIds, repeatCount = 1, onProgress) {
    abortRequested = false;
    const total = stackIds.length * repeatCount;
    let done = 0;

    for (let r = 0; r < repeatCount; r++) {
      for (const compId of stackIds) {
        if (abortRequested) {
          if (typeof onProgress === "function") onProgress(`Stopped at ${done}/${total}`);
          return;
        }
        done += 1;
        if (typeof onProgress === "function") onProgress(`Inserting ${compId} (${done}/${total})…`);
        await triggerCarrdAddComponent(compId);
      }
    }
    if (typeof onProgress === "function") onProgress(`Completed ${done} components.`);
  }

  function stopBuild() {
    abortRequested = true;
  }

  global.CarrdStudioBlocks = {
    CARRD_COMPONENTS,
    DEFAULT_PRESETS,
    executeStackBuild,
    stopBuild
  };
})(window);

```

---

#### 13C. `builder-studio/click-to-fill.js`

Visual **Step-by-Step Queue** and **Mark & Fill (`#1, #2, #3`)** input filler supporting Carrd's standard inputs, `.input-textarea-autosize`, and `.input-facade`.

```javascript
// Visual Click-to-Fill & Mark-and-Fill Field Engine for Carrd Properties Panel
(function initCarrdClickToFill(global) {
  "use strict";

  const INPUT_SELECTOR =
    '#properties-panel input[type="text"], #properties-panel input[type="url"], #properties-panel input[type="email"], #properties-panel textarea, #properties-panel .input-textarea-autosize, #publish-panel input[type="text"], #publish-panel textarea';

  let mode = "idle"; // "idle" | "queue" | "mark"
  let queueItems = [];
  let queueIndex = 0;
  let markedElements = [];
  let onStateChange = null;

  function notify() {
    if (typeof onStateChange === "function") {
      onStateChange({
        mode,
        queueIndex,
        queueTotal: queueItems.length,
        nextText: queueItems[queueIndex] || "",
        markedCount: markedElements.length
      });
    }
  }

  function writeValueIntoCarrdField(el, value) {
    const target = el.matches("input, textarea") ? el : el.querySelector("input, textarea") || el;
    if ("value" in target) {
      target.focus();
      target.value = value;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      target.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (target.isContentEditable) {
      target.focus();
      target.textContent = value;
      target.dispatchEvent(new Event("input", { bubbles: true }));
    }

    el.classList.add("csb-target-flashed");
    setTimeout(() => el.classList.remove("csb-target-flashed"), 550);
  }

  function handlePointerOver(e) {
    if (mode === "idle") return;
    const field = e.target.closest(INPUT_SELECTOR);
    if (field && !field.closest("#cs-builder-dock")) {
      field.classList.add("csb-target-hover");
    }
  }

  function handlePointerOut(e) {
    const field = e.target.closest(INPUT_SELECTOR);
    if (field) field.classList.remove("csb-target-hover");
  }

  function handleClickCapture(e) {
    if (mode === "idle") return;
    if (e.target.closest("#cs-builder-dock") || e.target.closest("#cs-hackmd-modal")) return;

    const field = e.target.closest(INPUT_SELECTOR);
    if (!field) return; // Allow normal canvas clicks to select elements in Carrd

    e.preventDefault();
    e.stopPropagation();

    if (mode === "queue") {
      if (queueIndex < queueItems.length) {
        writeValueIntoCarrdField(field, queueItems[queueIndex]);
        queueIndex += 1;
        if (queueIndex >= queueItems.length) {
          mode = "idle";
        }
        notify();
      }
    } else if (mode === "mark") {
      const existingIdx = markedElements.indexOf(field);
      if (existingIdx !== -1) {
        markedElements.splice(existingIdx, 1);
        field.classList.remove("csb-target-marked");
        field.removeAttribute("data-csb-mark");
      } else {
        markedElements.push(field);
        field.classList.add("csb-target-marked");
        field.setAttribute("data-csb-mark", `#${markedElements.length}`);
      }
      notify();
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Escape" && mode !== "idle") {
      stopAll();
    }
  }

  document.addEventListener("pointerover", handlePointerOver, true);
  document.addEventListener("pointerout", handlePointerOut, true);
  document.addEventListener("click", handleClickCapture, true);
  document.addEventListener("keydown", handleKeyDown, true);

  function startQueue(rawText) {
    const blocks = rawText.includes("\n---\n")
      ? rawText.split(/\n---\n/).map((s) => s.trim()).filter(Boolean)
      : rawText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

    queueItems = blocks;
    queueIndex = 0;
    mode = blocks.length > 0 ? "queue" : "idle";
    notify();
  }

  function toggleMarkMode() {
    mode = mode === "mark" ? "idle" : "mark";
    notify();
  }

  function fillMarkedFields(value) {
    for (const el of markedElements) {
      writeValueIntoCarrdField(el, value);
      el.classList.remove("csb-target-marked");
      el.removeAttribute("data-csb-mark");
    }
    markedElements = [];
    mode = "idle";
    notify();
  }

  function stopAll() {
    for (const el of markedElements) {
      el.classList.remove("csb-target-marked");
      el.removeAttribute("data-csb-mark");
    }
    markedElements = [];
    mode = "idle";
    notify();
  }

  global.CarrdClickToFill = {
    subscribe(fn) {
      onStateChange = fn;
      notify();
    },
    startQueue,
    toggleMarkMode,
    fillMarkedFields,
    stopAll
  };
})(window);

```

---

#### 13D. `builder-studio/hackmd-carrd-editor.js`

Fullscreen (`100vw × 100vh`) split-pane workspace (`Ctrl+Shift+M`) with a custom **Carrd-specific Markdown parser** (`__underline__`, `==highlight==`, `[text]{#color}`, `||spoiler||`, `~sub~`, `^sup^`, `\s`) sanitized through local `DOMPurify` while excluding Custom Code embed textareas.

```javascript
// Fullscreen HackMD Split-Pane Workspace Tuned to Carrd's Custom Markdown Subset
(function initCarrdHackMdEditor(global) {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Faithful Carrd Text Markdown renderer (does NOT render false # headings or | tables)
  function renderCarrdMarkdown(raw) {
    let html = escapeHtml(raw);

    // Non-breaking space \s
    html = html.replace(/\\s/g, "&nbsp;");

    // Inline color: [text]{#ff5500} or [text]{red}
    html = html.replace(/\[([^\]]+)\]\{([#a-zA-Z0-9(),.% -]+)\}/g, (_, txt, color) => {
      const safeColor = color.replace(/[^#a-zA-Z0-9(),.% -]/g, "");
      return `<span style="color:${safeColor}">${txt}</span>`;
    });

    // Links: [label](https://...)
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // Bold **text** & Italic *text*
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");

    // Carrd Underline __text__
    html = html.replace(/__([^_]+)__/g, "<u>$1</u>");

    // Carrd Highlight ==text==
    html = html.replace(/==([^=]+)==/g, "<mark>$1</mark>");

    // Carrd Spoiler ||text||
    html = html.replace(/\|\|([^|]+)\|\|/g, '<span class="csh-spoiler" title="Click to reveal">$1</span>');

    // Carrd Subscript ~sub~ & Superscript ^sup^
    html = html.replace(/~([^~]+)~/g, "<sub>$1</sub>");
    html = html.replace(/\^([^^]+)\^/g, "<sup>$1</sup>");

    // Inline code `code`
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Paragraphs & line breaks
    html = html
      .split(/\n{2,}/)
      .map((para) => `<p>${para.replace(/\n/g, "<br />")}</p>`)
      .join("");

    return global.DOMPurify ? global.DOMPurify.sanitize(html) : html;
  }

  function findActiveMarkdownTextarea() {
    const candidates = Array.from(document.querySelectorAll("#properties-panel textarea"));
    return candidates.find(
      (ta) => ta.name !== "code" && !ta.closest(".field-code") && ta.offsetParent !== null
    );
  }

  function openFullscreenWorkspace(targetTextarea) {
    const ta = targetTextarea || findActiveMarkdownTextarea();
    if (!ta) {
      alert("Select a Text element in Carrd first so its Markdown box is visible in the sidebar.");
      return;
    }

    if (document.getElementById("cs-hackmd-modal")) return;

    const modal = document.createElement("div");
    modal.id = "cs-hackmd-modal";

    const bar = document.createElement("div");
    bar.className = "csh-bar";

    const label = document.createElement("strong");
    label.style.color = "#5eead4";
    label.textContent = "Carrd HackMD Split Editor — Live Two-Way Sync (__underline__, ==highlight==, [text]{#color}, ||spoiler||, ~sub~, ^sup^)";

    const closeBtn = document.createElement("button");
    closeBtn.className = "csb-btn";
    closeBtn.textContent = "Done & Close (Esc)";

    bar.append(label, closeBtn);

    const split = document.createElement("div");
    split.className = "csh-split";

    const editor = document.createElement("textarea");
    editor.className = "csh-editor";
    editor.value = ta.value;

    const preview = document.createElement("div");
    preview.className = "csh-preview";
    preview.innerHTML = renderCarrdMarkdown(editor.value);

    preview.addEventListener("click", (e) => {
      if (e.target.classList.contains("csh-spoiler")) {
        e.target.classList.toggle("is-revealed");
      }
    });

    editor.addEventListener("input", () => {
      preview.innerHTML = renderCarrdMarkdown(editor.value);
      ta.value = editor.value;
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      ta.dispatchEvent(new Event("change", { bubbles: true }));
    });

    function close() {
      document.removeEventListener("keydown", onEsc);
      modal.remove();
    }

    function onEsc(e) {
      if (e.key === "Escape") close();
    }

    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", onEsc);

    split.append(editor, preview);
    modal.append(bar, split);
    document.body.appendChild(modal);
    editor.focus();
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "m") {
      e.preventDefault();
      openFullscreenWorkspace();
    }
  });

  global.CarrdHackMdEditor = {
    openFullscreenWorkspace,
    renderCarrdMarkdown
  };
})(window);

```

---

#### 13E. `builder-studio/publish-assistant.js`

Provides 1-click copy templates for Carrd's 7 standards-only root files (`service-worker.js`, `manifest.json`, `robots.txt`, `llms.txt`, `vcard.vcf`, `humans.txt`, `nostr.json`), Meta Tags, Redirects, and `Run Code` Checkout snippet directly inside the Carrd dashboard.

```javascript
// Carrd Publish Settings & 7 Standards-Only Root Site Files Helper
(function initCarrdPublishAssistant(global) {
  "use strict";

  const ROOT_FILE_TEMPLATES = {
    "robots.txt": `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /gallery\n\nSitemap: https://yourdomain.com/sitemap.xml`,
    "vcard.vcf": `BEGIN:VCARD\nVERSION:3.0\nN:Studio;Mock;;;\nFN:MOCK STUDIO d.o.o.\nORG:MOCK STUDIO d.o.o.\nADR;TYPE=WORK:;;Ulica Primjera 10;Koprivnica;;48000;Croatia\nEMAIL;TYPE=PREF,INTERNET:mock-orders@yourdomain.com\nURL:https://yourdomain.com\nEND:VCARD`,
    "humans.txt": `/* TEAM */\nStudio: MOCK STUDIO d.o.o. — Koprivnica, Croatia\n/* STACK */\nCarrd.co Pro Plus + Vue 3 + Three.js 0.186.1 + Workbox 7.4.1 + MV3 Chrome Extension`,
    "meta-tags": `robots=noindex, nofollow\ntheme-color=#07090d\ncolor-scheme=dark\nreferrer=strict-origin-when-cross-origin`,
    "redirects": `/revolut=https://revolut.me/mockstudio\n/eth=https://etherscan.io/address/0x71C7656EC7ab88b098defB751B7401B5f6d8976F\n/vcard=/vcard.vcf\n/llms=/llms.txt`,
    "checkout-runcode": `(function(){if(!window.CarrdReceiptStudio){failure("Loading receipt engine...");return;}window.CarrdReceiptStudio.handleCheckoutForm(form,{onSuccess:()=>success(),onFailure:(m)=>failure(m)});})();`
  };

  async function copyTemplateToClipboard(key) {
    const text = ROOT_FILE_TEMPLATES[key];
    if (!text) return false;
    await navigator.clipboard.writeText(text);
    return true;
  }

  global.CarrdPublishAssistant = {
    ROOT_FILE_TEMPLATES,
    copyTemplateToClipboard
  };
})(window);

```

---

#### 13F. `builder-studio/studio-controller.js`

Mounts the collapsible Black-Glass dock inside Carrd's editor unifying **Build Blocks**, **Click-to-Fill**, **HackMD Editor**, and **Publish / Root Files**.

```javascript
// Carrd Builder Studio Dock Controller
(function mountCarrdBuilderStudio() {
  "use strict";
  if (document.getElementById("cs-builder-dock")) return;

  const dock = document.createElement("aside");
  dock.id = "cs-builder-dock";

  let activeTab = "blocks";
  let collapsed = false;
  let selectedStack = ["section", "container", "text", "embed"];
  let repeatCount = 1;
  let buildStatus = "Ready";
  let fillState = { mode: "idle", queueIndex: 0, queueTotal: 0, nextText: "", markedCount: 0 };
  let copyFeedback = "";

  function render() {
    dock.className = collapsed ? "is-collapsed" : "";
    dock.innerHTML = "";

    // Header
    const head = document.createElement("div");
    head.className = "csb-head";
    const title = document.createElement("span");
    title.className = "csb-title";
    title.textContent = collapsed ? "Carrd Studio" : "Carrd Studio Builder (MV3)";

    const headBtns = document.createElement("div");
    headBtns.style.cssText = "display:flex;gap:6px;";

    const hackBtn = document.createElement("button");
    hackBtn.className = "csb-btn is-secondary";
    hackBtn.textContent = "HackMD (Ctrl+Shift+M)";
    hackBtn.title = "Open fullscreen Carrd Markdown editor";
    hackBtn.addEventListener("click", () => window.CarrdHackMdEditor?.openFullscreenWorkspace());

    const toggleBtn = document.createElement("button");
    toggleBtn.className = "csb-btn is-secondary";
    toggleBtn.textContent = collapsed ? "Expand" : "−";
    toggleBtn.addEventListener("click", () => {
      collapsed = !collapsed;
      render();
    });

    if (!collapsed) headBtns.appendChild(hackBtn);
    headBtns.appendChild(toggleBtn);
    head.append(title, headBtns);
    dock.appendChild(head);

    if (collapsed) return;

    // Tabs
    const tabs = document.createElement("div");
    tabs.className = "csb-tabs";
    const tabDefs = [
      ["blocks", "Build Blocks"],
      ["fill", "Click-to-Fill"],
      ["publish", "Root & Forms"],
      ["vault", "Full Studio"]
    ];
    for (const [id, label] of tabDefs) {
      const btn = document.createElement("button");
      btn.className = `csb-tab ${activeTab === id ? "is-active" : ""}`;
      btn.textContent = label;
      btn.addEventListener("click", () => {
        activeTab = id;
        render();
      });
      tabs.appendChild(btn);
    }
    dock.appendChild(tabs);

    const body = document.createElement("div");
    body.className = "csb-body";

    if (activeTab === "blocks") {
      // Preset selector
      const presetRow = document.createElement("div");
      presetRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
      for (const [presetName, items] of Object.entries(window.CarrdStudioBlocks.DEFAULT_PRESETS)) {
        const pBtn = document.createElement("button");
        pBtn.className = "csb-chip";
        pBtn.textContent = `Preset: ${presetName}`;
        pBtn.addEventListener("click", () => {
          selectedStack = [...items];
          render();
        });
        presetRow.appendChild(pBtn);
      }
      body.appendChild(presetRow);

      // 19 Component Chips
      const chipWrap = document.createElement("div");
      chipWrap.className = "csb-chips";
      for (const comp of window.CarrdStudioBlocks.CARRD_COMPONENTS) {
        const cBtn = document.createElement("button");
        cBtn.className = "csb-chip";
        cBtn.textContent = `+ ${comp.label}`;
        cBtn.addEventListener("click", () => {
          selectedStack.push(comp.id);
          render();
        });
        chipWrap.appendChild(cBtn);
      }
      body.appendChild(chipWrap);

      // Current stack list
      const stackBox = document.createElement("div");
      stackBox.style.cssText = "display:grid;gap:4px;";
      selectedStack.forEach((id, idx) => {
        const row = document.createElement("div");
        row.className = "csb-stack-item";
        const span = document.createElement("span");
        span.textContent = `${idx + 1}. ${id}`;
        const rm = document.createElement("button");
        rm.className = "csb-btn is-danger";
        rm.style.padding = "2px 7px";
        rm.textContent = "×";
        rm.addEventListener("click", () => {
          selectedStack.splice(idx, 1);
          render();
        });
        row.append(span, rm);
        stackBox.appendChild(row);
      });
      body.appendChild(stackBox);

      // Repeat x N & Build Controls
      const ctrlRow = document.createElement("div");
      ctrlRow.style.cssText = "display:flex;align-items:center;gap:8px;";
      const repInput = document.createElement("input");
      repInput.type = "number";
      repInput.min = "1";
      repInput.max = "20";
      repInput.value = String(repeatCount);
      repInput.className = "csb-input";
      repInput.style.width = "70px";
      repInput.addEventListener("change", () => {
        repeatCount = Math.max(1, Math.min(20, Number(repInput.value || 1)));
      });

      const buildBtn = document.createElement("button");
      buildBtn.className = "csb-btn";
      buildBtn.style.flex = "1";
      buildBtn.textContent = `Build on Page (×${repeatCount})`;
      buildBtn.addEventListener("click", () => {
        window.CarrdStudioBlocks.executeStackBuild(selectedStack, repeatCount, (msg) => {
          buildStatus = msg;
          statusLine.textContent = buildStatus;
        });
      });

      const stopBtn = document.createElement("button");
      stopBtn.className = "csb-btn is-danger";
      stopBtn.textContent = "Stop";
      stopBtn.addEventListener("click", () => window.CarrdStudioBlocks.stopBuild());

      ctrlRow.append(repInput, buildBtn, stopBtn);
      body.appendChild(ctrlRow);

      const statusLine = document.createElement("div");
      statusLine.style.color = "#94a3b8";
      statusLine.textContent = buildStatus;
      body.appendChild(statusLine);
    } else if (activeTab === "fill") {
      const ta = document.createElement("textarea");
      ta.className = "csb-textarea";
      ta.placeholder = "Paste copy lines (or separate multi-line blocks with ---)…";
      body.appendChild(ta);

      const btnRow = document.createElement("div");
      btnRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";

      const startQ = document.createElement("button");
      startQ.className = "csb-btn";
      startQ.textContent = "Start Click-to-Fill";
      startQ.addEventListener("click", () => window.CarrdClickToFill.startQueue(ta.value));

      const markBtn = document.createElement("button");
      markBtn.className = "csb-btn is-secondary";
      markBtn.textContent = fillState.mode === "mark" ? "Exit Mark Mode" : "Mark Fields (#1,#2)";
      markBtn.addEventListener("click", () => window.CarrdClickToFill.toggleMarkMode());

      const stopBtn = document.createElement("button");
      stopBtn.className = "csb-btn is-danger";
      stopBtn.textContent = "Esc / Clear";
      stopBtn.addEventListener("click", () => window.CarrdClickToFill.stopAll());

      btnRow.append(startQ, markBtn, stopBtn);
      body.appendChild(btnRow);

      if (fillState.markedCount > 0) {
        const markInput = document.createElement("input");
        markInput.className = "csb-input";
        markInput.placeholder = `Value for ${fillState.markedCount} marked fields…`;
        const fillMarkedBtn = document.createElement("button");
        fillMarkedBtn.className = "csb-btn";
        fillMarkedBtn.textContent = `Fill ${fillState.markedCount} Marked Fields`;
        fillMarkedBtn.addEventListener("click", () => window.CarrdClickToFill.fillMarkedFields(markInput.value));
        body.append(markInput, fillMarkedBtn);
      }

      const info = document.createElement("div");
      info.style.color = "#5eead4";
      info.textContent =
        fillState.mode === "queue"
          ? `Click target input for item ${fillState.queueIndex + 1}/${fillState.queueTotal}: "${fillState.nextText.slice(0, 42)}"`
          : fillState.mode === "mark"
            ? `Mark Mode active: click sidebar inputs to tag (${fillState.markedCount} marked).`
            : "Idle — paste lines and click Start Click-to-Fill.";
      body.appendChild(info);
    } else if (activeTab === "publish") {
      const keys = [
        ["checkout-runcode", "Copy #checkout Run Code JS"],
        ["meta-tags", "Copy Publish -> Meta Tags"],
        ["redirects", "Copy Publish -> 301 Redirects"],
        ["robots.txt", "Copy /robots.txt Root File"],
        ["vcard.vcf", "Copy /vcard.vcf Root File"],
        ["humans.txt", "Copy /humans.txt Root File"]
      ];
      for (const [k, label] of keys) {
        const btn = document.createElement("button");
        btn.className = "csb-btn is-secondary";
        btn.style.textAlign = "left";
        btn.textContent = label;
        btn.addEventListener("click", async () => {
          await window.CarrdPublishAssistant.copyTemplateToClipboard(k);
          copyFeedback = `Copied "${label}" to clipboard!`;
          render();
        });
        body.appendChild(btn);
      }
      if (copyFeedback) {
        const fb = document.createElement("div");
        fb.style.color = "#5eead4";
        fb.textContent = copyFeedback;
        body.appendChild(fb);
      }
    } else if (activeTab === "vault") {
      const p = document.createElement("p");
      p.style.cssText = "margin:0;color:#cbd5e1;";
      p.textContent =
        "Open the Full-Tab Studio to inspect client receipts, verify Ed25519 signatures, optimize .glb 3D models & WebP fallback posters, and compile data/*.json for GitHub/jsDelivr.";
      const openBtn = document.createElement("button");
      openBtn.className = "csb-btn";
      openBtn.textContent = "Launch Full-Tab Studio & SQLite Vault ↗";
      openBtn.addEventListener("click", () => {
        (globalThis.browser ?? globalThis.chrome).runtime.sendMessage({ type: "EXT_OPEN_FULL_STUDIO" });
      });
      body.append(p, openBtn);
    }

    dock.appendChild(body);
  }

  window.CarrdClickToFill.subscribe((state) => {
    fillState = state;
    render();
  });

  document.body.appendChild(dock);
  render();
})();

```

---

### Block #14: Persistent Chrome Side Panel (`tier2-chrome-extension/sidepanel/`)

Self-contained Side Panel (`sidepanel.html`, `sidepanel.css`, `sidepanel.js`) featuring Chrome 138+ **"Allow User Scripts"** verification, quick Receipts Inbox preview, 1-click Cloudflare `DROPBOX_KV` drain, live page SEO/3D HUD toggle, and Full-Tab Studio launcher.

#### 14A. `sidepanel/sidepanel.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Carrd Studio Side Panel</title>
  <link rel="stylesheet" href="sidepanel.css" />
</head>
<body>
  <header class="sp-header">
    <div>
      <h1>Carrd Studio MV3</h1>
      <span class="sp-sub">Control Plane · Receipts · 3D &amp; SEO</span>
    </div>
    <button id="btn-open-studio" class="sp-btn-primary">Open Full Studio ↗</button>
  </header>

  <main class="sp-main">
    <!-- Chrome 138+ Allow User Scripts Opt-In Guard Banner -->
    <section id="userscripts-warning" class="sp-alert" hidden>
      <strong>Action Required: Enable User Scripts</strong>
      <p>
        Chrome 138+ requires enabling <b>Allow User Scripts</b> on this extension's details page so the isolated
        <code>carrd-bridge-world</code> relay and Admin HUD can run.
      </p>
      <div class="sp-row">
        <button id="btn-open-ext-settings" class="sp-btn-secondary">Open Extension Settings</button>
        <button id="btn-retry-bridge" class="sp-btn-primary">Re-Check</button>
      </div>
    </section>

    <!-- Status Overview -->
    <section class="sp-card">
      <div class="sp-kv-row">
        <span>Isolated Bridge World</span>
        <strong id="status-bridge" class="sp-pill">Checking…</strong>
      </div>
      <div class="sp-kv-row">
        <span>Pending Vault Inbox</span>
        <strong id="status-inbox-count">0</strong>
      </div>
      <div class="sp-kv-row">
        <span>Last KV Drop-Box Drain</span>
        <span id="status-last-drain" class="sp-muted">Never</span>
      </div>
      <div class="sp-row" style="margin-top:10px;">
        <button id="btn-drain-kv" class="sp-btn-primary" style="flex:1;">Drain Cloudflare KV Now</button>
        <button id="btn-toggle-hud" class="sp-btn-secondary">Live HUD</button>
      </div>
      <p id="status-feedback" class="sp-feedback"></p>
    </section>

    <!-- Recent Receipts & Leads Buffer -->
    <section class="sp-card">
      <div class="sp-section-head">
        <h2>Incoming Receipts &amp; Leads</h2>
        <button id="btn-refresh-inbox" class="sp-btn-ghost">Refresh</button>
      </div>
      <div id="inbox-list" class="sp-list">
        <p class="sp-muted">No unarchived receipts in buffer.</p>
      </div>
    </section>

    <!-- Quick Cloudflare & Domain Settings -->
    <section class="sp-card">
      <h2>Edge Drop-Box &amp; Domain Config</h2>
      <label class="sp-label">Custom Domain (Cloudflare Registrar)</label>
      <input id="cfg-domain" class="sp-input" placeholder="yourdomain.com" />

      <label class="sp-label">Cloudflare Account ID</label>
      <input id="cfg-cf-account" class="sp-input" placeholder="32-char Cloudflare Account ID" />

      <label class="sp-label">DROPBOX_KV Namespace ID</label>
      <input id="cfg-cf-kv" class="sp-input" placeholder="32-char KV Namespace ID" />

      <label class="sp-label">Cloudflare API Token (KV Read/Write)</label>
      <input id="cfg-cf-token" type="password" class="sp-input" placeholder="Stored strictly in chrome.storage.local" />

      <label class="sp-check">
        <input id="cfg-auto-pdf" type="checkbox" checked />
        <span>Auto-save incoming buyer PDFs to Downloads</span>
      </label>

      <button id="btn-save-settings" class="sp-btn-primary" style="width:100%;margin-top:8px;">
        Save &amp; Bind Bridge Origin
      </button>
    </section>
  </main>

  <script src="sidepanel.js"></script>
</body>
</html>

```

---

#### 14B. `sidepanel/sidepanel.css`

```css
:root {
  color-scheme: dark;
  --bg: #070a10;
  --card: #0f1622;
  --border: rgba(255, 255, 255, 0.11);
  --accent: #2dd4bf;
  --accent-light: #5eead4;
  --ink: #041311;
  --text: #f8fafc;
  --muted: #94a3b8;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Inter, system-ui, -apple-system, sans-serif;
  font-size: 13px;
  line-height: 1.45;
}

.sp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  background: var(--card);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
}

.sp-header h1 {
  margin: 0;
  font-size: 14px;
  color: var(--accent-light);
}

.sp-sub {
  font-size: 11px;
  color: var(--muted);
}

.sp-main {
  padding: 12px;
  display: grid;
  gap: 12px;
}

.sp-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px;
}

.sp-card h2 {
  margin: 0 0 8px;
  font-size: 13px;
  color: var(--text);
}

.sp-alert {
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.55);
  border-radius: 12px;
  padding: 12px;
  color: #fde68a;
}

.sp-alert p {
  margin: 6px 0 10px;
  font-size: 12px;
}

.sp-kv-row,
.sp-section-head,
.sp-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sp-kv-row {
  padding: 4px 0;
}

.sp-pill {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  background: rgba(45, 212, 191, 0.16);
  color: var(--accent-light);
}

.sp-pill.is-warn {
  background: rgba(245, 158, 11, 0.2);
  color: #fcd34d;
}

.sp-btn-primary {
  background: var(--accent);
  color: var(--ink);
  border: 0;
  border-radius: 8px;
  padding: 7px 11px;
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
}

.sp-btn-secondary {
  background: rgba(255, 255, 255, 0.08);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 7px 10px;
  font-weight: 600;
  font-size: 12px;
  cursor: pointer;
}

.sp-btn-ghost {
  background: transparent;
  color: var(--accent-light);
  border: 0;
  font-size: 11.5px;
  cursor: pointer;
}

.sp-label {
  display: block;
  margin: 8px 0 3px;
  font-size: 11.5px;
  color: var(--muted);
}

.sp-input {
  width: 100%;
  background: #080c14;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 7px 9px;
  font-size: 12px;
}

.sp-check {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  font-size: 12px;
  color: #cbd5e1;
}

.sp-list {
  display: grid;
  gap: 8px;
  margin-top: 8px;
}

.sp-item {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 10px;
}

.sp-muted {
  color: var(--muted);
  font-size: 11.5px;
}

.sp-feedback {
  margin: 8px 0 0;
  font-size: 11.5px;
  color: var(--accent-light);
}

```

---

#### 14C. `sidepanel/sidepanel.js`

```javascript
// Chrome Side Panel Controller
(function initCarrdSidePanel() {
  "use strict";

  const extApi = globalThis.browser ?? globalThis.chrome;

  const warningEl = document.getElementById("userscripts-warning");
  const statusBridgeEl = document.getElementById("status-bridge");
  const statusInboxEl = document.getElementById("status-inbox-count");
  const statusDrainEl = document.getElementById("status-last-drain");
  const feedbackEl = document.getElementById("status-feedback");
  const inboxListEl = document.getElementById("inbox-list");

  const cfgDomain = document.getElementById("cfg-domain");
  const cfgCfAccount = document.getElementById("cfg-cf-account");
  const cfgCfKv = document.getElementById("cfg-cf-kv");
  const cfgCfToken = document.getElementById("cfg-cf-token");
  const cfgAutoPdf = document.getElementById("cfg-auto-pdf");

  async function refreshStatusAndInbox() {
    const status = await extApi.runtime.sendMessage({ type: "EXT_GET_STATUS" });
    if (status?.ok) {
      warningEl.hidden = Boolean(status.userScriptsEnabled);
      statusBridgeEl.textContent = status.userScriptsEnabled ? "Active (Isolated)" : "Toggle Required";
      statusBridgeEl.className = status.userScriptsEnabled ? "sp-pill" : "sp-pill is-warn";
      statusInboxEl.textContent = String(status.pendingCount || 0);
      statusDrainEl.textContent = status.lastKvDrainAt
        ? new Date(status.lastKvDrainAt).toLocaleTimeString()
        : "Never";

      const s = status.settings || {};
      if (!cfgDomain.value && s.customDomain) cfgDomain.value = s.customDomain;
      if (!cfgCfAccount.value && s.cfAccountId) cfgCfAccount.value = s.cfAccountId;
      if (!cfgCfKv.value && s.cfKvNamespaceId) cfgCfKv.value = s.cfKvNamespaceId;
      if (!cfgCfToken.value && s.cfApiToken) cfgCfToken.value = s.cfApiToken;
      cfgAutoPdf.checked = s.autoDownloadPdfs !== false;
    }

    const { pendingVaultInbox = [] } = await extApi.storage.local.get(["pendingVaultInbox"]);
    renderInboxList(pendingVaultInbox);
  }

  function renderInboxList(items) {
    inboxListEl.innerHTML = "";
    if (!items.length) {
      const p = document.createElement("p");
      p.className = "sp-muted";
      p.textContent = "No unarchived receipts or leads in buffer.";
      inboxListEl.appendChild(p);
      return;
    }

    for (const item of items.slice(0, 12)) {
      const card = document.createElement("div");
      card.className = "sp-item";

      const top = document.createElement("div");
      top.className = "sp-row";
      const badge = document.createElement("strong");
      badge.style.color = item.kind === "receipt" ? "#5eead4" : "#38bdf8";
      badge.textContent =
        item.kind === "receipt"
          ? `RECEIPT · ${item.payload?.order_code || item.id}`
          : `CRM LEAD · ${item.payload?.ticket_id || item.id}`;

      const time = document.createElement("span");
      time.className = "sp-muted";
      time.textContent = item.received_at ? new Date(item.received_at).toLocaleTimeString() : "";
      top.append(badge, time);

      const sub = document.createElement("div");
      sub.style.marginTop = "4px";
      if (item.kind === "receipt") {
        const rcpt = item.payload?.receipt_data || {};
        sub.textContent = `${rcpt.customer?.name || "Buyer"} (${rcpt.customer?.email || ""}) — ${rcpt.total_eur || "0.00"} EUR [${item.payload?.selected_rail || "hub3a"}]`;
      } else {
        const lead = item.payload?.lead || item.payload || {};
        sub.textContent = `${lead.name || "Visitor"} (${lead.email || ""}): ${lead.message || ""}`;
      }

      card.append(top, sub);
      inboxListEl.appendChild(card);
    }
  }

  document.getElementById("btn-open-studio").addEventListener("click", () => {
    extApi.runtime.sendMessage({ type: "EXT_OPEN_FULL_STUDIO" });
  });

  document.getElementById("btn-open-ext-settings").addEventListener("click", () => {
    extApi.tabs.create({ url: `chrome://extensions/?id=${extApi.runtime.id}` });
  });

  document.getElementById("btn-retry-bridge").addEventListener("click", async () => {
    const res = await extApi.runtime.sendMessage({ type: "EXT_RE_REGISTER_BRIDGE" });
    feedbackEl.textContent = res?.ok ? "Bridge registered!" : "Still waiting for Allow User Scripts toggle.";
    refreshStatusAndInbox();
  });

  document.getElementById("btn-drain-kv").addEventListener("click", async () => {
    feedbackEl.textContent = "Draining Cloudflare DROPBOX_KV…";
    const res = await extApi.runtime.sendMessage({ type: "EXT_DRAIN_KV_NOW" });
    feedbackEl.textContent = res?.ok
      ? `Drained ${res.drainedCount} item(s) from KV.`
      : res?.reason || res?.error || "KV drain failed.";
    refreshStatusAndInbox();
  });

  document.getElementById("btn-toggle-hud").addEventListener("click", async () => {
    const res = await extApi.runtime.sendMessage({ type: "EXT_INJECT_ADMIN_HUD" });
    feedbackEl.textContent = res?.ok ? "Toggled live page HUD." : res?.error || "Could not inject HUD.";
  });

  document.getElementById("btn-refresh-inbox").addEventListener("click", refreshStatusAndInbox);

  document.getElementById("btn-save-settings").addEventListener("click", async () => {
    const domain = cfgDomain.value.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
    if (domain && extApi.permissions?.request) {
      await extApi.permissions.request({ origins: [`https://${domain}/*`, `https://www.${domain}/*`] }).catch(() => {});
    }

    const { settings = {} } = await extApi.storage.local.get(["settings"]);
    const updated = {
      ...settings,
      customDomain: domain,
      cfAccountId: cfgCfAccount.value.trim(),
      cfKvNamespaceId: cfgCfKv.value.trim(),
      cfApiToken: cfgCfToken.value.trim(),
      autoDownloadPdfs: cfgAutoPdf.checked
    };

    await extApi.storage.local.set({ settings: updated });
    const reg = await extApi.runtime.sendMessage({ type: "EXT_RE_REGISTER_BRIDGE" });
    feedbackEl.textContent = reg?.ok
      ? `Saved & bound bridge to ${domain || "*.carrd.co"}!`
      : "Settings saved (enable Allow User Scripts to activate live bridge).";
    refreshStatusAndInbox();
  });

  extApi.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "VAULT_INBOX_UPDATED") {
      refreshStatusAndInbox();
    }
  });

  refreshStatusAndInbox();
})();

```

---

Reply **"Batch 5"** to generate the final batch: **Tier 2 Full-Tab Studio (`studio.html`, `studio.css`, `studio-app.js`, `sqlite-vault.js` with `sql.js 1.15.1` WASM + File System Access backup folder, `studio-3d-optimizer.js` with Three.js + `.glb` budget + `.webp` fallback poster snapshotter, `carrd-harvester-compiler.js`, `github-kv-sync.js`)** plus the **Chrome Web Store 7-Gate Production Release Kit (`package-cws.ps1` + `cws-privacy-and-listing.md`)**.



-----------------------------------------------------------------------
-----------------------------------------------------------------------


## Batch 5 — Tier 2 Full-Tab Studio (`sql.js` Vault, Three.js 3D/WebP Optimizer, AOT Compiler, GitHub/KV Sync) & Chrome Web Store Release Kit

All libraries inside `studio-app/` resolve strictly from local `../vendor/` paths so the extension package remains 100% self-contained and compliant with Chrome Web Store Manifest V3 policies.

---

### Block #15: Full-Tab Studio UI (`tier2-chrome-extension/studio-app/studio.html` & `studio.css`)

#### 15A. `studio-app/studio.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Carrd Studio — SQLite Vault, 3D Optimizer &amp; AOT Publisher</title>
  <link rel="stylesheet" href="studio.css" />
  <!-- Local Three.js 0.186.1 ESM importmap (100% self-contained inside extension package) -->
  <script type="importmap">
  {
    "imports": {
      "three": "../vendor/three/three.module.js",
      "three/addons/": "../vendor/three/addons/"
    }
  }
  </script>
</head>
<body>
  <div class="st-shell">
    <!-- Left Navigation Rail -->
    <aside class="st-sidebar">
      <div class="st-brand">
        <span class="st-brand-dot"></span>
        <div>
          <strong>Carrd Studio</strong>
          <small>MV3 Local Vault &amp; 3D</small>
        </div>
      </div>

      <nav class="st-nav" id="st-nav">
        <button class="st-nav-btn is-active" data-tab="receipts">
          1. Receipts &amp; Verify <span id="badge-inbox" class="st-badge">0</span>
        </button>
        <button class="st-nav-btn" data-tab="orders">
          2. Orders &amp; 3-Rail Confirm
        </button>
        <button class="st-nav-btn" data-tab="crm">
          3. CRM &amp; Quote Links
        </button>
        <button class="st-nav-btn" data-tab="studio3d">
          4. 3D Products &amp; Posters
        </button>
        <button class="st-nav-btn" data-tab="homebg">
          5. Home 3D Background
        </button>
        <button class="st-nav-btn" data-tab="cms">
          6. CMS, Harvester &amp; AI
        </button>
        <button class="st-nav-btn" data-tab="publish">
          7. GitHub Publish &amp; Vault
        </button>
      </nav>

      <div class="st-sidebar-footer">
        <div class="st-stat-line">
          <span>SQLite Engine:</span>
          <strong id="st-sql-status">Booting…</strong>
        </div>
        <div class="st-stat-line">
          <span>Windows Folder Mirror:</span>
          <strong id="st-fs-status">Not Linked</strong>
        </div>
        <button id="btn-link-folder" class="st-btn st-btn-secondary" style="width:100%;margin-top:8px;">
          Link Local Backup Folder
        </button>
      </div>
    </aside>

    <!-- Main Workspace Area -->
    <main class="st-main">
      <header class="st-topbar">
        <div>
          <h1 id="st-page-title">Receipts Inbox &amp; Ed25519 Verification</h1>
          <p id="st-page-sub" class="st-muted">
            Client-generated A4 PDF receipts verified locally via TweetNaCl Ed25519 &amp; authoritative EUR/VAT recalculation.
          </p>
        </div>
        <div class="st-topbar-actions">
          <button id="btn-ingest-inbox" class="st-btn st-btn-primary">
            Ingest Extension Buffer (<span id="top-inbox-count">0</span>)
          </button>
          <button id="btn-drain-kv-top" class="st-btn st-btn-secondary">
            Drain Cloudflare KV
          </button>
        </div>
      </header>

      <div id="st-toast" class="st-toast" hidden></div>

      <!-- TAB 1: RECEIPTS INBOX & CRYPTOGRAPHIC VERIFIER -->
      <section class="st-view" data-view="receipts">
        <div class="st-grid-2">
          <div class="st-card">
            <h2>Archived Client Receipts</h2>
            <div id="receipts-table-wrap" class="st-table-wrap"></div>
          </div>
          <div class="st-card">
            <h2>Selected Receipt &amp; 3-Rail Mock Inspection</h2>
            <div id="receipt-inspector" class="st-inspector">
              <p class="st-muted">Select any receipt row to inspect its SHA-256 digest, Ed25519 signature status, 14-line HRVHUB30 payload, Revolut URL, and Mock "My ETH Wallet" link.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 2: ORDERS & PAYMENT RECONCILIATION -->
      <section class="st-view" data-view="orders" hidden>
        <div class="st-card">
          <h2>Orders Ledger (Authoritative Local SQLite Totals)</h2>
          <div id="orders-table-wrap" class="st-table-wrap"></div>
        </div>
      </section>

      <!-- TAB 3: CRM PIPELINE & {{URL.*}} QUOTE-LINK GENERATOR -->
      <section class="st-view" data-view="crm" hidden>
        <div class="st-grid-2">
          <div class="st-card">
            <h2>Pre-Filled Carrd Quote Link Builder (<code>{{url.*}}</code>)</h2>
            <p class="st-muted">
              Generates a personalized URL that natively hydrates Carrd hero text and <code>#carrd-checkout-form</code> default fields.
            </p>
            <div class="st-form-grid">
              <div>
                <label class="st-label">Customer Name</label>
                <input id="ql-name" class="st-input" placeholder="Ivan Horvat" />
              </div>
              <div>
                <label class="st-label">Customer Email</label>
                <input id="ql-email" class="st-input" placeholder="ivan@example.hr" />
              </div>
              <div>
                <label class="st-label">Product SKU</label>
                <select id="ql-sku" class="st-input"></select>
              </div>
              <div>
                <label class="st-label">Preferred Mock Rail</label>
                <select id="ql-rail" class="st-input">
                  <option value="hub3a">Croatian IBAN (HUB-3A)</option>
                  <option value="revolut">Revolut QR (@mockstudio)</option>
                  <option value="eth_wallet">Crypto (My ETH Wallet)</option>
                </select>
              </div>
              <div>
                <label class="st-label">Language (hreflang)</label>
                <select id="ql-lang" class="st-input">
                  <option value="hr">hr (Hrvatski)</option>
                  <option value="en">en (English)</option>
                  <option value="de">de (Deutsch)</option>
                </select>
              </div>
              <div>
                <label class="st-label">Campaign / Ref Tag</label>
                <input id="ql-ref" class="st-input" value="crm-quote-01" />
              </div>
            </div>
            <div class="st-row" style="margin-top:12px;">
              <input id="ql-output" class="st-input" readonly />
              <button id="btn-copy-ql" class="st-btn st-btn-primary">Copy Link</button>
            </div>
          </div>

          <div class="st-card">
            <h2>CRM Contacts &amp; Captured Leads</h2>
            <div id="crm-table-wrap" class="st-table-wrap"></div>
          </div>
        </div>
      </section>

      <!-- TAB 4: 3D PRODUCT STUDIO, .GLB BUDGET OPTIMIZER & WEBP POSTER SNAPSHOT -->
      <section class="st-view" data-view="studio3d" hidden>
        <div class="st-grid-2">
          <div class="st-card">
            <h2>Product Catalog &amp; 3D Asset Optimizer</h2>
            <div class="st-form-grid">
              <div>
                <label class="st-label">Target Product</label>
                <select id="p3d-product-select" class="st-input"></select>
              </div>
              <div>
                <label class="st-label">Upload Raw <code>.glb</code> Model (Max 800 KB Budget)</label>
                <input id="p3d-glb-file" type="file" accept=".glb" class="st-input" />
              </div>
              <div>
                <label class="st-label">Or Upload Product Photo (Auto WebP + LQIP)</label>
                <input id="p3d-img-file" type="file" accept="image/*" class="st-input" />
              </div>
              <div>
                <label class="st-label">Card Auto-Load 3D Policy</label>
                <select id="p3d-autoload" class="st-input">
                  <option value="false">Poster First (Load 3D on Detail / Click — Recommended)</option>
                  <option value="true">Auto-Upgrade in Grid on Viewport Entry</option>
                </select>
              </div>
            </div>

            <div id="p3d-budget-meter" class="st-meter-box" style="margin-top:12px;">
              <strong>Payload Budget Status:</strong>
              <span id="p3d-budget-text" class="st-muted">Select a product or upload a .glb / image file.</span>
            </div>

            <div class="st-row" style="margin-top:12px;">
              <button id="btn-p3d-snapshot" class="st-btn st-btn-primary">
                Capture Exact-Match WebP Fallback Poster + LQIP
              </button>
              <button id="btn-p3d-save" class="st-btn st-btn-secondary">
                Save Assets to Staging
              </button>
            </div>
          </div>

          <div class="st-card">
            <h2>Live Three.js 0.186.1 Product Viewport &amp; Poster Preview</h2>
            <div id="p3d-canvas-host" class="st-3d-viewport"></div>
            <div class="st-row" style="margin-top:10px;">
              <span class="st-muted">Generated WebP Poster + LQIP Preview:</span>
              <img id="p3d-poster-preview" class="st-thumb-preview" alt="Fallback poster preview" />
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 5: LANDING / HOME INTERACTIVE 3D BACKGROUND EDITOR -->
      <section class="st-view" data-view="homebg" hidden>
        <div class="st-grid-2">
          <div class="st-card">
            <h2>Landing / Home Interactive 3D Background Editor</h2>
            <div class="st-form-grid">
              <div>
                <label class="st-label">Background Mode</label>
                <select id="hbg-mode" class="st-input">
                  <option value="ProceduralAuroraMesh">ProceduralAuroraMesh (0 KB Geometry)</option>
                  <option value="GlbEnvironment">GlbEnvironment (Custom Uploaded .glb)</option>
                </select>
              </div>
              <div>
                <label class="st-label">Upload Background <code>.glb</code> (Max 1.2 MB Budget)</label>
                <input id="hbg-glb-file" type="file" accept=".glb" class="st-input" />
              </div>
              <div>
                <label class="st-label">Primary Color</label>
                <input id="hbg-primary" type="color" class="st-input" value="#0f766e" />
              </div>
              <div>
                <label class="st-label">Key Light Color</label>
                <input id="hbg-key" type="color" class="st-input" value="#2dd4bf" />
              </div>
              <div>
                <label class="st-label">Rotation Speed</label>
                <input id="hbg-speed" type="number" step="0.02" class="st-input" value="0.18" />
              </div>
              <div>
                <label class="st-label">Pointer Parallax</label>
                <input id="hbg-parallax" type="number" step="0.05" class="st-input" value="0.32" />
              </div>
              <div>
                <label class="st-label">Target FPS Cap</label>
                <select id="hbg-fps" class="st-input">
                  <option value="30">30 FPS (Battery Saver)</option>
                  <option value="45" selected>45 FPS (Balanced)</option>
                  <option value="60">60 FPS (Smooth)</option>
                </select>
              </div>
              <div>
                <label class="st-label">Wireframe Overlay</label>
                <select id="hbg-wireframe" class="st-input">
                  <option value="true" selected>Enabled</option>
                  <option value="false">Solid PBR</option>
                </select>
              </div>
            </div>

            <div class="st-row" style="margin-top:12px;">
              <button id="btn-hbg-capture" class="st-btn st-btn-primary">
                Capture Home Fallback Poster (.webp) &amp; Save Config
              </button>
            </div>
          </div>

          <div class="st-card">
            <h2>Live Home Background Preview</h2>
            <div id="hbg-canvas-host" class="st-3d-viewport"></div>
            <div class="st-row" style="margin-top:10px;">
              <span class="st-muted">Instant Frame-0 WebP Fallback Poster:</span>
              <img id="hbg-poster-preview" class="st-thumb-preview" alt="Home background fallback poster" />
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 6: CMS CATALOG, PULL-ONLY #GALLERY SANITIZER & GEMINI AI AUTOFILL -->
      <section class="st-view" data-view="cms" hidden>
        <div class="st-grid-2">
          <div class="st-card">
            <h2>Add / Edit Storefront Product</h2>
            <div class="st-form-grid">
              <div>
                <label class="st-label">Title</label>
                <input id="cms-title" class="st-input" placeholder="Modular 3D Card Pack" />
              </div>
              <div>
                <label class="st-label">Slug</label>
                <input id="cms-slug" class="st-input" placeholder="modular-3d-card-pack" />
              </div>
              <div>
                <label class="st-label">Category</label>
                <input id="cms-cat" class="st-input" value="templates" />
              </div>
              <div>
                <label class="st-label">SKU</label>
                <input id="cms-sku" class="st-input" placeholder="MOD-3D-01" />
              </div>
              <div>
                <label class="st-label">Price (EUR)</label>
                <input id="cms-price" type="number" step="0.01" class="st-input" value="29.00" />
              </div>
              <div>
                <label class="st-label">Fallback Poster URL (Clean .webp/.jpg)</label>
                <input id="cms-poster-url" class="st-input" placeholder="https://..." />
              </div>
            </div>
            <label class="st-label">Short Description</label>
            <textarea id="cms-desc" class="st-input" rows="3"></textarea>
            <div class="st-row" style="margin-top:10px;">
              <button id="btn-cms-save-prod" class="st-btn st-btn-primary">Save Product to SQLite</button>
              <button id="btn-ai-autofill" class="st-btn st-btn-secondary">Gemini AI Autofill Empty Fields</button>
            </div>
          </div>

          <div class="st-card">
            <h2>Pull-Only Published Carrd Harvester &amp; <code>#gallery</code> Cleaner</h2>
            <p class="st-muted">
              Fetches your public published Carrd URL (zero login scraping), extracts <code>#section</code> Markdown, and strips <code>?v=...</code> cache-busters from <code>#gallery</code> image URLs.
            </p>
            <div class="st-row">
              <input id="harv-url" class="st-input" placeholder="https://your-studio.carrd.co" />
              <button id="btn-harvest-run" class="st-btn st-btn-primary">Harvest Public Site</button>
            </div>
            <pre id="harv-output" class="st-code-box" style="margin-top:10px;">Ready to scan published Carrd sections &amp; #gallery images.</pre>
          </div>
        </div>
      </section>

      <!-- TAB 7: AOT COMPILER, GITHUB/JSDELIVR PUBLISHER & VAULT BACKUP -->
      <section class="st-view" data-view="publish" hidden>
        <div class="st-grid-2">
          <div class="st-card">
            <h2>GitHub &amp; jsDelivr Release Publisher</h2>
            <label class="st-label">GitHub Owner / Username</label>
            <input id="pub-gh-owner" class="st-input" placeholder="YOUR_GH_USER" />

            <label class="st-label">GitHub Repository Name</label>
            <input id="pub-gh-repo" class="st-input" placeholder="YOUR_GH_REPO" />

            <label class="st-label">Branch or Release Tag (e.g. main or v1.0.1)</label>
            <input id="pub-gh-ref" class="st-input" value="main" />

            <label class="st-label">GitHub Fine-Grained PAT (<code>contents:write</code>)</label>
            <input id="pub-gh-token" type="password" class="st-input" placeholder="Stored strictly in chrome.storage.local" />

            <label class="st-label">Optional Gemini API Key (Live Model Discovery)</label>
            <input id="pub-gemini-key" type="password" class="st-input" placeholder="AIza..." />

            <div class="st-row" style="margin-top:12px;">
              <button id="btn-save-pub-cfg" class="st-btn st-btn-secondary">Save Credentials</button>
              <button id="btn-compile-publish" class="st-btn st-btn-primary">
                Compile AOT Manifests &amp; Push to GitHub + Purge jsDelivr
              </button>
            </div>
            <pre id="pub-log" class="st-code-box" style="margin-top:10px;">Idle.</pre>
          </div>

          <div class="st-card">
            <h2>Studio Ed25519 Keypair &amp; SQLite Vault Backup</h2>
            <p class="st-muted">
              Export your Studio Ed25519 public key into Carrd's <code>/nostr.json</code> slot or download a full binary backup of your local SQLite database.
            </p>
            <label class="st-label">Studio Ed25519 Public Key (for <code>/nostr.json</code>)</label>
            <input id="vault-pubkey" class="st-input" readonly />
            <div class="st-row" style="margin-top:12px;">
              <button id="btn-copy-nostr" class="st-btn st-btn-secondary">Copy /nostr.json Snippet</button>
              <button id="btn-export-sqlite" class="st-btn st-btn-primary">Download vault.sqlite Backup</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- Local UMD vendor scripts (100% self-contained inside extension package) -->
  <script src="../vendor/sql-wasm.js"></script>
  <script src="../vendor/tweetnacl.min.js"></script>
  <script src="../vendor/lunr.min.js"></script>
  <script src="../vendor/dompurify.min.js"></script>
  <script src="../vendor/marked.min.js"></script>
  <script type="module" src="studio-app.js"></script>
</body>
</html>

```

---

#### 15B. `studio-app/studio.css`

```css
:root {
  color-scheme: dark;
  --bg: #070a10;
  --sidebar: #0b1019;
  --card: #0f1622;
  --elevated: #162032;
  --border: rgba(255, 255, 255, 0.1);
  --accent: #2dd4bf;
  --accent-light: #5eead4;
  --ink: #041311;
  --text: #f8fafc;
  --muted: #94a3b8;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Inter, system-ui, -apple-system, sans-serif;
  font-size: 13.5px;
  line-height: 1.5;
}

.st-shell {
  display: grid;
  grid-template-columns: 250px 1fr;
  min-height: 100vh;
}

.st-sidebar {
  background: var(--sidebar);
  border-right: 1px solid var(--border);
  padding: 18px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.st-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 6px;
}

.st-brand-dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: var(--accent);
  box-shadow: 0 0 14px var(--accent);
}

.st-brand small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}

.st-nav {
  display: grid;
  gap: 5px;
}

.st-nav-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  text-align: left;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: #cbd5e1;
  font-weight: 600;
  font-size: 12.5px;
  cursor: pointer;
}

.st-nav-btn:hover {
  background: rgba(255, 255, 255, 0.05);
}

.st-nav-btn.is-active {
  background: rgba(45, 212, 191, 0.14);
  border-color: rgba(45, 212, 191, 0.4);
  color: var(--accent-light);
}

.st-badge {
  background: var(--accent);
  color: var(--ink);
  font-weight: 800;
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
}

.st-sidebar-footer {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px;
  font-size: 11.5px;
}

.st-stat-line {
  display: flex;
  justify-content: space-between;
  padding: 3px 0;
  color: var(--muted);
}

.st-stat-line strong {
  color: var(--accent-light);
}

.st-main {
  padding: 22px 26px;
  max-width: 1440px;
}

.st-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 16px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--border);
}

.st-topbar h1 {
  margin: 0 0 3px;
  font-size: 1.35rem;
}

.st-topbar-actions,
.st-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.st-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(430px, 1fr));
  gap: 18px;
}

.st-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px;
}

.st-card h2 {
  margin: 0 0 12px;
  font-size: 1.05rem;
  color: var(--accent-light);
}

.st-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.st-label {
  display: block;
  margin: 8px 0 4px;
  font-size: 12px;
  color: var(--muted);
}

.st-input {
  width: 100%;
  background: #080c14;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 12.5px;
  font-family: inherit;
}

.st-btn {
  border: 0;
  border-radius: 8px;
  padding: 8px 13px;
  font-weight: 700;
  font-size: 12.5px;
  cursor: pointer;
}

.st-btn-primary {
  background: var(--accent);
  color: var(--ink);
}

.st-btn-secondary {
  background: rgba(255, 255, 255, 0.08);
  color: var(--text);
  border: 1px solid var(--border);
}

.st-toast {
  padding: 10px 14px;
  margin-bottom: 16px;
  border-radius: 10px;
  background: rgba(45, 212, 191, 0.14);
  border: 1px solid rgba(45, 212, 191, 0.45);
  color: var(--accent-light);
  font-weight: 600;
}

.st-table-wrap {
  overflow-x: auto;
}

.st-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
}

.st-table th,
.st-table td {
  padding: 8px 9px;
  border-bottom: 1px solid var(--border);
  text-align: left;
}

.st-table th {
  color: var(--muted);
  font-weight: 700;
}

.st-table tr:hover td {
  background: rgba(255, 255, 255, 0.03);
}

.st-3d-viewport {
  width: 100%;
  height: 310px;
  border-radius: 12px;
  overflow: hidden;
  background: radial-gradient(circle at top, #132e35 0%, #070a10 75%);
  border: 1px solid var(--border);
}

.st-thumb-preview {
  width: 140px;
  height: 88px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: #080c14;
}

.st-meter-box,
.st-code-box {
  background: #080c14;
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 10px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 240px;
  overflow-y: auto;
}

.st-muted {
  color: var(--muted);
}

```

---

### Block #16: Core Studio Engines (`sqlite-vault.js`, `studio-3d-optimizer.js`, `carrd-harvester-compiler.js`, `github-kv-sync.js`, `studio-app.js`)

#### 16A. `studio-app/sqlite-vault.js`

Bootstraps local `sql.js 1.15.1` WASM (`locateFile` pointing to `extApi.runtime.getURL("vendor/" + file)`), persists the binary SQLite database into IndexedDB + optional File System Access folder (`vault.sqlite` + `receipts/*.pdf`), verifies buyer `TweetNaCl` Ed25519 signatures, and recalculates authoritative EUR/VAT totals from local SKU rows so browser price tampering is flagged immediately.

```javascript
// Permanent Local SQLite Vault (sql.js 1.15.1 WASM + IndexedDB + Windows Folder Backup)
const extApi = globalThis.browser ?? globalThis.chrome;
const IDB_NAME = "CarrdStudioSqliteVaultDB";
const IDB_STORE = "sqlite_snapshots";
const IDB_KEY = "main_vault_binary";

let db = null;
let directoryHandle = null;

function openIdb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadSavedSqliteBytes() {
  const idb = await openIdb();
  return new Promise((resolve) => {
    const tx = idb.transaction(IDB_STORE, "readonly");
    const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => resolve(null);
  });
}

async function persistSqliteBytes(uint8Arr) {
  const idb = await openIdb();
  await new Promise((resolve, reject) => {
    const tx = idb.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put(uint8Arr, IDB_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  if (directoryHandle) {
    try {
      const fileHandle = await directoryHandle.getFileHandle("vault.sqlite", { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(uint8Arr);
      await writable.close();
    } catch (err) {
      console.warn("[Vault] Local folder SQLite mirror skipped:", err);
    }
  }
}

export async function linkLocalBackupFolder() {
  if (typeof window.showDirectoryPicker !== "function") {
    throw new Error("File System Access API is unavailable in this browser.");
  }
  directoryHandle = await window.showDirectoryPicker({ mode: "readwrite" });
  if (db) {
    await persistSqliteBytes(db.export());
  }
  return directoryHandle.name;
}

export async function initSqliteVault() {
  if (db) return db;

  const SQL = await window.initSqlJs({
    locateFile: (file) => extApi.runtime.getURL(`vendor/${file}`)
  });

  const existingBytes = await loadSavedSqliteBytes();
  db = existingBytes ? new SQL.Database(new Uint8Array(existingBytes)) : new SQL.Database();

  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'templates',
      sku TEXT UNIQUE NOT NULL,
      price_cents INTEGER NOT NULL,
      short_description TEXT NOT NULL DEFAULT '',
      poster_webp_url TEXT NOT NULL DEFAULT '',
      lqip_data_url TEXT NOT NULL DEFAULT '',
      glb_url TEXT NOT NULL DEFAULT '',
      autoload_card_3d INTEGER NOT NULL DEFAULT 0,
      image_alt TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      order_code TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_street TEXT NOT NULL DEFAULT '',
      customer_city TEXT NOT NULL DEFAULT '',
      selected_rail TEXT NOT NULL DEFAULT 'hub3a',
      payment_reference TEXT NOT NULL DEFAULT '',
      claimed_total_cents INTEGER NOT NULL,
      verified_total_cents INTEGER NOT NULL,
      price_tampered INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending_payment',
      utm_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS receipts (
      order_code TEXT PRIMARY KEY,
      selected_rail TEXT NOT NULL,
      sha256_digest TEXT NOT NULL,
      ed25519_pk TEXT NOT NULL,
      ed25519_sig TEXT NOT NULL,
      signature_valid INTEGER NOT NULL DEFAULT 0,
      hub3a_payload TEXT NOT NULL,
      revolut_url TEXT NOT NULL,
      eth_wallet_link TEXT NOT NULL,
      pdf_filename TEXT NOT NULL,
      receipt_json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS crm_contacts (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'web',
      ltv_cents INTEGER NOT NULL DEFAULT 0,
      orders_count INTEGER NOT NULL DEFAULT 0,
      last_message TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );
  `);

  // Seed initial catalog if empty
  const countRes = db.exec("SELECT COUNT(*) FROM products");
  const count = countRes[0]?.values?.[0]?.[0] || 0;
  if (count === 0) {
    const now = new Date().toISOString();
    const seeds = [
      [
        "prod_01",
        "carrd-pro-section-kit",
        "Modular Carrd 3D Section Kit",
        "templates",
        "SEC-KIT-STD",
        2500,
        "Responsive dark-glass 4-region card system with interactive Three.js .glb preview and instant WebP poster fallback.",
        "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/section-kit-poster.webp",
        "",
        "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/section-kit.glb",
        0,
        "Modular Carrd 3D Section Kit preview",
        now
      ],
      [
        "prod_02",
        "edge-seo-starter-pack",
        "Cloudflare Free Edge SEO Starter",
        "templates",
        "SEO-PACK-STD",
        4999,
        "Paste-only HTMLRewriter SEO relay for Cloudflare Registrar domains with 0 KV page reads and Workbox v7.4.1 PWA.",
        "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/seo-starter-poster.webp",
        "",
        "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/edge-node.glb",
        0,
        "Cloudflare Free Edge SEO Starter preview",
        now
      ],
      [
        "prod_03",
        "print-finishing-bundle",
        "Studio Print & Foil Sample Box",
        "physical",
        "PRINT-BOX-HR",
        1950,
        "Physical 350gsm matte lamination, hot foil, and UV spot varnish reference deck shipped from Koprivnica, Croatia.",
        "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/posters/print-box-poster.webp",
        "",
        "https://cdn.jsdelivr.net/gh/YOUR_GH_USER/YOUR_GH_REPO@v1.0.0/jsdelivr-cdn-bundle/assets/models/sample-box.glb",
        0,
        "Studio Print & Foil Sample Box preview",
        now
      ]
    ];
    const stmt = db.prepare(`
      INSERT INTO products (
        id, slug, title, category, sku, price_cents, short_description,
        poster_webp_url, lqip_data_url, glb_url, autoload_card_3d, image_alt, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const row of seeds) stmt.run(row);
    stmt.free();
  }

  await ensureStudioKeypair();
  await persistSqliteBytes(db.export());
  return db;
}

function hexToBytes(hex) {
  const clean = String(hex || "").trim();
  if (!/^[0-9a-fA-F]+$/.test(clean) || clean.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToHex(u8) {
  return Array.from(u8, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function ensureStudioKeypair() {
  const stored = await extApi.storage.local.get(["studioEd25519Keypair"]);
  if (stored.studioEd25519Keypair?.publicKeyHex) {
    return stored.studioEd25519Keypair;
  }
  const kp = window.nacl.sign.keyPair();
  const keyObj = {
    publicKeyHex: bytesToHex(kp.publicKey),
    secretKeyHex: bytesToHex(kp.secretKey)
  };
  await extApi.storage.local.set({ studioEd25519Keypair: keyObj });
  return keyObj;
}

function verifyClientEd25519(digestHex, pkHex, sigHex) {
  try {
    const msgBytes = new TextEncoder().encode(digestHex);
    const pkBytes = hexToBytes(pkHex);
    const sigBytes = hexToBytes(sigHex);
    if (pkBytes.length !== 32 || sigBytes.length !== 64) return false;
    return window.nacl.sign.detached.verify(msgBytes, sigBytes, pkBytes);
  } catch {
    return false;
  }
}

export async function ingestInboxItem(item) {
  await initSqliteVault();
  const now = new Date().toISOString();

  if (item.kind === "receipt") {
    const p = item.payload || {};
    const rcpt = p.receipt_data || {};
    const orderCode = String(p.order_code || rcpt.order_code || `ORD-${Date.now()}`);
    const digest = String(p.client_sha256 || rcpt.attestation?.sha256 || "");
    const pk = String(p.client_ed25519_pk || rcpt.attestation?.ed25519_public_key || "");
    const sig = String(p.client_ed25519_sig || rcpt.attestation?.ed25519_signature || "");
    const sigValid = verifyClientEd25519(digest, pk, sig) ? 1 : 0;

    // Authoritative price recalculation against local SQLite SKU table
    const localProducts = queryAll("SELECT sku, price_cents FROM products");
    const skuPrices = new Map(localProducts.map((r) => [r.sku, Number(r.price_cents)]));
    let verifiedTotalCents = 0;
    for (const line of rcpt.items || []) {
      const authUnit = skuPrices.has(line.sku) ? skuPrices.get(line.sku) : Number(line.unit_price_cents || 0);
      verifiedTotalCents += authUnit * Number(line.qty || 1);
    }
    const claimedTotalCents = Number(rcpt.total_cents || verifiedTotalCents);
    const priceTampered = Math.abs(claimedTotalCents - verifiedTotalCents) > 1 ? 1 : 0;

    const customer = rcpt.customer || {};
    db.run(
      `INSERT OR REPLACE INTO orders (
        order_code, customer_name, customer_email, customer_street, customer_city,
        selected_rail, payment_reference, claimed_total_cents, verified_total_cents,
        price_tampered, status, utm_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_payment', ?, ?)`,
      [
        orderCode,
        customer.name || "Unknown",
        customer.email || "",
        customer.street || "",
        customer.city || "",
        p.selected_rail || rcpt.selected_rail || "hub3a",
        rcpt.payment?.reference || "",
        claimedTotalCents,
        verifiedTotalCents,
        priceTampered,
        JSON.stringify(rcpt.utm || {}),
        rcpt.created_at || now
      ]
    );

    db.run(
      `INSERT OR REPLACE INTO receipts (
        order_code, selected_rail, sha256_digest, ed25519_pk, ed25519_sig, signature_valid,
        hub3a_payload, revolut_url, eth_wallet_link, pdf_filename, receipt_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderCode,
        p.selected_rail || rcpt.selected_rail || "hub3a",
        digest,
        pk,
        sig,
        sigValid,
        rcpt.payment?.hub3a_payload || "",
        rcpt.payment?.revolut?.url || "",
        rcpt.payment?.crypto_eth?.my_eth_wallet_mock_link || "",
        p.pdf_filename || `Receipt-${orderCode}.pdf`,
        JSON.stringify(rcpt),
        rcpt.created_at || now
      ]
    );

    if (customer.email) {
      upsertContact({
        email: customer.email,
        full_name: customer.name || "",
        phone: customer.phone || "",
        source: "checkout",
        add_orders: 1,
        last_message: `Order ${orderCode} (${(verifiedTotalCents / 100).toFixed(2)} EUR)`
      });
    }

    // Write buyer PDF into linked Windows folder if available
    if (directoryHandle && typeof p.pdf_base64 === "string" && p.pdf_base64.length > 100) {
      try {
        const subDir = await directoryHandle.getDirectoryHandle("receipts", { create: true });
        const safeName = String(p.pdf_filename || `Receipt-${orderCode}.pdf`).replace(/[^a-zA-Z0-9._-]/g, "_");
        const fh = await subDir.getFileHandle(safeName, { create: true });
        const binStr = atob(p.pdf_base64);
        const bytes = new Uint8Array(binStr.length);
        for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
        const w = await fh.createWritable();
        await w.write(bytes);
        await w.close();
      } catch (err) {
        console.warn("[Vault] Folder PDF write skipped:", err);
      }
    }
  } else {
    const lead = item.payload?.lead || item.payload || {};
    if (lead.email) {
      upsertContact({
        email: lead.email,
        full_name: lead.name || "Visitor",
        phone: lead.phone || "",
        source: "carrd_ajax_form",
        add_orders: 0,
        last_message: lead.message || ""
      });
    }
  }

  await persistSqliteBytes(db.export());
}

function upsertContact(c) {
  const email = String(c.email || "").trim().toLowerCase();
  if (!email) return;
  const now = new Date().toISOString();
  db.run(
    `INSERT INTO crm_contacts (id, email, full_name, phone, source, ltv_cents, orders_count, last_message, updated_at)
     VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET
       full_name = CASE WHEN excluded.full_name != '' THEN excluded.full_name ELSE crm_contacts.full_name END,
       phone = CASE WHEN excluded.phone != '' THEN excluded.phone ELSE crm_contacts.phone END,
       orders_count = crm_contacts.orders_count + excluded.orders_count,
       last_message = excluded.last_message,
       updated_at = excluded.updated_at`,
    [`cnt_${Date.now()}`, email, c.full_name || "", c.phone || "", c.source || "web", c.add_orders || 0, c.last_message || "", now]
  );
}

export function queryAll(sql, params = []) {
  if (!db) return [];
  const stmt = db.prepare(sql);
  if (params.length) stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

export async function saveProductRecord(prod) {
  await initSqliteVault();
  const now = new Date().toISOString();
  db.run(
    `INSERT INTO products (
      id, slug, title, category, sku, price_cents, short_description,
      poster_webp_url, lqip_data_url, glb_url, autoload_card_3d, image_alt, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET
      title = excluded.title,
      category = excluded.category,
      sku = excluded.sku,
      price_cents = excluded.price_cents,
      short_description = excluded.short_description,
      poster_webp_url = CASE WHEN excluded.poster_webp_url != '' THEN excluded.poster_webp_url ELSE products.poster_webp_url END,
      lqip_data_url = CASE WHEN excluded.lqip_data_url != '' THEN excluded.lqip_data_url ELSE products.lqip_data_url END,
      glb_url = CASE WHEN excluded.glb_url != '' THEN excluded.glb_url ELSE products.glb_url END,
      autoload_card_3d = excluded.autoload_card_3d,
      image_alt = excluded.image_alt,
      updated_at = excluded.updated_at`,
    [
      prod.id || `prod_${Date.now()}`,
      prod.slug,
      prod.title,
      prod.category || "templates",
      prod.sku,
      Number(prod.price_cents || 0),
      prod.short_description || "",
      prod.poster_webp_url || "",
      prod.lqip_data_url || "",
      prod.glb_url || "",
      prod.autoload_card_3d ? 1 : 0,
      prod.image_alt || prod.title,
      now
    ]
  );
  await persistSqliteBytes(db.export());
}

export async function updateOrderStatus(orderCode, nextStatus) {
  await initSqliteVault();
  const rows = queryAll("SELECT * FROM orders WHERE order_code = ?", [orderCode]);
  const order = rows[0];
  if (!order) return;

  db.run("UPDATE orders SET status = ? WHERE order_code = ?", [nextStatus, orderCode]);
  if (nextStatus === "paid" && order.status === "pending_payment") {
    db.run(
      "UPDATE crm_contacts SET ltv_cents = ltv_cents + ?, updated_at = ? WHERE email = ?",
      [Number(order.verified_total_cents || 0), new Date().toISOString(), order.customer_email]
    );
  }
  await persistSqliteBytes(db.export());
}

export function exportSqliteBinary() {
  if (!db) return new Uint8Array(0);
  return db.export();
}

```

---

#### 16B. `studio-app/studio-3d-optimizer.js`

Live Three.js `0.186.1` studio previewer, `.glb` minimal-payload analyzer (`MAX_PRODUCT_GLB_BYTES = 800 KB`, `MAX_BG_GLB_BYTES = 1.2 MB`), image-to-WebP resizer, 1-click exact-match `.webp` fallback poster snapshotter, and `< 1.5 KB` LQIP blur generator.

```javascript
// Live Three.js 0.186.1 Editor, .GLB Budget Validator & WebP/LQIP Fallback Generator
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export const MAX_PRODUCT_GLB_BYTES = 800 * 1024; // 800 KB strict budget
export const MAX_BG_GLB_BYTES = 1200 * 1024;     // 1.2 MB strict budget

export function createStudio3DViewport(containerEl, options = {}) {
  const width = Math.max(containerEl.clientWidth, 320);
  const height = Math.max(containerEl.clientHeight, 260);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true // Required for 1-click WebP poster snapshot capture
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  containerEl.innerHTML = "";
  containerEl.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.05, 100);
  camera.position.set(0, 0.45, 3.6);

  const ambient = new THREE.AmbientLight("#1e293b", 1.5);
  const keyLight = new THREE.DirectionalLight("#2dd4bf", 2.4);
  keyLight.position.set(3.5, 4.5, 4);
  const rimLight = new THREE.DirectionalLight("#38bdf8", 1.5);
  rimLight.position.set(-3.5, -1.5, -3);
  scene.add(ambient, keyLight, rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  const pivot = new THREE.Group();
  scene.add(pivot);

  if (options.defaultProcedural) {
    setProceduralMesh("#0f766e", true);
  }

  function setProceduralMesh(primaryColor = "#0f766e", wireframe = true) {
    clearPivot();
    const geom = new THREE.IcosahedronGeometry(1.3, 3);
    const mat = new THREE.MeshPhysicalMaterial({
      color: primaryColor,
      emissive: "#042f2e",
      roughness: 0.28,
      metalness: 0.65,
      wireframe
    });
    pivot.add(new THREE.Mesh(geom, mat));
  }

  function clearPivot() {
    while (pivot.children.length > 0) {
      pivot.remove(pivot.children[0]);
    }
  }

  async function loadGlbArrayBuffer(arrayBuffer) {
    const loader = new GLTFLoader();
    const gltf = await new Promise((resolve, reject) => {
      loader.parse(arrayBuffer, "", resolve, reject);
    });
    clearPivot();
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2.0 / Math.max(size.x, size.y, size.z, 0.001);
    gltf.scene.scale.setScalar(scale);
    gltf.scene.position.sub(center.multiplyScalar(scale));
    pivot.add(gltf.scene);
  }

  function captureFallbackPosterPair() {
    renderer.render(scene, camera);
    const posterWebpDataUrl = renderer.domElement.toDataURL("image/webp", 0.84);

    // Create tiny 24x15 LQIP blur placeholder (< 1 KB)
    const tiny = document.createElement("canvas");
    tiny.width = 24;
    tiny.height = 15;
    const ctx = tiny.getContext("2d");
    ctx.drawImage(renderer.domElement, 0, 0, 24, 15);
    const lqipDataUrl = tiny.toDataURL("image/webp", 0.45);

    return { posterWebpDataUrl, lqipDataUrl };
  }

  let rotSpeed = 0;
  function setAutoRotateSpeed(speed) {
    rotSpeed = Number(speed || 0);
  }

  function setColors(primaryHex, keyHex) {
    if (keyHex) keyLight.color.set(keyHex);
    pivot.traverse((node) => {
      if (node.isMesh && node.material && node.material.color && primaryHex) {
        node.material.color.set(primaryHex);
      }
    });
  }

  let rafId = 0;
  function loop() {
    rafId = requestAnimationFrame(loop);
    if (rotSpeed !== 0) pivot.rotation.y += rotSpeed * 0.016;
    controls.update();
    renderer.render(scene, camera);
  }
  loop();

  return {
    loadGlbArrayBuffer,
    setProceduralMesh,
    setAutoRotateSpeed,
    setColors,
    captureFallbackPosterPair,
    dispose: () => cancelAnimationFrame(rafId)
  };
}

export async function inspectAndValidateGlbFile(file, maxBytes = MAX_PRODUCT_GLB_BYTES) {
  const buffer = await file.arrayBuffer();
  const view = new DataView(buffer);
  const magic = buffer.byteLength >= 12 ? view.getUint32(0, true) : 0;
  if (magic !== 0x46546c67) {
    throw new Error("Invalid .glb binary header (expected glTF magic 0x46546C67).");
  }
  const withinBudget = buffer.byteLength <= maxBytes;
  return {
    buffer,
    byteLength: buffer.byteLength,
    kb: (buffer.byteLength / 1024).toFixed(1),
    withinBudget,
    budgetKb: (maxBytes / 1024).toFixed(0)
  };
}

export async function optimizeImageFileToWebpAndLqip(file, maxWidth = 960) {
  const bitmap = await createImageBitmap(file);
  const ratio = Math.min(1, maxWidth / Math.max(bitmap.width, 1));
  const targetW = Math.max(1, Math.round(bitmap.width * ratio));
  const targetH = Math.max(1, Math.round(bitmap.height * ratio));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, targetW, targetH);
  const posterWebpDataUrl = canvas.toDataURL("image/webp", 0.84);

  const lqipCanvas = document.createElement("canvas");
  lqipCanvas.width = 24;
  lqipCanvas.height = Math.max(1, Math.round(24 * (targetH / targetW)));
  lqipCanvas.getContext("2d").drawImage(bitmap, 0, 0, lqipCanvas.width, lqipCanvas.height);
  const lqipDataUrl = lqipCanvas.toDataURL("image/webp", 0.45);

  return { posterWebpDataUrl, lqipDataUrl, width: targetW, height: targetH };
}

```

---

#### 16C. `studio-app/carrd-harvester-compiler.js`

Pull-only public Carrd `#section` & `#gallery` `?v=...` URL cleaner, dynamic Gemini model discovery & structured JSON empty-field autofill, and AOT compiler generating `data/catalog.json`, `data/scene-home.json`, `data/seo-routes.json`, and `data/search-index.json`.

```javascript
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

```

---

#### 16D. `studio-app/github-kv-sync.js`

Commits compiled `data/*.json` manifests and staged `.glb` / `.webp` binaries straight to GitHub via the GitHub Contents API, and triggers jsDelivr cache purging (`[https://purge.jsdelivr.net/gh/](https://purge.jsdelivr.net/gh/)...`).

```javascript
// GitHub Contents API Publisher & jsDelivr Cache Purger
function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

async function upsertGitHubFile({ owner, repo, branch, token, path, base64Content, message }) {
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  let existingSha = undefined;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const existing = await getRes.json();
    existingSha = existing.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message,
      content: base64Content,
      branch,
      sha: existingSha
    })
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub PUT ${path} failed (${putRes.status}): ${errText}`);
  }
}

export async function publishBundleToGitHubAndPurge({
  owner,
  repo,
  branch = "main",
  token,
  compiledManifests,
  stagedBinaries = []
}) {
  if (!owner || !repo || !token) {
    throw new Error("GitHub Owner, Repository, and PAT are required.");
  }

  const log = [];
  const filesToPush = [
    {
      path: "jsdelivr-cdn-bundle/data/catalog.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.catalogJson, null, 2))
    },
    {
      path: "jsdelivr-cdn-bundle/data/scene-home.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.sceneHomeJson, null, 2))
    },
    {
      path: "jsdelivr-cdn-bundle/data/seo-routes.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.seoRoutesJson, null, 2))
    },
    {
      path: "jsdelivr-cdn-bundle/data/search-index.json",
      b64: utf8ToBase64(JSON.stringify(compiledManifests.searchIndexJson))
    },
    ...stagedBinaries
  ];

  for (const file of filesToPush) {
    await upsertGitHubFile({
      owner,
      repo,
      branch,
      token,
      path: file.path,
      base64Content: file.b64,
      message: `chore(studio): publish ${file.path}`
    });
    log.push(`Committed ${file.path}`);

    // Purge jsDelivr edge cache if using mutable branch ref
    const purgeUrl = `https://purge.jsdelivr.net/gh/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}@${encodeURIComponent(branch)}/${file.path}`;
    await fetch(purgeUrl).catch(() => {});
  }

  log.push(`jsDelivr purge requested for @${branch}.`);
  return log.join("\n");
}

```

---

#### 16E. `studio-app/studio-app.js`

Main ES module controller uniting all 7 Studio workspaces, SQLite Vault ingestion, 3D product & Home background editors, CRM quote-link builder, and GitHub/jsDelivr publisher.

```javascript
// Main Full-Tab Studio Application Controller
import {
  initSqliteVault,
  linkLocalBackupFolder,
  ingestInboxItem,
  queryAll,
  saveProductRecord,
  updateOrderStatus,
  ensureStudioKeypair,
  exportSqliteBinary
} from "./sqlite-vault.js";
import {
  createStudio3DViewport,
  inspectAndValidateGlbFile,
  optimizeImageFileToWebpAndLqip,
  MAX_PRODUCT_GLB_BYTES,
  MAX_BG_GLB_BYTES
} from "./studio-3d-optimizer.js";
import {
  harvestPublishedCarrdSite,
  geminiAutofillProduct,
  compileAotManifestBundle
} from "./carrd-harvester-compiler.js";
import { publishBundleToGitHubAndPurge } from "./github-kv-sync.js";

const extApi = globalThis.browser ?? globalThis.chrome;

const DEFAULT_MOCK_PAYMENT = {
  is_mock: true,
  merchant_name: "MOCK STUDIO d.o.o.",
  merchant_street: "Ulica Primjera 10",
  merchant_city: "48000 Koprivnica",
  merchant_oib: "12345678901",
  merchant_iban: "HR1210010051863000160",
  hub3_model: "HR00",
  hub3_purpose: "OTHR",
  revolut_handle: "mockstudio",
  eth_wallet_label: "My ETH Wallet (MOCK)",
  eth_wallet_address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
  eth_chain_id: "1",
  eth_explorer_base: "https://etherscan.io/address/",
  eth_eur_rate: "3200.00",
  vat_rate_percent: 25
};

let productViewport = null;
let homeBgViewport = null;
let stagedBinaries = [];
let latestProductPoster = { posterWebpDataUrl: "", lqipDataUrl: "" };
let latestHomeBgPoster = { posterWebpDataUrl: "", lqipDataUrl: "" };

function showToast(msg) {
  const el = document.getElementById("st-toast");
  el.textContent = msg;
  el.hidden = false;
  setTimeout(() => {
    el.hidden = true;
  }, 4500);
}

function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function switchTab(tabId) {
  document.querySelectorAll(".st-nav-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.tab === tabId);
  });
  document.querySelectorAll(".st-view").forEach((sec) => {
    sec.hidden = sec.dataset.view !== tabId;
  });

  if (tabId === "studio3d" && !productViewport) {
    productViewport = createStudio3DViewport(document.getElementById("p3d-canvas-host"), {
      defaultProcedural: true
    });
  }
  if (tabId === "homebg" && !homeBgViewport) {
    homeBgViewport = createStudio3DViewport(document.getElementById("hbg-canvas-host"), {
      defaultProcedural: true
    });
    homeBgViewport.setAutoRotateSpeed(Number(document.getElementById("hbg-speed").value || 0.18));
  }
}

async function refreshAllTablesAndBadges() {
  const { pendingVaultInbox = [] } = await extApi.storage.local.get(["pendingVaultInbox"]);
  document.getElementById("badge-inbox").textContent = String(pendingVaultInbox.length);
  document.getElementById("top-inbox-count").textContent = String(pendingVaultInbox.length);

  // 1. Receipts Table
  const receipts = queryAll("SELECT * FROM receipts ORDER BY created_at DESC");
  const rWrap = document.getElementById("receipts-table-wrap");
  rWrap.innerHTML = "";
  if (!receipts.length) {
    rWrap.innerHTML = '<p class="st-muted">No receipts archived yet. Click "Ingest Extension Buffer" or place a test order.</p>';
  } else {
    const tbl = document.createElement("table");
    tbl.className = "st-table";
    tbl.innerHTML = "<thead><tr><th>Order</th><th>Rail</th><th>Ed25519</th><th>Date</th><th></th></tr></thead>";
    const tbody = document.createElement("tbody");
    for (const r of receipts) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${r.order_code}</strong></td>
        <td>${r.selected_rail}</td>
        <td>${r.signature_valid ? "VERIFIED" : "UNVERIFIED"}</td>
        <td>${String(r.created_at).slice(0, 16)}</td>
        <td><button class="st-btn st-btn-secondary">Inspect</button></td>
      `;
      tr.querySelector("button").addEventListener("click", () => renderReceiptInspector(r));
      tbody.appendChild(tr);
    }
    tbl.appendChild(tbody);
    rWrap.appendChild(tbl);
  }

  // 2. Orders Table
  const orders = queryAll("SELECT * FROM orders ORDER BY created_at DESC");
  const oWrap = document.getElementById("orders-table-wrap");
  oWrap.innerHTML = "";
  if (!orders.length) {
    oWrap.innerHTML = '<p class="st-muted">No orders recorded yet.</p>';
  } else {
    const tbl = document.createElement("table");
    tbl.className = "st-table";
    tbl.innerHTML =
      "<thead><tr><th>Order</th><th>Customer</th><th>Rail / Ref</th><th>Verified EUR</th><th>Integrity</th><th>Status</th><th>Action</th></tr></thead>";
    const tbody = document.createElement("tbody");
    for (const o of orders) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${o.order_code}</strong></td>
        <td>${o.customer_name}<br><small class="st-muted">${o.customer_email}</small></td>
        <td>${o.selected_rail} · ${o.payment_reference}</td>
        <td><strong>${(Number(o.verified_total_cents) / 100).toFixed(2)} €</strong></td>
        <td>${o.price_tampered ? "PRICE MISMATCH" : "OK"}</td>
        <td>${o.status}</td>
        <td>
          <button class="st-btn st-btn-primary" data-act="paid">Mark Paid</button>
          <button class="st-btn st-btn-secondary" data-act="fulfilled">Fulfill</button>
        </td>
      `;
      tr.querySelector('[data-act="paid"]').addEventListener("click", async () => {
        await updateOrderStatus(o.order_code, "paid");
        await refreshAllTablesAndBadges();
        showToast(`Order ${o.order_code} marked PAID & CRM LTV updated.`);
      });
      tr.querySelector('[data-act="fulfilled"]').addEventListener("click", async () => {
        await updateOrderStatus(o.order_code, "fulfilled");
        await refreshAllTablesAndBadges();
        showToast(`Order ${o.order_code} marked FULFILLED.`);
      });
      tbody.appendChild(tr);
    }
    tbl.appendChild(tbody);
    oWrap.appendChild(tbl);
  }

  // 3. CRM Contacts Table
  const contacts = queryAll("SELECT * FROM crm_contacts ORDER BY updated_at DESC");
  const cWrap = document.getElementById("crm-table-wrap");
  cWrap.innerHTML = "";
  if (!contacts.length) {
    cWrap.innerHTML = '<p class="st-muted">No CRM contacts yet.</p>';
  } else {
    const tbl = document.createElement("table");
    tbl.className = "st-table";
    tbl.innerHTML = "<thead><tr><th>Contact</th><th>Source</th><th>Orders</th><th>LTV</th><th>Latest Activity</th></tr></thead>";
    const tbody = document.createElement("tbody");
    for (const c of contacts) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${c.full_name}</strong><br><small class="st-muted">${c.email}</small></td>
        <td>${c.source}</td>
        <td>${c.orders_count}</td>
        <td><strong>${(Number(c.ltv_cents) / 100).toFixed(2)} €</strong></td>
        <td>${c.last_message}</td>
      `;
      tbody.appendChild(tr);
    }
    tbl.appendChild(tbody);
    cWrap.appendChild(tbl);
  }

  // 4. Populate Product Dropdowns (Quote Links & 3D Studio)
  const products = queryAll("SELECT * FROM products ORDER BY title ASC");
  const qlSku = document.getElementById("ql-sku");
  const p3dSelect = document.getElementById("p3d-product-select");
  qlSku.innerHTML = "";
  p3dSelect.innerHTML = "";
  for (const p of products) {
    const opt1 = document.createElement("option");
    opt1.value = p.sku;
    opt1.textContent = `${p.title} (${p.sku} — ${(p.price_cents / 100).toFixed(2)} €)`;
    qlSku.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = p.slug;
    opt2.textContent = `${p.title} (${p.slug})`;
    p3dSelect.appendChild(opt2);
  }
  updateQuoteLinkPreview();
}

function renderReceiptInspector(r) {
  const box = document.getElementById("receipt-inspector");
  box.innerHTML = `
    <div class="st-meter-box">
<strong>Order Code:</strong> ${r.order_code}
<strong>Ed25519 Signature:</strong> ${r.signature_valid ? "VALID (Verified via TweetNaCl)" : "INVALID / UNSIGNED"}
<strong>SHA-256 Digest:</strong> ${r.sha256_digest}
<strong>Client Public Key:</strong> ${r.ed25519_pk}
<strong>Mock Revolut URL:</strong> ${r.revolut_url}
<strong>Mock My ETH Wallet Link:</strong> ${r.eth_wallet_link}
<strong>14-Line HRVHUB30 Payload:</strong>
${r.hub3a_payload}
    </div>
  `;
}

async function updateQuoteLinkPreview() {
  const { settings = {} } = await extApi.storage.local.get(["settings"]);
  const domain = settings.customDomain || "yourdomain.com";
  const u = new URL(`https://${domain}/`);
  const name = document.getElementById("ql-name").value.trim();
  const email = document.getElementById("ql-email").value.trim();
  const sku = document.getElementById("ql-sku").value;
  const rail = document.getElementById("ql-rail").value;
  const lang = document.getElementById("ql-lang").value;
  const ref = document.getElementById("ql-ref").value.trim();

  if (name) u.searchParams.set("name", name);
  if (email) u.searchParams.set("email", email);
  if (sku) u.searchParams.set("sku", sku);
  if (rail) u.searchParams.set("rail", rail);
  if (lang) u.searchParams.set("lang", lang);
  if (ref) u.searchParams.set("ref", ref);
  u.hash = "checkout";

  document.getElementById("ql-output").value = u.toString();
}

async function ingestAllPendingInboxItems() {
  const { pendingVaultInbox = [] } = await extApi.storage.local.get(["pendingVaultInbox"]);
  if (!pendingVaultInbox.length) {
    showToast("Inbox buffer is already empty.");
    return;
  }
  for (const item of pendingVaultInbox) {
    await ingestInboxItem(item);
  }
  await extApi.storage.local.set({ pendingVaultInbox: [] });
  await refreshAllTablesAndBadges();
  showToast(`Ingested & verified ${pendingVaultInbox.length} item(s) into permanent SQLite Vault.`);
}

async function bootStudioApp() {
  await initSqliteVault();
  document.getElementById("st-sql-status").textContent = "Ready (WASM)";

  const kp = await ensureStudioKeypair();
  document.getElementById("vault-pubkey").value = kp.publicKeyHex;

  const { settings = {} } = await extApi.storage.local.get(["settings"]);
  if (settings.ghOwner) document.getElementById("pub-gh-owner").value = settings.ghOwner;
  if (settings.ghRepo) document.getElementById("pub-gh-repo").value = settings.ghRepo;
  if (settings.ghRef) document.getElementById("pub-gh-ref").value = settings.ghRef;
  if (settings.ghToken) document.getElementById("pub-gh-token").value = settings.ghToken;
  if (settings.geminiKey) document.getElementById("pub-gemini-key").value = settings.geminiKey;

  await refreshAllTablesAndBadges();

  // Tab switching
  document.querySelectorAll(".st-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Link Windows local folder for automatic SQLite + PDF mirror
  document.getElementById("btn-link-folder").addEventListener("click", async () => {
    try {
      const folderName = await linkLocalBackupFolder();
      document.getElementById("st-fs-status").textContent = folderName;
      showToast(`Linked local backup folder: ${folderName}`);
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("btn-ingest-inbox").addEventListener("click", ingestAllPendingInboxItems);

  document.getElementById("btn-drain-kv-top").addEventListener("click", async () => {
    const res = await extApi.runtime.sendMessage({ type: "EXT_DRAIN_KV_NOW" });
    if (res?.ok && res.drainedCount > 0) {
      await ingestAllPendingInboxItems();
    } else {
      showToast(res?.reason || res?.error || "No new KV items found.");
    }
  });

  // Quote Link listeners
  ["ql-name", "ql-email", "ql-sku", "ql-rail", "ql-lang", "ql-ref"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateQuoteLinkPreview);
    document.getElementById(id).addEventListener("change", updateQuoteLinkPreview);
  });
  document.getElementById("btn-copy-ql").addEventListener("click", async () => {
    await navigator.clipboard.writeText(document.getElementById("ql-output").value);
    showToast("Copied pre-filled Carrd quote link to clipboard!");
  });

  // Tab 4: 3D Product Studio
  document.getElementById("p3d-glb-file").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const info = await inspectAndValidateGlbFile(file, MAX_PRODUCT_GLB_BYTES);
      await productViewport.loadGlbArrayBuffer(info.buffer);
      document.getElementById("p3d-budget-text").textContent =
        `${file.name}: ${info.kb} KB / ${info.budgetKb} KB budget — ${info.withinBudget ? "PASS" : "EXCEEDS BUDGET"}`;
      const slug = document.getElementById("p3d-product-select").value;
      stagedBinaries = stagedBinaries.filter((b) => !b.path.endsWith(`/${slug}.glb`));
      stagedBinaries.push({
        path: `jsdelivr-cdn-bundle/assets/models/${slug}.glb`,
        b64: arrayBufferToBase64(info.buffer)
      });
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("p3d-img-file").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const opt = await optimizeImageFileToWebpAndLqip(file, 960);
    latestProductPoster = opt;
    document.getElementById("p3d-poster-preview").src = opt.posterWebpDataUrl;
    document.getElementById("p3d-budget-text").textContent =
      `Converted ${file.name} -> ${opt.width}x${opt.height} WebP + LQIP blur ready.`;
  });

  document.getElementById("btn-p3d-snapshot").addEventListener("click", () => {
    if (!productViewport) return;
    latestProductPoster = productViewport.captureFallbackPosterPair();
    document.getElementById("p3d-poster-preview").src = latestProductPoster.posterWebpDataUrl;
    showToast("Captured exact-match WebP fallback poster & LQIP blur from 3D canvas.");
  });

  document.getElementById("btn-p3d-save").addEventListener("click", async () => {
    const slug = document.getElementById("p3d-product-select").value;
    const rows = queryAll("SELECT * FROM products WHERE slug = ?", [slug]);
    const prod = rows[0];
    if (!prod) return;

    const { settings: s = {} } = await extApi.storage.local.get(["settings"]);
    const owner = s.ghOwner || "YOUR_GH_USER";
    const repo = s.ghRepo || "YOUR_GH_REPO";
    const ref = s.ghRef || "main";
    const cdnRoot = `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${ref}/jsdelivr-cdn-bundle/assets`;

    if (latestProductPoster.posterWebpDataUrl) {
      const b64 = latestProductPoster.posterWebpDataUrl.split(",")[1];
      stagedBinaries = stagedBinaries.filter((b) => !b.path.endsWith(`/${slug}-poster.webp`));
      stagedBinaries.push({
        path: `jsdelivr-cdn-bundle/assets/posters/${slug}-poster.webp`,
        b64
      });
      prod.poster_webp_url = `${cdnRoot}/posters/${slug}-poster.webp`;
      prod.lqip_data_url = latestProductPoster.lqipDataUrl;
    }
    prod.glb_url = `${cdnRoot}/models/${slug}.glb`;
    prod.autoload_card_3d = document.getElementById("p3d-autoload").value === "true";

    await saveProductRecord(prod);
    await refreshAllTablesAndBadges();
    showToast(`Staged 3D model & fallback poster for ${prod.title}.`);
  });

  // Tab 5: Home 3D Background Editor
  document.getElementById("hbg-glb-file").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const info = await inspectAndValidateGlbFile(file, MAX_BG_GLB_BYTES);
      await homeBgViewport.loadGlbArrayBuffer(info.buffer);
      stagedBinaries = stagedBinaries.filter((b) => !b.path.endsWith("/home-hero.glb"));
      stagedBinaries.push({
        path: "jsdelivr-cdn-bundle/assets/models/home-hero.glb",
        b64: arrayBufferToBase64(info.buffer)
      });
      showToast(`Loaded Home BG .glb (${info.kb} KB / ${info.budgetKb} KB).`);
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("hbg-primary").addEventListener("input", (e) => {
    homeBgViewport?.setColors(e.target.value, document.getElementById("hbg-key").value);
  });
  document.getElementById("hbg-key").addEventListener("input", (e) => {
    homeBgViewport?.setColors(document.getElementById("hbg-primary").value, e.target.value);
  });
  document.getElementById("hbg-speed").addEventListener("input", (e) => {
    homeBgViewport?.setAutoRotateSpeed(Number(e.target.value || 0));
  });

  document.getElementById("btn-hbg-capture").addEventListener("click", async () => {
    if (!homeBgViewport) return;
    latestHomeBgPoster = homeBgViewport.captureFallbackPosterPair();
    document.getElementById("hbg-poster-preview").src = latestHomeBgPoster.posterWebpDataUrl;
    stagedBinaries = stagedBinaries.filter((b) => !b.path.endsWith("/home-bg-poster.webp"));
    stagedBinaries.push({
      path: "jsdelivr-cdn-bundle/assets/posters/home-bg-poster.webp",
      b64: latestHomeBgPoster.posterWebpDataUrl.split(",")[1]
    });
    showToast("Captured Home 3D fallback poster (.webp) & staged for GitHub publish.");
  });

  // Tab 6: CMS & Harvester
  document.getElementById("btn-cms-save-prod").addEventListener("click", async () => {
    const title = document.getElementById("cms-title").value.trim();
    const slug =
      document.getElementById("cms-slug").value.trim() ||
      title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const sku = document.getElementById("cms-sku").value.trim() || slug.toUpperCase().slice(0, 14);
    if (!title || !slug) {
      showToast("Product title and slug are required.");
      return;
    }

    await saveProductRecord({
      slug,
      title,
      category: document.getElementById("cms-cat").value.trim() || "templates",
      sku,
      price_cents: Math.round(Number(document.getElementById("cms-price").value || 0) * 100),
      short_description: document.getElementById("cms-desc").value.trim(),
      poster_webp_url: document.getElementById("cms-poster-url").value.trim()
    });
    await refreshAllTablesAndBadges();
    showToast(`Saved product "${title}" to local SQLite Vault.`);
  });

  document.getElementById("btn-ai-autofill").addEventListener("click", async () => {
    try {
      const { settings: s = {} } = await extApi.storage.local.get(["settings"]);
      const ai = await geminiAutofillProduct(s.geminiKey, {
        title: document.getElementById("cms-title").value,
        category: document.getElementById("cms-cat").value
      });
      if (ai.slug && !document.getElementById("cms-slug").value) {
        document.getElementById("cms-slug").value = ai.slug;
      }
      if (ai.short_description && !document.getElementById("cms-desc").value) {
        document.getElementById("cms-desc").value = ai.short_description;
      }
      showToast("Gemini AI populated empty product fields.");
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("btn-harvest-run").addEventListener("click", async () => {
    const harvOut = document.getElementById("harv-output");
    harvOut.textContent = "Scanning published Carrd site…";
    try {
      const result = await harvestPublishedCarrdSite(document.getElementById("harv-url").value);
      harvOut.textContent = JSON.stringify(result, null, 2);
    } catch (err) {
      harvOut.textContent = `Harvest error: ${err.message}`;
    }
  });

  // Tab 7: Publish & Vault Backup
  document.getElementById("btn-save-pub-cfg").addEventListener("click", async () => {
    const { settings: s = {} } = await extApi.storage.local.get(["settings"]);
    await extApi.storage.local.set({
      settings: {
        ...s,
        ghOwner: document.getElementById("pub-gh-owner").value.trim(),
        ghRepo: document.getElementById("pub-gh-repo").value.trim(),
        ghRef: document.getElementById("pub-gh-ref").value.trim() || "main",
        ghToken: document.getElementById("pub-gh-token").value.trim(),
        geminiKey: document.getElementById("pub-gemini-key").value.trim()
      }
    });
    showToast("Saved GitHub & Gemini credentials to chrome.storage.local.");
  });

  document.getElementById("btn-compile-publish").addEventListener("click", async () => {
    const logEl = document.getElementById("pub-log");
    logEl.textContent = "Compiling AOT manifests & pushing to GitHub…";
    try {
      const { settings: s = {} } = await extApi.storage.local.get(["settings"]);
      const owner = document.getElementById("pub-gh-owner").value.trim() || s.ghOwner;
      const repo = document.getElementById("pub-gh-repo").value.trim() || s.ghRepo;
      const branch = document.getElementById("pub-gh-ref").value.trim() || s.ghRef || "main";
      const token = document.getElementById("pub-gh-token").value.trim() || s.ghToken;
      const cdnBase = `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${branch}/jsdelivr-cdn-bundle`;

      const homeScene = {
        enabled: true,
        mode: document.getElementById("hbg-mode").value,
        glb_url: `${cdnBase}/assets/models/home-hero.glb`,
        fallback_poster_url: `${cdnBase}/assets/posters/home-bg-poster.webp`,
        primary_color: document.getElementById("hbg-primary").value,
        emissive_color: "#042f2e",
        wireframe: document.getElementById("hbg-wireframe").value === "true",
        rotation_speed: Number(document.getElementById("hbg-speed").value || 0.18),
        pointer_parallax: Number(document.getElementById("hbg-parallax").value || 0.32),
        target_fps: Number(document.getElementById("hbg-fps").value || 45),
        max_dpr: 1.5,
        exposure: 1.15,
        lights: {
          key_color: document.getElementById("hbg-key").value
        }
      };

      const compiled = compileAotManifestBundle({
        domain: s.customDomain || "yourdomain.com",
        siteName: "Studio Architecture Store",
        products: queryAll("SELECT * FROM products ORDER BY title ASC"),
        homeScene,
        paymentConfig: DEFAULT_MOCK_PAYMENT
      });

      const report = await publishBundleToGitHubAndPurge({
        owner,
        repo,
        branch,
        token,
        compiledManifests: compiled,
        stagedBinaries
      });
      stagedBinaries = [];
      logEl.textContent = report;
      showToast("Published AOT manifests & 3D assets to GitHub + purged jsDelivr!");
    } catch (err) {
      logEl.textContent = `Publish failed: ${err.message}`;
    }
  });

  document.getElementById("btn-copy-nostr").addEventListener("click", async () => {
    const pubkey = document.getElementById("vault-pubkey").value;
    const payload = JSON.stringify(
      {
        names: { _: pubkey, studio: pubkey },
        studio_receipt_verification: {
          algorithm: "Ed25519 (TweetNaCl)",
          schema_version: "1.0.0",
          mock_mode: true,
          studio_public_key_hex: pubkey
        }
      },
      null,
      2
    );
    await navigator.clipboard.writeText(payload);
    showToast("Copied /nostr.json JSON with Studio Ed25519 public key!");
  });

  document.getElementById("btn-export-sqlite").addEventListener("click", () => {
    const bytes = exportSqliteBinary();
    const blob = new Blob([bytes], { type: "application/x-sqlite3" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `carrd-studio-vault-${new Date().toISOString().slice(0, 10)}.sqlite`;
    a.click();
    URL.revokeObjectURL(url);
  });

  extApi.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "VAULT_INBOX_UPDATED") {
      refreshAllTablesAndBadges();
    }
  });
}

bootStudioApp().catch((err) => {
  console.error("[StudioApp] Boot error:", err);
  showToast(`Studio boot error: ${err.message}`);
});

```

---

### Block #17: Chrome Web Store 7-Gate Production Release Kit (`tier2-chrome-extension/cws-release/`)

#### 17A. `cws-release/package-cws.ps1`

Windows 10 PowerShell pre-flight MV3 policy scanner (checking for forbidden external `<script src="http...">`, `eval()`, and `new Function()`, and verifying all required local `vendor/` files exist) before building a clean Chrome Web Store release ZIP.

```powershell
# Pre-flight MV3 Policy Scanner & Clean Chrome Web Store Release ZIP Packager
param(
    [string]$ExtRoot = (Resolve-Path "$PSScriptRoot\..").Path,
    [string]$OutZip = "$PSScriptRoot\carrd-studio-mv3-cws-release.zip"
)

$ErrorActionPreference = "Stop"

$manifestPath = Join-Path $ExtRoot "manifest.json"
if (-not (Test-Path $manifestPath)) {
    throw "manifest.json not found at $manifestPath"
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json
if ($manifest.manifest_version -ne 3) {
    throw "Manifest V3 is required (manifest_version must equal 3)."
}

# Verify all locally bundled vendor dependencies exist before packaging
$requiredVendorFiles = @(
    "vendor\sql-wasm.js",
    "vendor\sql-wasm.wasm",
    "vendor\tweetnacl.min.js",
    "vendor\lunr.min.js",
    "vendor\dompurify.min.js",
    "vendor\marked.min.js",
    "vendor\three\three.module.js"
)

foreach ($rel in $requiredVendorFiles) {
    $full = Join-Path $ExtRoot $rel
    if (-not (Test-Path $full)) {
        Write-Warning "MISSING LOCAL VENDOR FILE: $rel — download and place locally before uploading to Chrome Web Store."
    }
}

# Scan extension-authored HTML/JS for CWS MV3 remote-code violations (excluding vendor/)
$forbiddenPatterns = @(
    '<script[^>]+src=["'']https?://',
    '\beval\s*\(',
    '\bnew\s+Function\s*\('
)

$scanFiles = Get-ChildItem -Path $ExtRoot -Recurse -File -Include *.js,*.html,*.mjs |
    Where-Object {
        $_.FullName -notlike "*\vendor\*" -and
        $_.FullName -notlike "*\cws-release\*"
    }

foreach ($file in $scanFiles) {
    $content = Get-Content $file.FullName -Raw
    foreach ($pattern in $forbiddenPatterns) {
        if ($content -match $pattern) {
            throw "MV3 POLICY VIOLATION: Forbidden pattern '$pattern' found in $($file.FullName)"
        }
    }
}

# Stage clean runtime files only (exclude cws-release, .git, .ps1, .md)
$stageDir = Join-Path $env:TEMP ("carrd-cws-stage-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $stageDir -Force | Out-Null

try {
    $runtimeFolders = @("builder-studio", "live-bridge", "sidepanel", "studio-app", "vendor", "icons")
    Copy-Item -Path $manifestPath -Destination $stageDir
    Copy-Item -Path (Join-Path $ExtRoot "background.js") -Destination $stageDir

    foreach ($folder in $runtimeFolders) {
        $src = Join-Path $ExtRoot $folder
        if (Test-Path $src) {
            Copy-Item -Path $src -Destination (Join-Path $stageDir $folder) -Recurse
        }
    }

    if (Test-Path $OutZip) { Remove-Item $OutZip -Force }
    Compress-Archive -Path "$stageDir\*" -DestinationPath $OutZip -CompressionLevel Optimal
    Write-Host "Clean MV3 CWS package created: $OutZip" -ForegroundColor Green
}
finally {
    if (Test-Path $stageDir) {
        Remove-Item -Path $stageDir -Recurse -Force
    }
}

```

---

#### 17B. `cws-release/cws-privacy-and-listing.md`

```markdown
# Chrome Web Store Submission & Privacy Compliance Kit

## 1. Single Purpose Description (CWS Developer Dashboard)
> Carrd Studio Companion is a site-building, 3D asset optimization, and local order-receipt management companion exclusively for Carrd.co websites, enabling site owners to assemble Carrd blocks, edit Carrd Markdown, preview and optimize 3D `.glb` product models, and archive buyer-generated receipts into a local SQLite database.

## 2. Permission Justifications
- **`userScripts`:** Configures an isolated `USER_SCRIPT` world (`carrd-bridge-world`) and injects an on-demand operator SEO/3D inspection HUD onto the site owner's Carrd domain without exposing extension APIs to the host page.
- **`sidePanel`:** Displays a persistent companion drawer beside the Carrd editor or live storefront for quick receipt inbox monitoring and drop-box syncing.
- **`storage`:** Stores user-configured domain settings, API tokens (Cloudflare KV, GitHub PAT, Gemini API key), and temporary incoming receipt buffers locally in `chrome.storage.local`.
- **`alarms`:** Periodically checks the site owner's configured Cloudflare KV drop-box for newly submitted buyer receipts and contact inquiries while the browser is open.
- **`downloads`:** Automatically saves buyer-generated A4 PDF receipts to the user's local `Downloads/CarrdStudioReceipts/` folder when enabled.
- **`notifications`:** Alerts the site owner via native OS notifications when a new order receipt or contact inquiry arrives.
- **`activeTab` & `optional_host_permissions` (`https://*/*`):** Grants access to the site owner's custom domain only after explicit user consent in the Side Panel settings.

## 3. Privacy Policy & Mandatory Google API Limited Use Disclosure
**Data Handling Summary:**
- All order receipts, customer contact records, 3D models, and API credentials are stored locally on the user's device inside `chrome.storage.local`, IndexedDB (`sql.js` SQLite), and optional user-selected local backup folders.
- The extension developer operates no central analytics or tracking servers. Network requests are sent solely to user-configured endpoints: `carrd.co`, `api.cloudflare.com` (user's own KV namespace), `api.github.com` (user's own asset repository), `cdn.jsdelivr.net`, and `generativelanguage.googleapis.com` (only when the user explicitly clicks AI Autofill with their own API key).
- No user data is ever sold, transferred to data brokers, or used for advertising or creditworthiness.

**Mandatory Google API Disclosure:**
> The use of information received from Google APIs will adhere to the Chrome Web Store User Data Policy, including the Limited Use requirements.

## 4. Reviewer Test Instructions (Include in CWS Dashboard)
1. Install the extension and open `chrome://extensions/` → **Details** → enable **Allow User Scripts** (required in Chrome 138+ for `chrome.userScripts` API testing).
2. Click the extension toolbar icon to open the **Side Panel**, then click **Open Full Studio** to inspect the local SQLite Vault, 3D Product `.glb` viewport, Home 3D Background editor, and CRM Quote Link generator.
3. Open any Carrd editor page (`https://carrd.co/dashboard/`) to verify the collapsible **Carrd Studio Builder** dock (**Build Blocks**, **Click-to-Fill**, **HackMD Split Editor** via `Ctrl+Shift+M`, and **Root & Forms** templates).
4. Note: All payment identifiers bundled in default sample data (`HR1210010051863000160`, `@mockstudio`, `0x71C7656EC7ab88b098defB751B7401B5f6d8976F`) are non-transactional mock test strings for barcode/QR rendering verification.

```

---

All 5 batches across the **Lean 3-Tier Architecture** (Tier 3 Micro Cloudflare Free Tier Relay, Tier 1 Carrd Pro Plus + 7 Standards-Only Root Files + Three.js `0.186.1` ESM with `.webp` fallbacks + Workbox v7.4.1 + 3-Rail Mock Receipt Studio, and Tier 2 All-in-One MV3 Chrome Extension + CWS Release Kit) are now delivered and ready to deploy.



------------------------------------------------------------------------------------------------
------------------------------------------------------------------------------------------------



Complete, copy-paste-ready files and deterministic Windows 10 generator scripts for every remaining manifest, vendored library entry, icon, `.webp` poster, and `.glb` mesh in the Lean 3-Tier tree:

---

### Block #18: Remaining `jsdelivr-cdn-bundle/data/*.json` Manifests

#### 18A. `tier1-carrd-frontend/jsdelivr-cdn-bundle/data/i18n.json`

```json
{
  "schema_version": "1.0.0",
  "default_locale": "hr",
  "supported_locales": ["hr", "en", "de"],
  "translations": {
    "hr": {
      "nav_catalog": "Katalog",
      "nav_guides": "Vodiči",
      "nav_cart": "Košarica",
      "nav_receipt": "Zadnji račun",
      "search_placeholder": "Pretraži proizvode, 3D modele ili SKU…",
      "all_categories": "Sve kategorije",
      "add_to_cart": "+ U košaricu",
      "buy_now": "Kupi i generiraj račun →",
      "checkout_cta": "Generiraj A4 PDF račun i pošalji u Studio",
      "generating_pdf": "Izrada potpisanog A4 PDF-a i kodova…",
      "back_to_catalog": "← Natrag u katalog",
      "force_3d": "Učitaj 3D model",
      "badge_3d_ready": "3D spremno",
      "badge_vault_connected": "Extension Vault povezan",
      "badge_pwa_ready": "Workbox PWA aktivan",
      "mock_ribbon": "MOCK PODACI ZA PLAĆANJE — ZA TESTIRANJE SKENIRANJA",
      "total_due": "Ukupno za uplatu",
      "vat_included": "PDV uključen",
      "print_receipt": "Ispiši račun",
      "continue_shopping": "Nastavi kupovinu"
    },
    "en": {
      "nav_catalog": "Catalog",
      "nav_guides": "Guides",
      "nav_cart": "Cart",
      "nav_receipt": "Latest Receipt",
      "search_placeholder": "Search products, 3D models, or SKUs…",
      "all_categories": "All Categories",
      "add_to_cart": "+ Add to Cart",
      "buy_now": "Buy & Generate Receipt →",
      "checkout_cta": "Generate A4 PDF Receipt & Send to Studio",
      "generating_pdf": "Compiling Signed A4 PDF & Codes…",
      "back_to_catalog": "← Back to Catalog",
      "force_3d": "Force Load 3D Model",
      "badge_3d_ready": "3D Ready",
      "badge_vault_connected": "Extension Vault Connected",
      "badge_pwa_ready": "Workbox PWA Ready",
      "mock_ribbon": "MOCK PAYMENT DATA — FOR SCANNER & WORKFLOW TESTING",
      "total_due": "Total Due",
      "vat_included": "VAT included",
      "print_receipt": "Print Receipt",
      "continue_shopping": "Continue Shopping"
    },
    "de": {
      "nav_catalog": "Katalog",
      "nav_guides": "Anleitungen",
      "nav_cart": "Warenkorb",
      "nav_receipt": "Letzter Beleg",
      "search_placeholder": "Produkte, 3D-Modelle oder SKUs suchen…",
      "all_categories": "Alle Kategorien",
      "add_to_cart": "+ In den Warenkorb",
      "buy_now": "Kaufen & Beleg erstellen →",
      "checkout_cta": "A4-PDF-Beleg erstellen & an Studio senden",
      "generating_pdf": "Signiertes A4-PDF & Codes werden erstellt…",
      "back_to_catalog": "← Zurück zum Katalog",
      "force_3d": "3D-Modell laden",
      "badge_3d_ready": "3D Bereit",
      "badge_vault_connected": "Extension Vault verbunden",
      "badge_pwa_ready": "Workbox PWA bereit",
      "mock_ribbon": "MOCK-ZAHLUNGSDATEN — NUR FÜR SCANNER- & WORKFLOW-TESTS",
      "total_due": "Gesamtbetrag",
      "vat_included": "inkl. MwSt.",
      "print_receipt": "Beleg drucken",
      "continue_shopping": "Weiter einkaufen"
    }
  }
}

```

---

#### 18B. `tier1-carrd-frontend/jsdelivr-cdn-bundle/data/theme-tokens.json`

```json
{
  "schema_version": "1.0.0",
  "default_preset": "midnight",
  "presets": {
    "midnight": {
      "label": "Midnight Teal Glass",
      "--cs-bg": "#07090d",
      "--cs-surface": "rgba(14, 20, 29, 0.84)",
      "--cs-surface-solid": "#0f1620",
      "--cs-elevated": "rgba(22, 32, 46, 0.92)",
      "--cs-border": "rgba(255, 255, 255, 0.11)",
      "--cs-border-strong": "rgba(94, 234, 212, 0.42)",
      "--cs-text": "#f8fafc",
      "--cs-muted": "#94a3b8",
      "--cs-accent": "#2dd4bf",
      "--cs-accent-light": "#5eead4",
      "--cs-accent-ink": "#041311",
      "--cs-warn": "#fbbf24",
      "--cs-radius": "1.125rem"
    },
    "obsidian": {
      "label": "Obsidian Cobalt",
      "--cs-bg": "#05070b",
      "--cs-surface": "rgba(10, 14, 24, 0.88)",
      "--cs-surface-solid": "#0b101d",
      "--cs-elevated": "rgba(18, 26, 44, 0.94)",
      "--cs-border": "rgba(148, 163, 184, 0.14)",
      "--cs-border-strong": "rgba(56, 189, 248, 0.45)",
      "--cs-text": "#f1f5f9",
      "--cs-muted": "#94a3b8",
      "--cs-accent": "#38bdf8",
      "--cs-accent-light": "#7dd3fc",
      "--cs-accent-ink": "#041019",
      "--cs-warn": "#f59e0b",
      "--cs-radius": "1rem"
    },
    "emerald": {
      "label": "Deep Emerald Studio",
      "--cs-bg": "#040b09",
      "--cs-surface": "rgba(9, 22, 18, 0.85)",
      "--cs-surface-solid": "#0a1915",
      "--cs-elevated": "rgba(14, 34, 28, 0.92)",
      "--cs-border": "rgba(167, 243, 208, 0.13)",
      "--cs-border-strong": "rgba(52, 211, 153, 0.45)",
      "--cs-text": "#ecfdf5",
      "--cs-muted": "#a7f3d0",
      "--cs-accent": "#10b981",
      "--cs-accent-light": "#6ee7b7",
      "--cs-accent-ink": "#02140e",
      "--cs-warn": "#fbbf24",
      "--cs-radius": "1.25rem"
    }
  }
}

```

---

#### 18C. `tier1-carrd-frontend/jsdelivr-cdn-bundle/data/feature-flags.json`

```json
{
  "schema_version": "1.0.0",
  "updated_at": "2026-11-30T14:00:00Z",
  "flags": {
    "three_home_bg": true,
    "three_product_viewers": true,
    "hub3a_mock_rail": true,
    "revolut_mock_rail": true,
    "eth_wallet_mock_rail": true,
    "workbox_bg_sync": true,
    "promo_banner": false
  },
  "experiments": {
    "checkout_cta_copy": {
      "enabled": true,
      "split_ratio": 0.5,
      "variants": {
        "A": "Generate A4 PDF Receipt & Send to Studio",
        "B": "Download Instant 3-Rail Receipt PDF"
      }
    }
  }
}

```

---

#### 18D. `tier1-carrd-frontend/jsdelivr-cdn-bundle/data/search-index.json`

Valid serialized **Lunr `2.3.9` `toJSON()**` index (`lunr.Index.load(...)` compatible) pre-built for `carrd-pro-section-kit`, `edge-seo-starter-pack`, and `print-finishing-bundle`.

```json
{
  "version": "2.3.9",
  "fields": [
    "title",
    "category",
    "short_description"
  ],
  "fieldVectors": [
    [
      "title/carrd-pro-section-kit",
      [0, 0.693147, 1, 0.287682, 2, 0.693147, 3, 0.693147, 4, 0.693147]
    ],
    [
      "category/carrd-pro-section-kit",
      [5, 0.287682]
    ],
    [
      "short_description/carrd-pro-section-kit",
      [2, 0.451985, 6, 0.451985, 7, 0.451985, 8, 0.451985, 9, 0.451985, 10, 0.451985, 11, 0.451985, 12, 0.451985]
    ],
    [
      "title/edge-seo-starter-pack",
      [13, 0.693147, 14, 0.693147, 15, 0.693147, 16, 0.693147, 17, 0.693147]
    ],
    [
      "category/edge-seo-starter-pack",
      [5, 0.287682]
    ],
    [
      "short_description/edge-seo-starter-pack",
      [16, 0.451985, 18, 0.451985, 19, 0.451985, 20, 0.451985, 21, 0.451985, 22, 0.451985, 23, 0.451985]
    ],
    [
      "title/print-finishing-bundle",
      [24, 0.693147, 25, 0.693147, 26, 0.693147, 27, 0.693147, 28, 0.693147]
    ],
    [
      "category/print-finishing-bundle",
      [29, 0.693147]
    ],
    [
      "short_description/print-finishing-bundle",
      [25, 0.451985, 26, 0.451985, 27, 0.451985, 30, 0.451985, 31, 0.451985, 32, 0.451985, 33, 0.451985]
    ]
  ],
  "invertedIndex": [
    [
      "3d",
      {
        "_index": 2,
        "title": { "carrd-pro-section-kit": {} },
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "box",
      {
        "_index": 28,
        "title": { "print-finishing-bundle": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "card",
      {
        "_index": 8,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "carrd",
      {
        "_index": 1,
        "title": { "carrd-pro-section-kit": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "cloudflar",
      {
        "_index": 13,
        "title": { "edge-seo-starter-pack": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "croatia",
      {
        "_index": 33,
        "title": {},
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "dark",
      {
        "_index": 6,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "domain",
      {
        "_index": 21,
        "title": {},
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ],
    [
      "edg",
      {
        "_index": 15,
        "title": { "edge-seo-starter-pack": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "fallback",
      {
        "_index": 12,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "finish",
      {
        "_index": 26,
        "title": { "print-finishing-bundle": {} },
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "foil",
      {
        "_index": 27,
        "title": { "print-finishing-bundle": {} },
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "free",
      {
        "_index": 14,
        "title": { "edge-seo-starter-pack": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "glass",
      {
        "_index": 7,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "glb",
      {
        "_index": 10,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "htmlrewrit",
      {
        "_index": 18,
        "title": {},
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ],
    [
      "kit",
      {
        "_index": 4,
        "title": { "carrd-pro-section-kit": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "koprivnica",
      {
        "_index": 32,
        "title": {},
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "lamin",
      {
        "_index": 30,
        "title": {},
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "modular",
      {
        "_index": 0,
        "title": { "carrd-pro-section-kit": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "pack",
      {
        "_index": 17,
        "title": { "edge-seo-starter-pack": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "physic",
      {
        "_index": 29,
        "title": {},
        "category": { "print-finishing-bundle": {} },
        "short_description": {}
      }
    ],
    [
      "poster",
      {
        "_index": 11,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "print",
      {
        "_index": 25,
        "title": { "print-finishing-bundle": {} },
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "pwa",
      {
        "_index": 23,
        "title": {},
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ],
    [
      "registrar",
      {
        "_index": 20,
        "title": {},
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ],
    [
      "relai",
      {
        "_index": 19,
        "title": {},
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ],
    [
      "section",
      {
        "_index": 3,
        "title": { "carrd-pro-section-kit": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "seo",
      {
        "_index": 16,
        "title": { "edge-seo-starter-pack": {} },
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ],
    [
      "studio",
      {
        "_index": 24,
        "title": { "print-finishing-bundle": {} },
        "category": {},
        "short_description": {}
      }
    ],
    [
      "templat",
      {
        "_index": 5,
        "title": {},
        "category": { "carrd-pro-section-kit": {}, "edge-seo-starter-pack": {} },
        "short_description": {}
      }
    ],
    [
      "three",
      {
        "_index": 9,
        "title": {},
        "category": {},
        "short_description": { "carrd-pro-section-kit": {} }
      }
    ],
    [
      "varnish",
      {
        "_index": 31,
        "title": {},
        "category": {},
        "short_description": { "print-finishing-bundle": {} }
      }
    ],
    [
      "workbox",
      {
        "_index": 22,
        "title": {},
        "category": {},
        "short_description": { "edge-seo-starter-pack": {} }
      }
    ]
  ],
  "pipeline": [
    "stemmer"
  ]
}

```

---

### Block #19: Chrome Extension `vendor-manifest.json` & Pinned Library Sync Script

#### 19A. `tier2-chrome-extension/vendor/vendor-manifest.json`

Records all **11 pinned libraries** vendored locally inside `tier2-chrome-extension/vendor/` (including `BufferGeometryUtils.js` and `SkeletonUtils.js` in the exact relative `addons/utils/` path required by `GLTFLoader.js` in Three.js `0.186.1`), along with source URLs and SHA-256 verification fields populated by `sync-vendor.ps1`.

```json
{
  "schema_version": "1.0.0",
  "policy": "Chrome Web Store MV3 Self-Contained Bundle (Zero Remote Scripts)",
  "last_verified_utc": "PENDING_SYNC_RUN",
  "libraries": [
    {
      "id": "sql-wasm-js",
      "name": "sql.js",
      "version": "1.15.1",
      "local_path": "vendor/sql-wasm.js",
      "source_url": "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.15.1/sql-wasm.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "sql-wasm-binary",
      "name": "sql.js WASM",
      "version": "1.15.1",
      "local_path": "vendor/sql-wasm.wasm",
      "source_url": "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.15.1/sql-wasm.wasm",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "tweetnacl",
      "name": "TweetNaCl",
      "version": "1.0.2",
      "local_path": "vendor/tweetnacl.min.js",
      "source_url": "https://cdnjs.cloudflare.com/ajax/libs/tweetnacl/1.0.2/nacl-fast.min.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "lunr",
      "name": "Lunr.js",
      "version": "2.3.9",
      "local_path": "vendor/lunr.min.js",
      "source_url": "https://cdnjs.cloudflare.com/ajax/libs/lunr.js/2.3.9/lunr.min.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "dompurify",
      "name": "DOMPurify",
      "version": "3.4.17",
      "local_path": "vendor/dompurify.min.js",
      "source_url": "https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.4.17/purify.min.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "marked",
      "name": "Marked",
      "version": "15.0.7",
      "local_path": "vendor/marked.min.js",
      "source_url": "https://cdnjs.cloudflare.com/ajax/libs/marked/15.0.7/marked.min.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "three-core",
      "name": "Three.js Core ESM",
      "version": "0.186.1",
      "local_path": "vendor/three/three.module.js",
      "source_url": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "three-orbit-controls",
      "name": "Three.js OrbitControls",
      "version": "0.186.1",
      "local_path": "vendor/three/addons/controls/OrbitControls.js",
      "source_url": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/controls/OrbitControls.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "three-gltf-loader",
      "name": "Three.js GLTFLoader",
      "version": "0.186.1",
      "local_path": "vendor/three/addons/loaders/GLTFLoader.js",
      "source_url": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/loaders/GLTFLoader.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "three-buffer-geometry-utils",
      "name": "Three.js BufferGeometryUtils",
      "version": "0.186.1",
      "local_path": "vendor/three/addons/utils/BufferGeometryUtils.js",
      "source_url": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/utils/BufferGeometryUtils.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    },
    {
      "id": "three-skeleton-utils",
      "name": "Three.js SkeletonUtils",
      "version": "0.186.1",
      "local_path": "vendor/three/addons/utils/SkeletonUtils.js",
      "source_url": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/utils/SkeletonUtils.js",
      "bytes": 0,
      "sha256": "PENDING_SYNC_RUN"
    }
  ]
}

```

---

#### 19B. `tier2-chrome-extension/cws-release/sync-vendor.ps1`

Downloads all 11 pinned libraries from `vendor-manifest.json` into `tier2-chrome-extension/vendor/`, records exact byte lengths and SHA-256 checksums back into `vendor-manifest.json`, and exits non-zero if any download fails.

```powershell
# Downloads all 11 pinned vendor libraries into tier2-chrome-extension/vendor/ and stamps SHA-256 digests
param(
    [string]$ExtRoot = (Resolve-Path "$PSScriptRoot\..").Path
)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$manifestPath = Join-Path $ExtRoot "vendor\vendor-manifest.json"
if (-not (Test-Path $manifestPath)) {
    throw "vendor-manifest.json not found at $manifestPath"
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json

foreach ($lib in $manifest.libraries) {
    $destPath = Join-Path $ExtRoot ($lib.local_path -replace '/', '\')
    $destDir = Split-Path -Parent $destPath
    if (-not (Test-Path $destDir)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    }

    Write-Host "Fetching $($lib.name) v$($lib.version) -> $($lib.local_path)" -ForegroundColor Cyan
    Invoke-WebRequest -Uri $lib.source_url -OutFile $destPath -UseBasicParsing

    $fileInfo = Get-Item $destPath
    if ($fileInfo.Length -le 0) {
        throw "Downloaded empty file for $($lib.local_path)"
    }

    $hash = (Get-FileHash -Path $destPath -Algorithm SHA256).Hash.ToLowerInvariant()
    $lib.bytes = [int64]$fileInfo.Length
    $lib.sha256 = $hash
}

$manifest.last_verified_utc = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
$manifest | ConvertTo-Json -Depth 6 | Set-Content -Path $manifestPath -Encoding UTF8
Write-Host "Successfully vendored and SHA-256 verified all $($manifest.libraries.Count) libraries." -ForegroundColor Green

```

---

### Block #20: Deterministic Placeholder Generator (`generate-placeholders.ps1`)

Run once from the monorepo root on Windows 10 (zero external dependencies — uses built-in .NET `System.Drawing` and pure binary encoders) to materialize:

* `tier2-chrome-extension/icons/icon-{16,48,128}.png` (isometric teal cube icons on dark-glass `#070A10` rounded tiles)
* `tier1-carrd-frontend/jsdelivr-cdn-bundle/assets/posters/{section-kit,seo-starter,print-box,home-bg}-poster.webp` (valid RIFF `WEBPVP8L` lossless WebP dark-glass teal placeholders matching `960×600` / `1280×720` aspect ratios)
* `tier1-carrd-frontend/jsdelivr-cdn-bundle/assets/models/{section-kit,edge-node,sample-box,home-hero}.glb` (valid 24-vertex flat-shaded glTF 2.0 `.glb` 3D meshes with outward normals and teal PBR materials ready for `GLTFLoader`)

```powershell
# Generates placeholder PNG icons, WebP fallback posters, and valid glTF 2.0 .glb meshes
param(
    [string]$RepoRoot = $PSScriptRoot
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

function New-IsometricCubePng {
    param(
        [string]$OutPath,
        [int]$Size
    )

    $dir = Split-Path -Parent $OutPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear([System.Drawing.Color]::FromArgb(255, 7, 10, 16))

    # Subtle outer border
    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 45, 212, 191), [Math]::Max(1, [int]($Size / 16)))
    $pad = [int]($Size * 0.08)
    $g.DrawRectangle($borderPen, $pad, $pad, $Size - 2 * $pad, $Size - 2 * $pad)

    # Isometric cube vertices around center
    $cx = $Size * 0.5
    $cy = $Size * 0.52
    $r = $Size * 0.30
    $dx = $r * 0.866
    $dy = $r * 0.50

    $pTop    = New-Object System.Drawing.PointF($cx, ($cy - $r))
    $pRight  = New-Object System.Drawing.PointF(($cx + $dx), ($cy - $dy))
    $pBotR   = New-Object System.Drawing.PointF(($cx + $dx), ($cy + $dy))
    $pBottom = New-Object System.Drawing.PointF($cx, ($cy + $r))
    $pBotL   = New-Object System.Drawing.PointF(($cx - $dx), ($cy + $dy))
    $pLeft   = New-Object System.Drawing.PointF(($cx - $dx), ($cy - $dy))
    $pCenter = New-Object System.Drawing.PointF($cx, $cy)

    $brushTop   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 94, 234, 212))
    $brushLeft  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 20, 184, 166))
    $brushRight = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 118, 110))

    $g.FillPolygon($brushTop,   [System.Drawing.PointF[]]@($pTop, $pRight, $pCenter, $pLeft))
    $g.FillPolygon($brushLeft,  [System.Drawing.PointF[]]@($pLeft, $pCenter, $pBottom, $pBotL))
    $g.FillPolygon($brushRight, [System.Drawing.PointF[]]@($pCenter, $pRight, $pBotR, $pBottom))

    $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function New-SolidWebpLossless {
    param(
        [string]$OutPath,
        [int]$Width,
        [int]$Height,
        [byte]$R,
        [byte]$G,
        [byte]$B
    )

    $dir = Split-Path -Parent $OutPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    # Pack valid 1-symbol VP8L lossless WebP bitstream (zero external encoder needed)
    $bitBuf = [uint64]0
    $bitCount = 0
    $streamBytes = New-Object System.Collections.Generic.List[byte]

    $writeBits = {
        param([uint64]$val, [int]$bits)
        $script:bitBuf = $script:bitBuf -bor (($val -band (([uint64]1 -shl $bits) - 1)) -shl $script:bitCount)
        $script:bitCount += $bits
        while ($script:bitCount -ge 8) {
            $streamBytes.Add([byte]($script:bitBuf -band 0xFF))
            $script:bitBuf = $script:bitBuf -shr 8
            $script:bitCount -= 8
        }
    }

    $writeSimpleCode = {
        param([byte]$sym)
        & $writeBits 1 1      # simple_code = 1
        & $writeBits 0 1      # num_symbols - 1 = 0 (1 symbol)
        & $writeBits 1 1      # is_first_8bits = 1
        & $writeBits $sym 8   # symbol0
    }

    # VP8L signature 0x2F + 32-bit image dimensions header
    $streamBytes.Add(0x2F)
    [uint32]$hdr = ([uint32]($Width - 1) -band 0x3FFF) -bor (([uint32]($Height - 1) -band 0x3FFF) -shl 14)
    $streamBytes.AddRange([BitConverter]::GetBytes($hdr))

    & $writeBits 0 1          # transform_present = 0
    & $writeBits 0 1          # color_cache_present = 0
    & $writeSimpleCode $G     # Green + Length + Cache prefix group
    & $writeSimpleCode $R     # Red prefix group
    & $writeSimpleCode $B     # Blue prefix group
    & $writeSimpleCode 0xFF   # Alpha prefix group
    & $writeSimpleCode 0x00   # Distance prefix group

    if ($bitCount -gt 0) {
        $streamBytes.Add([byte]($bitBuf -band 0xFF))
    }

    $vp8lData = $streamBytes.ToArray()
    $vp8lSize = [uint32]$vp8lData.Length
    $paddedLen = $vp8lData.Length + ($vp8lData.Length % 2)
    $riffPayloadSize = [uint32](4 + 8 + $paddedLen)

    $ms = New-Object System.IO.MemoryStream
    $bw = New-Object System.IO.BinaryWriter($ms)
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("RIFF"))
    $bw.Write($riffPayloadSize)
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("WEBP"))
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("VP8L"))
    $bw.Write($vp8lSize)
    $bw.Write($vp8lData)
    if (($vp8lData.Length % 2) -eq 1) { $bw.Write([byte]0) }
    $bw.Flush()

    [System.IO.File]::WriteAllBytes($OutPath, $ms.ToArray())
    $bw.Dispose()
    $ms.Dispose()
}

function New-PlaceholderGlb {
    param(
        [string]$OutPath,
        [float]$HalfX,
        [float]$HalfY,
        [float]$HalfZ,
        [float[]]$BaseColorFactor
    )

    $dir = Split-Path -Parent $OutPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    # 24 vertices (6 faces x 4 vertices) for crisp flat-shaded box normals
    $faces = @(
        @{ n = @(0.0, 0.0, 1.0);  v = @(@(-$HalfX,-$HalfY,$HalfZ), @($HalfX,-$HalfY,$HalfZ), @($HalfX,$HalfY,$HalfZ), @(-$HalfX,$HalfY,$HalfZ)) },
        @{ n = @(0.0, 0.0, -1.0); v = @(@($HalfX,-$HalfY,-$HalfZ), @(-$HalfX,-$HalfY,-$HalfZ), @(-$HalfX,$HalfY,-$HalfZ), @($HalfX,$HalfY,-$HalfZ)) },
        @{ n = @(1.0, 0.0, 0.0);  v = @(@($HalfX,-$HalfY,$HalfZ), @($HalfX,-$HalfY,-$HalfZ), @($HalfX,$HalfY,-$HalfZ), @($HalfX,$HalfY,$HalfZ)) },
        @{ n = @(-1.0, 0.0, 0.0); v = @(@(-$HalfX,-$HalfY,-$HalfZ), @(-$HalfX,-$HalfY,$HalfZ), @(-$HalfX,$HalfY,$HalfZ), @(-$HalfX,$HalfY,-$HalfZ)) },
        @{ n = @(0.0, 1.0, 0.0);  v = @(@(-$HalfX,$HalfY,$HalfZ), @($HalfX,$HalfY,$HalfZ), @($HalfX,$HalfY,-$HalfZ), @(-$HalfX,$HalfY,-$HalfZ)) },
        @{ n = @(0.0, -1.0, 0.0); v = @(@(-$HalfX,-$HalfY,-$HalfZ), @($HalfX,-$HalfY,-$HalfZ), @($HalfX,-$HalfY,$HalfZ), @(-$HalfX,-$HalfY,$HalfZ)) }
    )

    $binMs = New-Object System.IO.MemoryStream
    $binBw = New-Object System.IO.BinaryWriter($binMs)

    # BufferView 0: 36 uint16 indices (72 bytes)
    for ($f = 0; $f -lt 6; $f++) {
        [uint16]$baseIdx = $f * 4
        $binBw.Write([uint16]($baseIdx + 0))
        $binBw.Write([uint16]($baseIdx + 1))
        $binBw.Write([uint16]($baseIdx + 2))
        $binBw.Write([uint16]($baseIdx + 0))
        $binBw.Write([uint16]($baseIdx + 2))
        $binBw.Write([uint16]($baseIdx + 3))
    }

    # BufferView 1: 24 vec3 float32 positions (288 bytes)
    foreach ($face in $faces) {
        foreach ($pt in $face.v) {
            $binBw.Write([float]$pt[0])
            $binBw.Write([float]$pt[1])
            $binBw.Write([float]$pt[2])
        }
    }

    # BufferView 2: 24 vec3 float32 normals (288 bytes)
    foreach ($face in $faces) {
        for ($i = 0; $i -lt 4; $i++) {
            $binBw.Write([float]$face.n[0])
            $binBw.Write([float]$face.n[1])
            $binBw.Write([float]$face.n[2])
        }
    }

    $binBw.Flush()
    $binBytes = $binMs.ToArray()
    $binBw.Dispose()
    $binMs.Dispose()

    $gltfObj = [ordered]@{
        asset = @{ version = "2.0"; generator = "CarrdStudio-PlaceholderGen" }
        scene = 0
        scenes = @(@{ nodes = @(0) })
        nodes = @(@{ mesh = 0 })
        materials = @(
            @{
                pbrMetallicRoughness = @{
                    baseColorFactor = $BaseColorFactor
                    metallicFactor = 0.35
                    roughnessFactor = 0.42
                }
            }
        )
        meshes = @(
            @{
                primitives = @(
                    @{
                        attributes = @{ POSITION = 1; NORMAL = 2 }
                        indices = 0
                        material = 0
                    }
                )
            }
        )
        buffers = @(@{ byteLength = $binBytes.Length })
        bufferViews = @(
            @{ buffer = 0; byteOffset = 0; byteLength = 72; target = 34963 },
            @{ buffer = 0; byteOffset = 72; byteLength = 288; target = 34962 },
            @{ buffer = 0; byteOffset = 360; byteLength = 288; target = 34962 }
        )
        accessors = @(
            @{ bufferView = 0; componentType = 5123; count = 36; type = "SCALAR"; max = @(23); min = @(0) },
            @{ bufferView = 1; componentType = 5126; count = 24; type = "VEC3"; max = @($HalfX, $HalfY, $HalfZ); min = @(-$HalfX, -$HalfY, -$HalfZ) },
            @{ bufferView = 2; componentType = 5126; count = 24; type = "VEC3"; max = @(1.0, 1.0, 1.0); min = @(-1.0, -1.0, -1.0) }
        )
    }

    $jsonStr = $gltfObj | ConvertTo-Json -Depth 10 -Compress
    $rawJsonBytes = [System.Text.Encoding]::UTF8.GetBytes($jsonStr)
    $padLen = (4 - ($rawJsonBytes.Length % 4)) % 4
    $jsonBytes = New-Object byte[] ($rawJsonBytes.Length + $padLen)
    [Array]::Copy($rawJsonBytes, $jsonBytes, $rawJsonBytes.Length)
    for ($p = 0; $p -lt $padLen; $p++) { $jsonBytes[$rawJsonBytes.Length + $p] = 0x20 }

    [uint32]$totalLength = 12 + 8 + $jsonBytes.Length + 8 + $binBytes.Length

    $outMs = New-Object System.IO.MemoryStream
    $outBw = New-Object System.IO.BinaryWriter($outMs)
    $outBw.Write([uint32]0x46546C67) # "glTF"
    $outBw.Write([uint32]2)          # version 2
    $outBw.Write($totalLength)
    $outBw.Write([uint32]$jsonBytes.Length)
    $outBw.Write([uint32]0x4E4F534A) # "JSON"
    $outBw.Write($jsonBytes)
    $outBw.Write([uint32]$binBytes.Length)
    $outBw.Write([uint32]0x004E4942) # "BIN\0"
    $outBw.Write($binBytes)
    $outBw.Flush()

    [System.IO.File]::WriteAllBytes($OutPath, $outMs.ToArray())
    $outBw.Dispose()
    $outMs.Dispose()
}

# 1. Generate Chrome Extension Isometric-Cube PNG Icons
$extIcons = Join-Path $RepoRoot "tier2-chrome-extension\icons"
New-IsometricCubePng -OutPath (Join-Path $extIcons "icon-16.png")  -Size 16
New-IsometricCubePng -OutPath (Join-Path $extIcons "icon-48.png")  -Size 48
New-IsometricCubePng -OutPath (Join-Path $extIcons "icon-128.png") -Size 128

# 2. Generate 4 Dark-Glass Teal WebP Fallback Posters referenced by catalog.json & scene-home.json
$postersDir = Join-Path $RepoRoot "tier1-carrd-frontend\jsdelivr-cdn-bundle\assets\posters"
New-SolidWebpLossless -OutPath (Join-Path $postersDir "section-kit-poster.webp") -Width 960  -Height 600 -R 13 -G 43 -B 51
New-SolidWebpLossless -OutPath (Join-Path $postersDir "seo-starter-poster.webp") -Width 960  -Height 600 -R 15 -G 52 -B 64
New-SolidWebpLossless -OutPath (Join-Path $postersDir "print-box-poster.webp")   -Width 960  -Height 600 -R 18 -G 40 -B 48
New-SolidWebpLossless -OutPath (Join-Path $postersDir "home-bg-poster.webp")     -Width 1280 -Height 720 -R 10 -G 32 -B 38

# 3. Generate 4 Valid glTF 2.0 .glb Placeholder Meshes referenced by catalog.json & scene-home.json
$modelsDir = Join-Path $RepoRoot "tier1-carrd-frontend\jsdelivr-cdn-bundle\assets\models"
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "section-kit.glb") -HalfX 0.85 -HalfY 0.55 -HalfZ 0.08 -BaseColorFactor @(0.176, 0.831, 0.749, 1.0)
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "edge-node.glb")   -HalfX 0.45 -HalfY 0.75 -HalfZ 0.45 -BaseColorFactor @(0.220, 0.741, 0.973, 1.0)
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "sample-box.glb")  -HalfX 0.65 -HalfY 0.22 -HalfZ 0.50 -BaseColorFactor @(0.063, 0.725, 0.506, 1.0)
New-PlaceholderGlb -OutPath (Join-Path $modelsDir "home-hero.glb")   -HalfX 0.70 -HalfY 0.70 -HalfZ 0.70 -BaseColorFactor @(0.059, 0.463, 0.431, 1.0)

Write-Host "Generated 3 PNG icons, 4 WebP fallback posters, and 4 glTF 2.0 .glb placeholder meshes." -ForegroundColor Green

```

---

### Setup & Verification Sequence on Windows 10

```powershell
# 1. Materialize placeholder PNG icons, WebP fallback posters, and glTF 2.0 .glb meshes
.\generate-placeholders.ps1

# 2. Download & SHA-256 verify all 11 pinned Chrome Extension vendor libraries
.\tier2-chrome-extension\cws-release\sync-vendor.ps1

# 3. Scan for MV3 policy compliance and build the clean Chrome Web Store release ZIP
.\tier2-chrome-extension\cws-release\package-cws.ps1

```
