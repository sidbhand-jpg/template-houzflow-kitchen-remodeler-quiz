# Painting Contractor Quiz Funnel

A config-driven lead generation quiz funnel for painting contractors. Two files, no build step, no dependencies — drop it anywhere and it works.

---

## What's in This Version

This funnel includes full Meta CAPI-ready tracking, attribution capture, hash-based step routing for Clarity funnel analytics, and A2P SMS compliance out of the box.

---

## Project Structure

```
├── index.html       # Quiz funnel — never needs editing between clients
└── CONFIG.js        # ← Only file you edit per client
```

---

## How It Works

```
User lands on dark hero page → clicks CTA → quiz starts → form submit
  → webhook (Make / GHL / Zapier)
  → Meta Pixel Lead event (browser, with eventID)
  → GHL workflow → Meta CAPI Lead event (server, same eventID = deduplication)
```

All business details, colours, copy, questions, tracking IDs, and the webhook URL live in `CONFIG.js`. The `index.html` reads from it at runtime and never needs to be touched between clients.

---

## Quick Start

### 1. Edit `CONFIG.js`

At minimum, replace these before deploying:

```js
businessName:  "Your Business Name",
phone:         "+1 (555) 000-0000",
businessHours: "Mon–Fri 8am–5pm",
webhookUrl:    "https://hook.eu1.make.com/YOUR_HOOK_ID",

// ⚠️ Tracking — must be set before launch
metaPixelId:   "YOUR_META_PIXEL_ID",    // 15–16 digit number from Meta Events Manager
clarityId:     "YOUR_CLARITY_ID",       // alphanumeric ID from clarity.microsoft.com
```

### 2. Deploy

Both files must be in the same folder.

**Cloudflare Pages** (recommended)
1. Push both files to a GitHub repo
2. Cloudflare dashboard → Pages → Connect to Git
3. Leave build settings blank (no build command, no output directory)
4. Deploy

**Netlify Drop** (instant — no account needed)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the folder in

**Local preview**
Open `index.html` in a browser, or use VS Code Live Server.

---

## Customising for a New Client

Only `CONFIG.js` changes between clients. Key sections:

```js
// ── BUSINESS INFO ──────────────────────────────────────────
businessName:  "ProPaint Co.",
phone:         "+1 (555) 123-4567",
businessHours: "Mon–Fri 7am–6pm, Sat 8am–2pm",
logoUrl:       "",           // URL to logo image, or "" for icon fallback

// ── LANDER SECTION ─────────────────────────────────────────
lander: {
  badge:        "Free Estimate — No Obligation",
  headline:     "Get a Free Painting Estimate in 60 Seconds",
  crewImageUrl: "https://yourdomain.com/crew.jpg",  // swap for real photo
  bulletPoints: ["✅ Licensed & insured", ...],
  ctaLabel:     "Get My Free Estimate →",
},

// ── TRACKING ───────────────────────────────────────────────
metaPixelId:   "1234567890123456",
clarityId:     "abc123xyz",

// ── COLORS ─────────────────────────────────────────────────
colors: {
  primary:          "#2563EB",   // buttons, highlights
  primaryDark:      "#1D4ED8",   // hover state
  landerGradFrom:   "#0F172A",   // dark hero gradient start
  landerGradTo:     "#1E3A5F",   // dark hero gradient end
  ...
},

// ── WEBHOOK ────────────────────────────────────────────────
webhookUrl: "https://hook.eu1.make.com/YOUR_HOOK_ID",
```

---

## Page Structure

This funnel has two distinct phases:

**Phase 1 — Lander (step 0)**
Full-viewport dark hero with crew photo, bullet trust points, and a single CTA button. No quiz visible yet — reduces bounce and builds trust before asking questions.

**Phase 2 — Quiz (steps 1–N)**
Slides in after the CTA click. Progress bar, back button, and animated step transitions. Ends on a contact form with ZIP code field.

---

## Tracking Setup

### Meta Pixel

