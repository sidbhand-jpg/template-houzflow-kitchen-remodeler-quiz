# 🎨 Painting Quiz Funnel

A mobile-first lead generation quiz funnel for painting contractors. Collects qualified leads through a 6-step quiz and sends them to your webhook (e.g. GoHighLevel, Zapier, Make, n8n).

**Live flow:** Hero page → 6-step quiz → Thank you page with Call Now button.

---

## 📁 File Structure

```
painting-funnel/
├── index.html        ← Main HTML (do not edit)
├── config.js         ← ✅ YOUR ONLY FILE TO EDIT
├── css/
│   └── styles.css    ← All styles (do not edit)
└── js/
    └── funnel.js     ← Quiz engine (do not edit)
```

---

## ⚡ Quick Start

1. **Clone or download** this repo
2. Open **`config.js`** and fill in your details (see below)
3. Deploy the folder to any static host (see [Deployment](#-deployment))
4. Done — your funnel is live ✅

---

## ⚙️ Configuration (`config.js`)

> **This is the only file you need to edit.** Everything — colors, copy, quiz questions, phone number, webhook — is controlled from here.

### Business Info
```js
businessName: "PaintPro",
logoUrl: "",          // URL to your logo image, or leave blank for emoji
```

### Integrations
```js
webhookUrl: "https://your-webhook-url.com/painting-leads",
redirectUrl: "",      // Optional: redirect after submit (leave blank to stay on thank-you)
```

The webhook receives a `POST` request with JSON:
```json
{
  "project_type": "Interior Painting",
  "area_size": "3–5 Rooms",
  "current_condition": "Good",
  "timeline": "Next Month",
  "budget": "$1,000 – $3,000",
  "name": "John Smith",
  "phone": "+15551234567",
  "email": "john@example.com",
  "zip": "90210",
  "submitted_at": "2026-05-07T10:30:00.000Z",
  "source": "https://yoursite.com/",
  "business": "PaintPro"
}
```

### Phone Number (Thank-You Page)
```js
phone: {
  display: "(555) 123-4567",          // Shown on the button
  tel: "+15551234567",                // Dialable format (include country code)
  businessHoursText: "Want to speak to someone right now? ...",
  businessHours: "Mon–Fri: 8am – 6pm  •  Sat: 9am – 3pm",
},
```

### Colors
```js
colors: {
  primary:     "#1E6BFF",   // Buttons, progress bar, links
  primaryDark: "#0F52D9",   // Button hover
  accent:      "#FF6B1E",   // Call Now button
  bg:          "#F0F4FF",   // Page background
  card:        "#ffffff",   // Card backgrounds
  text:        "#0D1B2A",   // Body text
  muted:       "#5A6A7E",   // Hints and labels
  border:      "#DDE3F0",   // Borders and dividers
},
```

### Hero Page
```js
hero: {
  badge:             "Local Discount Available",
  headline:          "See If Your Painting Project Qualifies For Our",
  headlineHighlight: "Local Discount",       // Shown in brand color
  sub:               "Answer 6 quick questions...",
  image:             "https://...",          // Hero photo URL
  ctaText:           "Start My Free Quote",
  disclaimer:        "Takes < 60 Seconds  •  Free Quote  •  No Obligation",
  trustBadges:       ["⭐ Top Rated", "🛡️ Licensed & Insured", "✅ 500+ Projects"],
},
```

### Quiz Steps
Each step has a `type`:
- **`"single"`** — clickable option cards that auto-advance on selection
- **`"contact"`** — name / phone / email / zip input fields

You can add, remove, or reorder steps freely. The progress bar updates automatically.

```js
quiz: [
  {
    id: "project_type",          // Used as the key in the webhook payload
    emoji: "🎨",
    question: "What type of painting project do you need?",
    hint: "Select the option that best describes your project.",
    type: "single",
    options: [
      { icon: "🏠", label: "Interior Painting", sub: "Rooms, ceilings, trim" },
      // ...
    ],
  },
  // ...
  {
    id: "contact",
    emoji: "📋",
    question: "Where should we send your quote?",
    hint: "We'll reach out within 24 hours — no spam, ever.",
    type: "contact",    // No options needed for contact step
  },
],
```

### Thank-You Page
```js
thankYou: {
  headline: "You're All Set! 🎉",
  sub: "We've received your details...",
  nextSteps: [
    "Our team reviews your project details",
    "We prepare a customized quote for you",
    "You receive a call or text within 24 hours",
  ],
},
```

---

## 🚀 Deployment

The funnel is pure HTML/CSS/JS — no build step required.

### GitHub Pages (free)
1. Push this folder to a GitHub repo
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)`
4. Your funnel is live at `https://yourusername.github.io/your-repo/`

### Netlify (free, drag & drop)
1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag the `painting-funnel/` folder onto the deploy zone
3. Done — live in seconds

### Vercel (free)
```bash
npm i -g vercel
cd painting-funnel
vercel
```

### Custom Domain
Point any static host or CDN to the `painting-funnel/` folder. No server-side code needed.

---

## 🔗 Webhook Integrations

| Platform | How to get your webhook URL |
|---|---|
| **GoHighLevel** | Automation → Add Trigger → Webhook → Copy URL |
| **Zapier** | Create Zap → Trigger: Webhooks by Zapier → Catch Hook |
| **Make (Integromat)** | Create scenario → Webhooks → Custom webhook |
| **n8n** | Add node → Webhook → Copy production URL |

---

## 🔧 Customizing Quiz Questions

To **add a step**, copy an existing step object in `config.js` and add it to the `quiz` array:
```js
{
  id: "preferred_color",
  emoji: "🎨",
  question: "Do you have colors in mind?",
  hint: "Just a rough idea is fine.",
  type: "single",
  options: [
    { icon: "✅", label: "Yes, I know what I want", sub: "" },
    { icon: "🤔", label: "Still deciding",           sub: "We can help!" },
    { icon: "❓", label: "No preference",             sub: "We'll guide you" },
  ],
},
```

To **remove a step**, delete its object from the array. The step count and progress bar update automatically.

---

## 📱 Browser Support

Works on all modern browsers (Chrome, Safari, Firefox, Edge) and mobile devices. No dependencies or build tools required.

---

## 📄 License

MIT — use freely for client projects.
