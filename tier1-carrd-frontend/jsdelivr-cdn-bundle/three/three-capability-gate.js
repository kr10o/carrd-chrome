// Three.js Capability Gate & Bounded WebGL Context Pool
const MAX_ACTIVE_CONTEXTS = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 2 : 4;
const activeControllers = new Set();
let webglSupportedCache = null;

export function isWebGLAvailable() {
  if (webglSupportedCache !== null) return webglSupportedCache;
  try {
    const canvas = document.createElement("canvas");
    webglSupportedCache = Boolean(
      window.WebGL2RenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    webglSupportedCache = false;
  }
  return webglSupportedCache;
}

export function shouldAutoUpgrade3D() {
  if (!isWebGLAvailable()) return false;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g")) {
    return false;
  }
  return true;
}

export function claimContextSlot(controller) {
  if (activeControllers.has(controller)) return;
  while (activeControllers.size >= MAX_ACTIVE_CONTEXTS) {
    const oldest = activeControllers.values().next().value;
    if (!oldest) break;
    activeControllers.delete(oldest);
    if (typeof oldest.dispose === "function") {
      try {
        oldest.dispose();
      } catch {
        // Ignore cleanup errors on evicted context
      }
    }
  }
  activeControllers.add(controller);
}

export function releaseContextSlot(controller) {
  activeControllers.delete(controller);
}

export function observeElementVisibility(el, onVisible, rootMargin = "160px") {
  if (!("IntersectionObserver" in window)) {
    onVisible();
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          io.disconnect();
          onVisible();
          break;
        }
      }
    },
    { rootMargin }
  );
  io.observe(el);
  return () => io.disconnect();
}
