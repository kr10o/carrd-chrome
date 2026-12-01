/* dist/carrd-checkout-guard.js
 * Buildless Web API Checkout Guard for Carrd.co Pro Plus
 * Repo: https://github.com/kr10o/carrd-chrome.git
 * jsDelivr: https://cdn.jsdelivr.net/gh/kr10o/carrd-chrome@v1.0.0/dist/carrd-checkout-guard.js
 */
(function initCarrdCheckoutGuardGlobal(global) {
  "use strict";

  if (global.CarrdCheckoutGuard && global.CarrdCheckoutGuard.__initialized) {
    return;
  }

  var DEFAULT_FORM_ID = "checkout";
  var DEFAULT_MESSAGES = {
    pending: "Processing your order. Please keep this page open...",
    blockedNav: "Checkout is still processing. Please wait a moment before leaving this page.",
    success: "Order submitted successfully. Your receipt is ready.",
    error: "Checkout could not be completed. Please check your cart and fields."
  };

  var elementsDescriptor = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, "elements");
  var elementsGetter = elementsDescriptor && elementsDescriptor.get;

  function getReservedFormKeys() {
    var reserved = new Set();
    var proto = HTMLFormElement.prototype;
    while (proto && proto !== Object.prototype) {
      Object.getOwnPropertyNames(proto).forEach(function (key) {
        reserved.add(key);
      });
      proto = Object.getPrototypeOf(proto);
    }
    return reserved;
  }

  function auditFormShadowing(form) {
    if (!(form instanceof HTMLFormElement)) {
      throw new TypeError("CarrdCheckoutGuard.auditFormShadowing expects an HTMLFormElement.");
    }

    var reserved = getReservedFormKeys();
    var rawControls = elementsGetter ? elementsGetter.call(form) : form.elements;
    var controls = Array.prototype.slice.call(rawControls || []);
    var collisions = [];

    controls.forEach(function (el, index) {
      var name = el.getAttribute("name");
      var id = el.getAttribute("id");

      if (name && reserved.has(name)) {
        collisions.push({
          index: index,
          tag: el.tagName.toLowerCase(),
          type: el.type || "",
          attribute: "name",
          value: name,
          shadows: "HTMLFormElement." + name
        });
      }

      if (id && reserved.has(id)) {
        collisions.push({
          index: index,
          tag: el.tagName.toLowerCase(),
          type: el.type || "",
          attribute: "id",
          value: id,
          shadows: "HTMLFormElement." + id
        });
      }
    });

    return {
      formId: form.getAttribute("id") || "(no id)",
      controlCount: controls.length,
      hasCollisions: collisions.length > 0,
      collisions: collisions
    };
  }

  function extractCleanFormData(form) {
    if (!(form instanceof HTMLFormElement)) {
      throw new TypeError("CarrdCheckoutGuard.extractCleanFormData expects an HTMLFormElement.");
    }

    var fd = new FormData(form);
    var payload = {};

    fd.forEach(function (rawValue, key) {
      var value = rawValue instanceof File
        ? { name: rawValue.name, size: rawValue.size, type: rawValue.type }
        : String(rawValue).trim();

      if (Object.prototype.hasOwnProperty.call(payload, key)) {
        if (!Array.isArray(payload[key])) {
          payload[key] = [payload[key]];
        }
        payload[key].push(value);
      } else {
        payload[key] = value;
      }
    });

    return payload;
  }

  function safeResetForm(form) {
    if (form instanceof HTMLFormElement) {
      HTMLFormElement.prototype.reset.call(form);
    }
  }

  function boot() {
    var host = document.getElementById("carrd-checkout-live");
    var politeEl = document.getElementById("ccg-status-polite");
    var alertEl = document.getElementById("ccg-status-alert");
    var formId = (host && host.getAttribute("data-form-id")) || DEFAULT_FORM_ID;

    function getForm() {
      var el = document.getElementById(formId);
      return el instanceof HTMLFormElement ? el : null;
    }

    function isPending() {
      var form = getForm();
      return Boolean(form && form.dataset.checkoutStatus === "pending");
    }

    function announce(mode, message) {
      if (!host || !politeEl || !alertEl) return;

      host.dataset.state = mode || "idle";
      politeEl.textContent = "";
      alertEl.textContent = "";

      if (!message) return;

      var target = mode === "error" ? alertEl : politeEl;
      global.requestAnimationFrame(function () {
        target.textContent = String(message);
      });
    }

    function clearStatus() {
      announce("idle", "");
    }

    function handleBeforeUnload(event) {
      if (!isPending()) return;
      event.preventDefault();
      event.returnValue = "";
    }

    function syncBeforeUnload() {
      if (isPending()) {
        global.addEventListener("beforeunload", handleBeforeUnload);
      } else {
        global.removeEventListener("beforeunload", handleBeforeUnload);
      }
    }

    // 1. Navigation API guard (Chromium / WHATWG #navigate)
    if ("navigation" in global && global.navigation && typeof global.navigation.addEventListener === "function") {
      global.navigation.addEventListener("navigate", function (event) {
        if (!isPending()) return;
        if (event.downloadRequest || !event.cancelable) return;

        event.preventDefault();
        announce("pending", DEFAULT_MESSAGES.blockedNav);
      });
    }

    // 2. Capture-phase link click fallback (Firefox / Safari)
    document.addEventListener("click", function (event) {
      if (!isPending()) return;
      var anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      event.preventDefault();
      announce("pending", DEFAULT_MESSAGES.blockedNav);
    }, true);

    // 3. Observe data-checkout-status transitions on #checkout
    var boundForm = getForm();
    if (boundForm && typeof MutationObserver === "function") {
      var observer = new MutationObserver(function () {
        syncBeforeUnload();
        if (boundForm.dataset.checkoutStatus === "pending") {
          announce("pending", DEFAULT_MESSAGES.pending);
        }
      });
      observer.observe(boundForm, {
        attributes: true,
        attributeFilter: ["data-checkout-status"]
      });
    }

    // 4. Listen for bubbling CustomEvents from Carrd Form Run Code slots
    document.addEventListener("carrd:checkout-pending", function (event) {
      var detail = event.detail || {};
      syncBeforeUnload();
      announce("pending", detail.message || DEFAULT_MESSAGES.pending);
    });

    document.addEventListener("carrd:checkout-success", function (event) {
      var detail = event.detail || {};
      syncBeforeUnload();
      announce("success", detail.message || DEFAULT_MESSAGES.success);
    });

    document.addEventListener("carrd:checkout-failure", function (event) {
      if (host && politeEl && alertEl) {
        event.preventDefault();
      }
      var detail = event.detail || {};
      syncBeforeUnload();
      announce("error", detail.message || DEFAULT_MESSAGES.error);
    });

    global.CarrdCheckoutGuard = {
      __initialized: true,
      formId: formId,
      announce: announce,
      clearStatus: clearStatus,
      isPending: isPending,
      safeResetForm: safeResetForm,
      auditFormShadowing: auditFormShadowing,
      extractCleanFormData: extractCleanFormData
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})(window);