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
