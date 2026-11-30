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
