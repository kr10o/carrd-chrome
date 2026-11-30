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
