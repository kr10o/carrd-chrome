// Carrd Builder Studio Dock Controller
(function mountCarrdBuilderStudio() {
  "use strict";
  if (document.getElementById("cs-builder-dock")) return;

  const dock = document.createElement("aside");
  dock.id = "cs-builder-dock";

  let activeTab = "blocks";
  let collapsed = false;
  let selectedStack = ["section", "container", "text", "embed"];
  let repeatCount = 1;
  let buildStatus = "Ready";
  let fillState = { mode: "idle", queueIndex: 0, queueTotal: 0, nextText: "", markedCount: 0 };
  let copyFeedback = "";

  function render() {
    dock.className = collapsed ? "is-collapsed" : "";
    dock.innerHTML = "";

    // Header
    const head = document.createElement("div");
    head.className = "csb-head";
    const title = document.createElement("span");
    title.className = "csb-title";
    title.textContent = collapsed ? "Carrd Studio" : "Carrd Studio Builder (MV3)";

    const headBtns = document.createElement("div");
    headBtns.style.cssText = "display:flex;gap:6px;";

    const hackBtn = document.createElement("button");
    hackBtn.className = "csb-btn is-secondary";
    hackBtn.textContent = "HackMD (Ctrl+Shift+M)";
    hackBtn.title = "Open fullscreen Carrd Markdown editor";
    hackBtn.addEventListener("click", () => window.CarrdHackMdEditor?.openFullscreenWorkspace());

    const toggleBtn = document.createElement("button");
    toggleBtn.className = "csb-btn is-secondary";
    toggleBtn.textContent = collapsed ? "Expand" : "−";
    toggleBtn.addEventListener("click", () => {
      collapsed = !collapsed;
      render();
    });

    if (!collapsed) headBtns.appendChild(hackBtn);
    headBtns.appendChild(toggleBtn);
    head.append(title, headBtns);
    dock.appendChild(head);

    if (collapsed) return;

    // Tabs
    const tabs = document.createElement("div");
    tabs.className = "csb-tabs";
    const tabDefs = [
      ["blocks", "Build Blocks"],
      ["fill", "Click-to-Fill"],
      ["publish", "Root & Forms"],
      ["vault", "Full Studio"]
    ];
    for (const [id, label] of tabDefs) {
      const btn = document.createElement("button");
      btn.className = `csb-tab ${activeTab === id ? "is-active" : ""}`;
      btn.textContent = label;
      btn.addEventListener("click", () => {
        activeTab = id;
        render();
      });
      tabs.appendChild(btn);
    }
    dock.appendChild(tabs);

    const body = document.createElement("div");
    body.className = "csb-body";

    if (activeTab === "blocks") {
      // Preset selector
      const presetRow = document.createElement("div");
      presetRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
      for (const [presetName, items] of Object.entries(window.CarrdStudioBlocks.DEFAULT_PRESETS)) {
        const pBtn = document.createElement("button");
        pBtn.className = "csb-chip";
        pBtn.textContent = `Preset: ${presetName}`;
        pBtn.addEventListener("click", () => {
          selectedStack = [...items];
          render();
        });
        presetRow.appendChild(pBtn);
      }
      body.appendChild(presetRow);

      // 19 Component Chips
      const chipWrap = document.createElement("div");
      chipWrap.className = "csb-chips";
      for (const comp of window.CarrdStudioBlocks.CARRD_COMPONENTS) {
        const cBtn = document.createElement("button");
        cBtn.className = "csb-chip";
        cBtn.textContent = `+ ${comp.label}`;
        cBtn.addEventListener("click", () => {
          selectedStack.push(comp.id);
          render();
        });
        chipWrap.appendChild(cBtn);
      }
      body.appendChild(chipWrap);

      // Current stack list
      const stackBox = document.createElement("div");
      stackBox.style.cssText = "display:grid;gap:4px;";
      selectedStack.forEach((id, idx) => {
        const row = document.createElement("div");
        row.className = "csb-stack-item";
        const span = document.createElement("span");
        span.textContent = `${idx + 1}. ${id}`;
        const rm = document.createElement("button");
        rm.className = "csb-btn is-danger";
        rm.style.padding = "2px 7px";
        rm.textContent = "×";
        rm.addEventListener("click", () => {
          selectedStack.splice(idx, 1);
          render();
        });
        row.append(span, rm);
        stackBox.appendChild(row);
      });
      body.appendChild(stackBox);

      // Repeat x N & Build Controls
      const ctrlRow = document.createElement("div");
      ctrlRow.style.cssText = "display:flex;align-items:center;gap:8px;";
      const repInput = document.createElement("input");
      repInput.type = "number";
      repInput.min = "1";
      repInput.max = "20";
      repInput.value = String(repeatCount);
      repInput.className = "csb-input";
      repInput.style.width = "70px";
      repInput.addEventListener("change", () => {
        repeatCount = Math.max(1, Math.min(20, Number(repInput.value || 1)));
      });

      const buildBtn = document.createElement("button");
      buildBtn.className = "csb-btn";
      buildBtn.style.flex = "1";
      buildBtn.textContent = `Build on Page (×${repeatCount})`;
      buildBtn.addEventListener("click", () => {
        window.CarrdStudioBlocks.executeStackBuild(selectedStack, repeatCount, (msg) => {
          buildStatus = msg;
          statusLine.textContent = buildStatus;
        });
      });

      const stopBtn = document.createElement("button");
      stopBtn.className = "csb-btn is-danger";
      stopBtn.textContent = "Stop";
      stopBtn.addEventListener("click", () => window.CarrdStudioBlocks.stopBuild());

      ctrlRow.append(repInput, buildBtn, stopBtn);
      body.appendChild(ctrlRow);

      const statusLine = document.createElement("div");
      statusLine.style.color = "#94a3b8";
      statusLine.textContent = buildStatus;
      body.appendChild(statusLine);
    } else if (activeTab === "fill") {
      const ta = document.createElement("textarea");
      ta.className = "csb-textarea";
      ta.placeholder = "Paste copy lines (or separate multi-line blocks with ---)…";
      body.appendChild(ta);

      const btnRow = document.createElement("div");
      btnRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";

      const startQ = document.createElement("button");
      startQ.className = "csb-btn";
      startQ.textContent = "Start Click-to-Fill";
      startQ.addEventListener("click", () => window.CarrdClickToFill.startQueue(ta.value));

      const markBtn = document.createElement("button");
      markBtn.className = "csb-btn is-secondary";
      markBtn.textContent = fillState.mode === "mark" ? "Exit Mark Mode" : "Mark Fields (#1,#2)";
      markBtn.addEventListener("click", () => window.CarrdClickToFill.toggleMarkMode());

      const stopBtn = document.createElement("button");
      stopBtn.className = "csb-btn is-danger";
      stopBtn.textContent = "Esc / Clear";
      stopBtn.addEventListener("click", () => window.CarrdClickToFill.stopAll());

      btnRow.append(startQ, markBtn, stopBtn);
      body.appendChild(btnRow);

      if (fillState.markedCount > 0) {
        const markInput = document.createElement("input");
        markInput.className = "csb-input";
        markInput.placeholder = `Value for ${fillState.markedCount} marked fields…`;
        const fillMarkedBtn = document.createElement("button");
        fillMarkedBtn.className = "csb-btn";
        fillMarkedBtn.textContent = `Fill ${fillState.markedCount} Marked Fields`;
        fillMarkedBtn.addEventListener("click", () => window.CarrdClickToFill.fillMarkedFields(markInput.value));
        body.append(markInput, fillMarkedBtn);
      }

      const info = document.createElement("div");
      info.style.color = "#5eead4";
      info.textContent =
        fillState.mode === "queue"
          ? `Click target input for item ${fillState.queueIndex + 1}/${fillState.queueTotal}: "${fillState.nextText.slice(0, 42)}"`
          : fillState.mode === "mark"
            ? `Mark Mode active: click sidebar inputs to tag (${fillState.markedCount} marked).`
            : "Idle — paste lines and click Start Click-to-Fill.";
      body.appendChild(info);
    } else if (activeTab === "publish") {
      const keys = [
        ["checkout-runcode", "Copy #checkout Run Code JS"],
        ["meta-tags", "Copy Publish -> Meta Tags"],
        ["redirects", "Copy Publish -> 301 Redirects"],
        ["robots.txt", "Copy /robots.txt Root File"],
        ["vcard.vcf", "Copy /vcard.vcf Root File"],
        ["humans.txt", "Copy /humans.txt Root File"]
      ];
      for (const [k, label] of keys) {
        const btn = document.createElement("button");
        btn.className = "csb-btn is-secondary";
        btn.style.textAlign = "left";
        btn.textContent = label;
        btn.addEventListener("click", async () => {
          await window.CarrdPublishAssistant.copyTemplateToClipboard(k);
          copyFeedback = `Copied "${label}" to clipboard!`;
          render();
        });
        body.appendChild(btn);
      }
      if (copyFeedback) {
        const fb = document.createElement("div");
        fb.style.color = "#5eead4";
        fb.textContent = copyFeedback;
        body.appendChild(fb);
      }
    } else if (activeTab === "vault") {
      const p = document.createElement("p");
      p.style.cssText = "margin:0;color:#cbd5e1;";
      p.textContent =
        "Open the Full-Tab Studio to inspect client receipts, verify Ed25519 signatures, optimize .glb 3D models & WebP fallback posters, and compile data/*.json for GitHub/jsDelivr.";
      const openBtn = document.createElement("button");
      openBtn.className = "csb-btn";
      openBtn.textContent = "Launch Full-Tab Studio & SQLite Vault ↗";
      openBtn.addEventListener("click", () => {
        (globalThis.browser ?? globalThis.chrome).runtime.sendMessage({ type: "EXT_OPEN_FULL_STUDIO" });
      });
      body.append(p, openBtn);
    }

    dock.appendChild(body);
  }

  window.CarrdClickToFill.subscribe((state) => {
    fillState = state;
    render();
  });

  document.body.appendChild(dock);
  render();
})();
