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
