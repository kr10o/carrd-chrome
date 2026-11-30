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
