// Paste inside Carrd Form (ID: checkout) -> Type: Custom -> Run Code
// Omit synchronous return so Carrd waits for async success() / failure()
(function runCarrdCheckout() {
  if (!window.CarrdReceiptStudio || typeof window.CarrdReceiptStudio.handleCheckoutForm !== "function") {
    failure("Storefront receipt engine is still loading. Please retry in a moment.");
    return;
  }

  window.CarrdReceiptStudio.handleCheckoutForm(form, {
    onSuccess: function () {
      success();
    },
    onFailure: function (errMsg) {
      failure(errMsg || "Checkout could not be completed. Please check your cart and fields.");
    }
  });
})();