1. Go to [Meta Events Manager](https://business.facebook.com/events_manager) → **Connect Data Sources** → **Web**
2. Create a new pixel — copy the **Pixel ID** (15–16 digits)
3. Paste into `CONFIG.metaPixelId`

The funnel fires these events automatically:

| Event | When | Notes |
|---|---|---|
| `PageView` | On page load | Standard |
| `FunnelStep` (custom) | On every step advance | Carries `step` label for granular reporting |
| `Lead` | On form submit | Includes `eventID` for CAPI deduplication |

### Microsoft Clarity

1. Go to [clarity.microsoft.com](https://clarity.microsoft.com) → **New Project**
2. Copy the **Project ID** from the setup snippet
3. Paste into `CONFIG.clarityId`

Each quiz step updates the URL hash so Clarity can track funnel drop-off. Hash slugs:

| Step | Hash |
|---|---|
| Lander | `#start` |
| Question 1 | `#step-1-service_type` |
| Question 2 | `#step-2-property_type` |
| Question 3 | `#step-3-scope` |
| Question 4 | `#step-4-timeline` |
| Question 5 | `#step-5-budget` |
| Contact form | `#contact` |
| Thank you | `#thank-you` |

Set up a Clarity funnel using these hashes to see exactly where leads drop off.

### Meta Conversions API (CAPI) via GHL

The browser fires `fbq('track', 'Lead')` with a unique `lead_event_id`. Your GHL workflow sends a matching CAPI event using the same ID as `event_id`. Meta uses this to deduplicate browser + server events and avoid double-counting.

See the CAPI handoff document for the full GHL workflow setup (custom fields, Lead / Schedule / Purchase workflows).

---

## Webhook Payload

The webhook sends a full `attribution` object alongside contact info and quiz answers:

```json
{
  "business": "ProPaint Co.",
  "submitted_at": "2025-01-15T10:30:00.000Z",
  "contact": {
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "5551234567",
    "zip": "90210"
  },
  "quiz_answers": {
    "service_type": "Interior",
    "property_type": "Single-family home",
    "scope": "3–5 rooms",
    "timeline": "Within 4–6 weeks",
    "budget": "$1,000 – $3,000"
  },
  "attribution": {
    "utm_source": "facebook",
    "utm_medium": "paid",
    "utm_campaign": "interior-painting-may",
    "utm_content": "",
    "utm_term": "",
    "ad_id": "120213456789",
    "adset_id": "987654321",
    "campaign_id": "111222333",
    "fbclid": "IwAR3abc...",
    "fbp": "fb.1.1234567890.987654321",
    "fbc": "fb.1.1234567890.IwAR3abc...",
    "source_url": "https://yourdomain.com/#contact",
    "user_agent": "Mozilla/5.0 ...",
    "lead_event_id": "evt_1705312200000_k9x2m3n"
  },
  "sms_consent": true
}
```

Map the `attribution.*` fields to your GHL custom fields in your Make scenario.

---

## A2P / SMS Compliance

The contact form includes a required opt-in checkbox. Copy is driven by `CONFIG.smsConsentText`:

```js
smsConsentText: "I agree to receive SMS messages from {businessName} about my estimate request. Message & data rates may apply. Reply STOP to unsubscribe or HELP for help.",
```

`{businessName}` is replaced at runtime. Keep **STOP** and **HELP** intact — required for 10DLC compliance.

A short disclosure line is also rendered in the footer automatically.

**You still need:** a Privacy Policy and Terms of Use page with dedicated SMS/10DLC sections. Link them via `CONFIG.footerLinks`.

---

## Make.com Setup

### 1. Create the webhook

1. In your Make scenario, add a **Webhooks → Custom webhook** module
2. Click **Add** → name it → copy the webhook URL
3. Paste into `CONFIG.js` → `webhookUrl`

### 2. Set to instant processing

In the webhook module settings, set trigger to **Immediately**.

### 3. Map attribution fields to GHL

After the webhook trigger, add a **GHL → Update Contact** module and map:

- `attribution.utm_source` → `utm_source` custom field
- `attribution.fbclid` → `fbclid` custom field
- `attribution.lead_event_id` → `lead_event_id` custom field
- *(repeat for all 14 attribution fields)*

### 4. Test with a real ad URL

Simulate a Facebook click using this format:

```
https://yourdomain.com?utm_source=facebook&utm_medium=paid&utm_campaign=TEST&ad_id=123456&fbclid=TESTCLID
```

Check the Make execution log — the `attribution` object should be fully populated.

---

## Lander Photo Tips

The crew photo is the most important conversion element on the lander. Guidelines:

- **Size:** 800×600px minimum, wider is fine (displays at 16:9 aspect ratio)
- **Subject:** Real crew members on a real job site — not stock photos
- **Quality:** Sharp, well-lit, professional but not overly corporate
- **Fallback:** If `crewImageUrl` is left blank, a placeholder renders automatically

```js
lander: {
  crewImageUrl: "https://yourdomain.com/crew-photo.jpg",
  crewImageAlt: "Our painting crew on the job",
}
```

---

## Question Types

Two layouts available via the `type` field:

**`image-grid`** — 2-column grid with photos and labels. Best for visual choices.
```js
{ type: "image-grid", options: [{ label: "Interior", emoji: "🛋️", image: "https://..." }] }
```

**`button-list`** — Full-width stacked buttons with emoji. Best for non-visual choices.
```js
{ type: "button-list", options: [{ label: "As soon as possible", emoji: "⚡" }] }
```

If `image` is blank (`""`), falls back to a large emoji placeholder automatically.

---

## Fonts

```js
headingFont: "Sora",    // any Google Fonts name
bodyFont:    "Inter",
```

Update these values in `CONFIG.js` — no other changes needed.

---

## Placeholders Checklist

Before going live, confirm all of these are set in `CONFIG.js`:

- [ ] `businessName`
- [ ] `phone`
- [ ] `businessHours`
- [ ] `logoUrl` — or leave blank for the default icon
- [ ] `tagline`
- [ ] `colors.primary` — client brand colour
- [ ] `colors.landerGradFrom` / `landerGradTo` — hero background gradient
- [ ] `lander.crewImageUrl` — real crew photo
- [ ] `lander.headline` — written for this client's audience
- [ ] `lander.bulletPoints` — client-specific trust signals
- [ ] `webhookUrl` — real Make / Zapier / GHL webhook URL
- [ ] `metaPixelId` — **15–16 digit Meta Pixel ID** ⚠️
- [ ] `clarityId` — **Clarity project ID** ⚠️
- [ ] `smsConsentText` — verify brand name token resolves correctly
- [ ] `thankYou.body` — personalised confirmation message
- [ ] `footerLinks` — real `/privacy` and `/terms` URLs

And in GHL (manual):
- [ ] 24 attribution custom fields created
- [ ] 3 CAPI workflows created and active (Lead, Schedule, Purchase)
- [ ] `test_event_code` removed from workflow payloads before production
