// Fullscreen HackMD Split-Pane Workspace Tuned to Carrd's Custom Markdown Subset
(function initCarrdHackMdEditor(global) {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Faithful Carrd Text Markdown renderer (does NOT render false # headings or | tables)
  function renderCarrdMarkdown(raw) {
    let html = escapeHtml(raw);

    // Non-breaking space \s
    html = html.replace(/\\s/g, "&nbsp;");

    // Inline color: [text]{#ff5500} or [text]{red}
    html = html.replace(/\[([^\]]+)\]\{([#a-zA-Z0-9(),.% -]+)\}/g, (_, txt, color) => {
      const safeColor = color.replace(/[^#a-zA-Z0-9(),.% -]/g, "");
      return `<span style="color:${safeColor}">${txt}</span>`;
    });

    // Links: [label](https://...)
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // Bold **text** & Italic *text*
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");

    // Carrd Underline __text__
    html = html.replace(/__([^_]+)__/g, "<u>$1</u>");

    // Carrd Highlight ==text==
    html = html.replace(/==([^=]+)==/g, "<mark>$1</mark>");

    // Carrd Spoiler ||text||
    html = html.replace(/\|\|([^|]+)\|\|/g, '<span class="csh-spoiler" title="Click to reveal">$1</span>');

    // Carrd Subscript ~sub~ & Superscript ^sup^
    html = html.replace(/~([^~]+)~/g, "<sub>$1</sub>");
    html = html.replace(/\^([^^]+)\^/g, "<sup>$1</sup>");

    // Inline code `code`
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Paragraphs & line breaks
    html = html
      .split(/\n{2,}/)
      .map((para) => `<p>${para.replace(/\n/g, "<br />")}</p>`)
      .join("");

    return global.DOMPurify ? global.DOMPurify.sanitize(html) : html;
  }

  function findActiveMarkdownTextarea() {
    const candidates = Array.from(document.querySelectorAll("#properties-panel textarea"));
    return candidates.find(
      (ta) => ta.name !== "code" && !ta.closest(".field-code") && ta.offsetParent !== null
    );
  }

  function openFullscreenWorkspace(targetTextarea) {
    const ta = targetTextarea || findActiveMarkdownTextarea();
    if (!ta) {
      alert("Select a Text element in Carrd first so its Markdown box is visible in the sidebar.");
      return;
    }

    if (document.getElementById("cs-hackmd-modal")) return;

    const modal = document.createElement("div");
    modal.id = "cs-hackmd-modal";

    const bar = document.createElement("div");
    bar.className = "csh-bar";

    const label = document.createElement("strong");
    label.style.color = "#5eead4";
    label.textContent = "Carrd HackMD Split Editor — Live Two-Way Sync (__underline__, ==highlight==, [text]{#color}, ||spoiler||, ~sub~, ^sup^)";

    const closeBtn = document.createElement("button");
    closeBtn.className = "csb-btn";
    closeBtn.textContent = "Done & Close (Esc)";

    bar.append(label, closeBtn);

    const split = document.createElement("div");
    split.className = "csh-split";

    const editor = document.createElement("textarea");
    editor.className = "csh-editor";
    editor.value = ta.value;

    const preview = document.createElement("div");
    preview.className = "csh-preview";
    preview.innerHTML = renderCarrdMarkdown(editor.value);

    preview.addEventListener("click", (e) => {
      if (e.target.classList.contains("csh-spoiler")) {
        e.target.classList.toggle("is-revealed");
      }
    });

    editor.addEventListener("input", () => {
      preview.innerHTML = renderCarrdMarkdown(editor.value);
      ta.value = editor.value;
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      ta.dispatchEvent(new Event("change", { bubbles: true }));
    });

    function close() {
      document.removeEventListener("keydown", onEsc);
      modal.remove();
    }

    function onEsc(e) {
      if (e.key === "Escape") close();
    }

    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", onEsc);

    split.append(editor, preview);
    modal.append(bar, split);
    document.body.appendChild(modal);
    editor.focus();
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "m") {
      e.preventDefault();
      openFullscreenWorkspace();
    }
  });

  global.CarrdHackMdEditor = {
    openFullscreenWorkspace,
    renderCarrdMarkdown
  };
})(window);
