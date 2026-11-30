# Carrd CRM Lead & Quote Form Specification (Zero Custom JS)

1. Element ID (Advanced -> Settings -> ID): `crmlead`
2. Form -> Type: `Custom` -> `Send to URL`
3. Method: `AJAX` (Format: `JSON`)
4. URL: `https://yourdomain.com/api/drop`
5. Custom Headers: NONE (never place secrets or API keys in Carrd form headers)
6. Anti-Spam & Attribution:
   - Enable `Cloudflare Turnstile`
   - Enable `Collect UTM parameters`
   - Enable `Export variables`
   - Enable `Return endpoint responses`
7. Fields (use exact IDs for nested JSON payload):
   - `kind`        -> Type: Hidden, Default Value: `lead`
   - `lead.name`   -> Type: Text (Required), Default Value: `{{url.name}}`
   - `lead.email`  -> Type: Email (Required), Default Value: `{{url.email}}`
   - `lead.phone`  -> Type: Phone (Optional), Default Value: `{{url.phone}}`
   - `lead.topic`  -> Type: Select (`Custom Quote`, `3D Product Inquiry`, `Order Support`)
   - `lead.message`-> Type: Text Area (Required)
   - `lead.ref`    -> Type: Hidden, Default Value: `{{url.ref|direct}}`
   - `lead.locale` -> Type: Hidden, Default Value: `{{url.lang|hr}}`
8. On Success -> Display message (native Carrd variable expansion):
   `Thank you, {{crmlead.lead.name|Guest}}! Ticket #{{crmlead_response.ticket_id}} was logged on {{client.fulldate}} at {{client.time}}. Expected reply: {{crmlead_response.eta|24h}}.`
9. On Failure -> Display message:
   `Could not reach the studio drop-box. Your inquiry has been queued offline if PWA sync is active, or email us directly.`
