# Painters Quiz Funnel — A/B Test Setup

## Folder structure

```
ab-test/
├── index.html          ← Root router (deploy to mydomain.com/)
├── v1/                 ← Houzflow template  (mydomain.com/v1/)
│   ├── index.html
│   ├── config.js       ← Edit this to customise V1
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── funnel.js
└── v2/                 ← BrushWorks custom funnel (mydomain.com/v2/)
    ├── index.html
    └── config.js       ← Edit this to customise V2
```

---

## Before you deploy — edit both config files

Open `v1/config.js` and `v2/config.js` and update:

| Field | What to paste |
|---|---|
| `businessName` | Your business name |
| `webhookUrl` | Your Zapier / GHL / Make webhook URL |
| `phone.tel` | Dialable number e.g. `+15125550144` |
| `phone.display` | Display number e.g. `(512) 555-0144` |
| `tracking.clarityId` | From clarity.microsoft.com |
| `tracking.gtmId` | From tagmanager.google.com |
| `tracking.metaPixelId` | From Meta Events Manager |
| `logoUrl` | Full URL to your logo image (or leave blank) |

---

## Deploying to Netlify (recommended — free)

1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
2. Drag the entire `ab-test/` folder into the Netlify drop zone
3. Netlify gives you a URL like `https://your-site.netlify.app`
4. Add your custom domain under **Site settings → Domain management**
5. Done — `mydomain.com` hits the router, users land on `/v1/` or `/v2/`

### Netlify `_redirects` file (optional — cleaner URLs)
If you want `mydomain.com/v1` to work without a trailing slash, create
a file at `ab-test/_redirects` with:
```
/v1   /v1/   301
/v2   /v2/   301
```

---

## Deploying to Vercel

1. Push the `ab-test/` folder to a GitHub repo
2. Import at [vercel.com](https://vercel.com) → set **Root Directory** to `ab-test`
3. Add your domain in Vercel project settings

---

## Changing the traffic split

In `ab-test/index.html`, find:
```js
var SPLIT_RATIO = 0.5;
```
Change to your preferred ratio:
- `0.5` = 50% V1, 50% V2 (default)
- `0.7` = 70% V1, 30% V2
- `0.1` = 10% V1, 90% V2

Users who have already been assigned a variant won't be reassigned
(stored in `localStorage`). Clear your browser storage to test both.

---

## Reading results in GA4

Every event includes `ab_variant: "v1"` or `"v2"`.

**To compare conversion rates:**
1. GA4 → Explore → Blank exploration
2. Dimensions: `Event name`, `ab_variant` (custom dimension — register it first)
3. Metrics: `Event count`, `Conversions`
4. Filter: Event name = `funnel_form_submitted`

**To register `ab_variant` as a custom dimension in GA4:**
- Admin → Custom definitions → Create custom dimension
- Scope: Event | Parameter name: `ab_variant`

**Key events to compare between variants:**
| Event | Meaning |
|---|---|
| `funnel_step_viewed` | User saw a step |
| `funnel_answer_selected` | User answered a question |
| `funnel_form_submitted` | User completed the form (primary KPI) |
| `ab_variant_assigned` | Router assigned a variant (total reach) |

---

## Reading results in Microsoft Clarity

1. Clarity → **Recordings** → Filter by custom tag `ab_variant = v1` vs `v2`
2. Compare session recordings side by side
3. Clarity → **Heatmaps** → filter by URL `/v1/` vs `/v2/`
4. Clarity → **Funnels** → create two funnels with URL path filters

---

## Webhook payload

Both variants send the same JSON structure to your webhook:

```json
{
  "business":     "BrushWorks Pro",
  "ab_variant":   "v1",
  "source":       "https://mydomain.com/v1/",
  "submitted_at": "2025-05-09T10:23:00.000Z",
  "name":         "Jane Smith",
  "email":        "jane@example.com",
  "phone":        "(512) 555-0100",
  "project_type": "Interior Painting",
  "area_size":    "3–5 Rooms",
  ...
}
```

Tag your CRM with `ab_variant` to track which funnel generated each lead
and ultimately which one converts to a booked job.
