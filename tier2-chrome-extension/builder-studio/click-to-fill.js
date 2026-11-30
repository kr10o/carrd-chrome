// Visual Click-to-Fill & Mark-and-Fill Field Engine for Carrd Properties Panel
(function initCarrdClickToFill(global) {
  "use strict";

  const INPUT_SELECTOR =
    '#properties-panel input[type="text"], #properties-panel input[type="url"], #properties-panel input[type="email"], #properties-panel textarea, #properties-panel .input-textarea-autosize, #publish-panel input[type="text"], #publish-panel textarea';

  let mode = "idle"; // "idle" | "queue" | "mark"
  let queueItems = [];
  let queueIndex = 0;
  let markedElements = [];
  let onStateChange = null;

  function notify() {
    if (typeof onStateChange === "function") {
      onStateChange({
        mode,
        queueIndex,
        queueTotal: queueItems.length,
        nextText: queueItems[queueIndex] || "",
        markedCount: markedElements.length
      });
    }
  }

  function writeValueIntoCarrdField(el, value) {
    const target = el.matches("input, textarea") ? el : el.querySelector("input, textarea") || el;
    if ("value" in target) {
      target.focus();
      target.value = value;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      target.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (target.isContentEditable) {
      target.focus();
      target.textContent = value;
      target.dispatchEvent(new Event("input", { bubbles: true }));
    }

    el.classList.add("csb-target-flashed");
    setTimeout(() => el.classList.remove("csb-target-flashed"), 550);
  }

  function handlePointerOver(e) {
    if (mode === "idle") return;
    const field = e.target.closest(INPUT_SELECTOR);
    if (field && !field.closest("#cs-builder-dock")) {
      field.classList.add("csb-target-hover");
    }
  }

  function handlePointerOut(e) {
    const field = e.target.closest(INPUT_SELECTOR);
    if (field) field.classList.remove("csb-target-hover");
  }

  function handleClickCapture(e) {
    if (mode === "idle") return;
    if (e.target.closest("#cs-builder-dock") || e.target.closest("#cs-hackmd-modal")) return;

    const field = e.target.closest(INPUT_SELECTOR);
    if (!field) return; // Allow normal canvas clicks to select elements in Carrd

    e.preventDefault();
    e.stopPropagation();

    if (mode === "queue") {
      if (queueIndex < queueItems.length) {
        writeValueIntoCarrdField(field, queueItems[queueIndex]);
        queueIndex += 1;
        if (queueIndex >= queueItems.length) {
          mode = "idle";
        }
        notify();
      }
    } else if (mode === "mark") {
      const existingIdx = markedElements.indexOf(field);
      if (existingIdx !== -1) {
        markedElements.splice(existingIdx, 1);
        field.classList.remove("csb-target-marked");
        field.removeAttribute("data-csb-mark");
      } else {
        markedElements.push(field);
        field.classList.add("csb-target-marked");
        field.setAttribute("data-csb-mark", `#${markedElements.length}`);
      }
      notify();
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Escape" && mode !== "idle") {
      stopAll();
    }
  }

  document.addEventListener("pointerover", handlePointerOver, true);
  document.addEventListener("pointerout", handlePointerOut, true);
  document.addEventListener("click", handleClickCapture, true);
  document.addEventListener("keydown", handleKeyDown, true);

  function startQueue(rawText) {
    const blocks = rawText.includes("\n---\n")
      ? rawText.split(/\n---\n/).map((s) => s.trim()).filter(Boolean)
      : rawText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

    queueItems = blocks;
    queueIndex = 0;
    mode = blocks.length > 0 ? "queue" : "idle";
    notify();
  }

  function toggleMarkMode() {
    mode = mode === "mark" ? "idle" : "mark";
    notify();
  }

  function fillMarkedFields(value) {
    for (const el of markedElements) {
      writeValueIntoCarrdField(el, value);
      el.classList.remove("csb-target-marked");
      el.removeAttribute("data-csb-mark");
    }
    markedElements = [];
    mode = "idle";
    notify();
  }

  function stopAll() {
    for (const el of markedElements) {
      el.classList.remove("csb-target-marked");
      el.removeAttribute("data-csb-mark");
    }
    markedElements = [];
    mode = "idle";
    notify();
  }

  global.CarrdClickToFill = {
    subscribe(fn) {
      onStateChange = fn;
      notify();
    },
    startQueue,
    toggleMarkMode,
    fillMarkedFields,
    stopAll
  };
})(window);
