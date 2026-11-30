# Chrome Web Store Submission & Privacy Compliance Kit

## 1. Single Purpose Description (CWS Developer Dashboard)
> Carrd Studio Companion is a site-building, 3D asset optimization, and local order-receipt management companion exclusively for Carrd.co websites, enabling site owners to assemble Carrd blocks, edit Carrd Markdown, preview and optimize 3D `.glb` product models, and archive buyer-generated receipts into a local SQLite database.

## 2. Permission Justifications
- **`userScripts`:** Configures an isolated `USER_SCRIPT` world (`carrd-bridge-world`) and injects an on-demand operator SEO/3D inspection HUD onto the site owner's Carrd domain without exposing extension APIs to the host page.
- **`sidePanel`:** Displays a persistent companion drawer beside the Carrd editor or live storefront for quick receipt inbox monitoring and drop-box syncing.
- **`storage`:** Stores user-configured domain settings, API tokens (Cloudflare KV, GitHub PAT, Gemini API key), and temporary incoming receipt buffers locally in `chrome.storage.local`.
- **`alarms`:** Periodically checks the site owner's configured Cloudflare KV drop-box for newly submitted buyer receipts and contact inquiries while the browser is open.
- **`downloads`:** Automatically saves buyer-generated A4 PDF receipts to the user's local `Downloads/CarrdStudioReceipts/` folder when enabled.
- **`notifications`:** Alerts the site owner via native OS notifications when a new order receipt or contact inquiry arrives.
- **`activeTab` & `optional_host_permissions` (`https://*/*`):** Grants access to the site owner's custom domain only after explicit user consent in the Side Panel settings.

## 3. Privacy Policy & Mandatory Google API Limited Use Disclosure
**Data Handling Summary:**
- All order receipts, customer contact records, 3D models, and API credentials are stored locally on the user's device inside `chrome.storage.local`, IndexedDB (`sql.js` SQLite), and optional user-selected local backup folders.
- The extension developer operates no central analytics or tracking servers. Network requests are sent solely to user-configured endpoints: `carrd.co`, `api.cloudflare.com` (user's own KV namespace), `api.github.com` (user's own asset repository), `cdn.jsdelivr.net`, and `generativelanguage.googleapis.com` (only when the user explicitly clicks AI Autofill with their own API key).
- No user data is ever sold, transferred to data brokers, or used for advertising or creditworthiness.

**Mandatory Google API Disclosure:**
> The use of information received from Google APIs will adhere to the Chrome Web Store User Data Policy, including the Limited Use requirements.

## 4. Reviewer Test Instructions (Include in CWS Dashboard)
1. Install the extension and open `chrome://extensions/` → **Details** → enable **Allow User Scripts** (required in Chrome 138+ for `chrome.userScripts` API testing).
2. Click the extension toolbar icon to open the **Side Panel**, then click **Open Full Studio** to inspect the local SQLite Vault, 3D Product `.glb` viewport, Home 3D Background editor, and CRM Quote Link generator.
3. Open any Carrd editor page (`https://carrd.co/dashboard/`) to verify the collapsible **Carrd Studio Builder** dock (**Build Blocks**, **Click-to-Fill**, **HackMD Split Editor** via `Ctrl+Shift+M`, and **Root & Forms** templates).
4. Note: All payment identifiers bundled in default sample data (`HR1210010051863000160`, `@mockstudio`, `0x71C7656EC7ab88b098defB751B7401B5f6d8976F`) are non-transactional mock test strings for barcode/QR rendering verification.
