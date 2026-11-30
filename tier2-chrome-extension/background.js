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
