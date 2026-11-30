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
