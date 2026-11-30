// 19-Component Visual Stack Builder with Repeat x N & JSON Presets
(function initCarrdBuildBlocks(global) {
  "use strict";

  const CARRD_COMPONENTS = [
    { id: "section", label: "Section Break", action: "add-section" },
    { id: "scrollpoint", label: "Scroll Point", action: "add-scrollpoint" },
    { id: "container", label: "Container", action: "add-container" },
    { id: "text", label: "Text", action: "add-text" },
    { id: "image", label: "Image", action: "add-image" },
    { id: "gallery", label: "Gallery", action: "add-gallery" },
    { id: "slideshow", label: "Slideshow", action: "add-slideshow" },
    { id: "video", label: "Video", action: "add-video" },
    { id: "audio", label: "Audio", action: "add-audio" },
    { id: "buttons", label: "Buttons", action: "add-buttons" },
    { id: "links", label: "Links", action: "add-links" },
    { id: "icons", label: "Icons", action: "add-icons" },
    { id: "list", label: "List", action: "add-list" },
    { id: "table", label: "Table", action: "add-table" },
    { id: "divider", label: "Divider", action: "add-divider" },
    { id: "form", label: "Form", action: "add-form" },
    { id: "timer", label: "Timer", action: "add-timer" },
    { id: "widget", label: "Widget", action: "add-widget" },
    { id: "embed", label: "Embed", action: "add-embed" }
  ];

  const DEFAULT_PRESETS = {
    "3D Storefront Shell": ["section", "container", "text", "embed", "form"],
    "Product Gallery Asset Pool": ["section", "text", "gallery"],
    "CRM Lead Capture Section": ["section", "container", "text", "form", "buttons"]
  };

  let abortRequested = false;

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function triggerCarrdAddComponent(compId) {
    const comp = CARRD_COMPONENTS.find((c) => c.id === compId);
    if (!comp) return false;

    // Open Carrd's "+ Add Element" toolbar button
    const addBtn =
      document.querySelector('[data-action="add"], .button.add, #toolbar [data-id="add"]') ||
      Array.from(document.querySelectorAll("button, a, li")).find((el) =>
        /^\+?\s*add\b/i.test((el.textContent || "").trim())
      );

    if (addBtn) {
      addBtn.click();
      await sleep(160);
    }

    const itemBtn =
      document.querySelector(`[data-action="${comp.action}"], [data-type="${comp.id}"]`) ||
      Array.from(document.querySelectorAll("#add-panel li, #add-panel button, .panel li")).find((el) =>
        new RegExp(`^${comp.label}$`, "i").test((el.textContent || "").trim())
      );

    if (itemBtn) {
      itemBtn.click();
      await sleep(220);
      return true;
    }
    return false;
  }

  async function executeStackBuild(stackIds, repeatCount = 1, onProgress) {
    abortRequested = false;
    const total = stackIds.length * repeatCount;
    let done = 0;

    for (let r = 0; r < repeatCount; r++) {
      for (const compId of stackIds) {
        if (abortRequested) {
          if (typeof onProgress === "function") onProgress(`Stopped at ${done}/${total}`);
          return;
        }
        done += 1;
        if (typeof onProgress === "function") onProgress(`Inserting ${compId} (${done}/${total})…`);
        await triggerCarrdAddComponent(compId);
      }
    }
    if (typeof onProgress === "function") onProgress(`Completed ${done} components.`);
  }

  function stopBuild() {
    abortRequested = true;
  }

  global.CarrdStudioBlocks = {
    CARRD_COMPONENTS,
    DEFAULT_PRESETS,
    executeStackBuild,
    stopBuild
  };
})(window);
