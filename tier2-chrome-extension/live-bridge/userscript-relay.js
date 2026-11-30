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
