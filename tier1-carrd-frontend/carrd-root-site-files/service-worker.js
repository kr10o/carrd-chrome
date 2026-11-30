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
