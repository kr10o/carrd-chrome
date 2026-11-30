// Carrd Publish Settings & 7 Standards-Only Root Site Files Helper
(function initCarrdPublishAssistant(global) {
  "use strict";

  const ROOT_FILE_TEMPLATES = {
    "robots.txt": `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /gallery\n\nSitemap: https://yourdomain.com/sitemap.xml`,
    "vcard.vcf": `BEGIN:VCARD\nVERSION:3.0\nN:Studio;Mock;;;\nFN:MOCK STUDIO d.o.o.\nORG:MOCK STUDIO d.o.o.\nADR;TYPE=WORK:;;Ulica Primjera 10;Koprivnica;;48000;Croatia\nEMAIL;TYPE=PREF,INTERNET:mock-orders@yourdomain.com\nURL:https://yourdomain.com\nEND:VCARD`,
    "humans.txt": `/* TEAM */\nStudio: MOCK STUDIO d.o.o. — Koprivnica, Croatia\n/* STACK */\nCarrd.co Pro Plus + Vue 3 + Three.js 0.186.1 + Workbox 7.4.1 + MV3 Chrome Extension`,
    "meta-tags": `robots=noindex, nofollow\ntheme-color=#07090d\ncolor-scheme=dark\nreferrer=strict-origin-when-cross-origin`,
    "redirects": `/revolut=https://revolut.me/mockstudio\n/eth=https://etherscan.io/address/0x71C7656EC7ab88b098defB751B7401B5f6d8976F\n/vcard=/vcard.vcf\n/llms=/llms.txt`,
    "checkout-runcode": `(function(){if(!window.CarrdReceiptStudio){failure("Loading receipt engine...");return;}window.CarrdReceiptStudio.handleCheckoutForm(form,{onSuccess:()=>success(),onFailure:(m)=>failure(m)});})();`
  };

  async function copyTemplateToClipboard(key) {
    const text = ROOT_FILE_TEMPLATES[key];
    if (!text) return false;
    await navigator.clipboard.writeText(text);
    return true;
  }

  global.CarrdPublishAssistant = {
    ROOT_FILE_TEMPLATES,
    copyTemplateToClipboard
  };
})(window);
