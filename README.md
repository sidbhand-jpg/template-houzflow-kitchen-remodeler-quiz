# 🖌️ Painting Company Quiz Funnel

A **prospective-funnel style quiz** for painting companies — built with vanilla HTML/CSS/JS, zero dependencies, and fully configurable via a single `config.js` file.

Inspired by tools like **ClickFunnels**, **Typeform**, and **Bucket.io**, this funnel walks prospects through a multi-step quiz, collects their contact info, and sends everything to a webhook of your choice (Zapier, Make, GoHighLevel, custom API, etc.).

---

## 📁 Project Structure

```
painting-quiz-funnel/
├── index.html        ← The entire quiz funnel (single-page)
├── config.js         ← ✏️  ALL your customisation lives here
└── README.md
```

---

## ⚡ Quick Start

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR_USERNAME/painting-quiz-funnel.git
   cd painting-quiz-funnel
   ```

2. **Open `config.js`** and fill in your details:
   - Business name, phone, logo URL
   - Brand colors
   - Webhook URL
   - Quiz questions & options

3. **Open `index.html`** in a browser — it works with zero build tools.

4. **Deploy** to any static host (see Deployment section below).

---

## ✏️ Configuration Reference (`config.js`)

Everything is controlled from `config.js`. No need to touch `index.html`.

### Business Identity
```js
businessName: "ProColor Painting Co.",
tagline:      "Premium Painting. Lasting Impressions.",
phone:        "(555) 012-3456",
email:        "hello@procolorpainting.com",
website:      "https://procolorpainting.com",
```

### Logo
```js
logoUrl:    "",   // URL or relative path. Leave "" to show businessName text instead.
logoAlt:    "ProColor Painting Co. Logo",
logoHeight: 44,   // height in pixels
```

### Colors
```js
colors: {
  primary:       "#D4541A",   // Main buttons, progress bar
  primaryDark:   "#AA3F10",   // Hover states
  secondary:     "#1A2744",   // Header background
  accent:        "#F5C842",   // Star ratings, badges
  background:    "#F7F4EF",   // Page background
  // ... (see config.js for all options)
}
```

### Webhook
```js
webhook: {
  url:    "YOUR_WEBHOOK_URL_HERE",   // Replace with Zapier / Make / GHL / custom
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    // "Authorization": "Bearer YOUR_TOKEN",  // uncomment if needed
  },
  includeMetadata: true,   // sends timestamp, page URL, referrer
}
```

### Quiz Steps
Add, remove, or reorder steps freely:
```js
steps: [
  {
    id:       "project_type",          // Used as the key in webhook payload
    question: "What type of project?",
    icon:     "🏠",
    type:     "single",                // "single" = pick one | "multi" = pick many
    options: [
      { value: "interior", label: "Interior Painting", icon: "🛋️" },
      // ...
    ],
  },
  // ...
]
```

### Lead Form Fields
Toggle fields on/off and set required/optional:
```js
form: {
  fields: {
    name:    { show: true, required: true,  label: "Full Name",    placeholder: "Jane Smith" },
    email:   { show: true, required: true,  label: "Email",        placeholder: "jane@example.com" },
    phone:   { show: true, required: true,  label: "Phone Number", placeholder: "(555) 000-0000" },
    address: { show: true, required: false, label: "Project Address (optional)", placeholder: "123 Main St" },
  },
  consentText: "By submitting this form you agree to be contacted...",
}
```

---

## 📦 Webhook Payload

On submission the funnel POSTs JSON to your webhook:

```json
{
  "source":   "quiz_funnel",
  "business": "ProColor Painting Co.",
  "answers": {
    "project_type":     "interior",
    "property_size":    "medium",
    "surface_condition":"minor",
    "services_needed":  ["color_consult", "trim_doors"],
    "timeline":         "1_month",
    "budget":           "3k_7k"
  },
  "contact": {
    "name":    "Jane Smith",
    "email":   "jane@example.com",
    "phone":   "(555) 123-4567",
    "address": "123 Main St, Springfield"
  },
  "meta": {
    "timestamp": "2025-08-14T10:23:45.123Z",
    "pageUrl":   "https://procolorpainting.com/estimate",
    "referrer":  "https://google.com"
  }
}
```

> **Dev mode:** If `webhook.url` is still `"WEBHOOK_URL_PLACEHOLDER"`, the funnel will skip the network call, log the payload to the browser console, and show the thank-you screen — so you can test the full flow without a real endpoint.

---

## 🌐 Deployment

### Netlify (recommended — free)
```bash
# Drag-and-drop the folder at app.netlify.com/drop
# OR use Netlify CLI:
npx netlify-cli deploy --prod --dir .
```

### Vercel
```bash
npx vercel --prod
```

### GitHub Pages
1. Push to GitHub
2. Go to **Settings → Pages → Source: main branch / root**
3. Your funnel will be live at `https://YOUR_USERNAME.github.io/painting-quiz-funnel/`

### Any web host / cPanel
Upload `index.html` and `config.js` to your `public_html` folder. Done.

---

## 🔗 Webhook Integrations

| Platform | How to get the URL |
|---|---|
| **Zapier** | Create a Zap → Trigger: Webhooks by Zapier → Catch Hook → copy URL |
| **Make (Integromat)** | Create a scenario → Webhooks module → Custom Webhook → copy URL |
| **GoHighLevel** | Settings → Integrations → Webhooks → Add Webhook |
| **n8n** | Add Webhook node → copy the test/production URL |
| **Custom API** | Any POST endpoint that accepts JSON |

---

## 🎨 Customisation Tips

- **Change fonts**: Update `fonts.heading` and `fonts.body` in `config.js` to any [Google Fonts](https://fonts.google.com) name.
- **Add/remove quiz steps**: Edit the `steps` array in `config.js`.
- **Change the number of form fields**: Toggle `show: false` for any field you don't need.
- **A/B test headlines**: Swap `quiz.headline` and `quiz.subheadline` in `config.js`.
- **Multi-language**: Replace all string values in `config.js` with your translated copy.

---

## 📋 Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No polyfills needed — uses only `fetch`, `async/await`, and CSS custom properties, all baseline-supported since 2017.

---

## 📄 License

MIT — free for commercial and personal use.
