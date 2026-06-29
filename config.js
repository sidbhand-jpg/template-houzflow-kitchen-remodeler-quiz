// ============================================================
//  PAINTING CONTRACTOR QUIZ FUNNEL — CONFIG
//  Edit everything here. Never touch index.html between clients.
// ============================================================

window.CONFIG = {

  // ── BUSINESS INFO ─────────────────────────────────────────
  businessName:  "ProPaint Co.",
  tagline:       "Professional Painting Services",
  phone:         "+1 (555) 123-4567",
  businessHours: "Mon–Fri 7am–6pm, Sat 8am–2pm",

  // Logo: URL or relative path. Leave "" to show text + icon fallback.
  logoUrl: "",
  logoAlt: "ProPaint Co. Logo",

  // ── COLORS ───────────────────────────────────────────────
  colors: {
    primary:      "#2563EB",   // main accent — buttons, highlights
    primaryDark:  "#1D4ED8",   // hover state
    primaryLight: "#3B82F6",   // lighter accent
    bg:           "#FFFFFF",   // page background
    surface:      "#F8FAFC",   // card / input background
    text:         "#0F172A",   // body text
    textMuted:    "#64748B",   // secondary text
    border:       "#E2E8F0",   // borders / dividers
    success:      "#16A34A",   // thank-you checkmark
    // Lander gradient — two stops for the hero section background
    landerGradFrom: "#0F172A",
    landerGradTo:   "#1E3A5F",
  },

  // ── FONTS ────────────────────────────────────────────────
  headingFont: "Sora",
  bodyFont:    "Inter",

  // ── LANDER SECTION ───────────────────────────────────────
  // Shown before the quiz starts — full-page offer + crew photo + CTA
  lander: {
    badge:        "Free Estimate — No Obligation",
    headline:     "Get a Free Painting Estimate in 60 Seconds",
    subheadline:  "Interior, exterior, or commercial — we handle it all. Tell us about your project and we'll get back to you with a no-obligation quote, fast.",
    bulletPoints: [
      "✅ Licensed & insured crew",
      "✅ Same-day estimates available",
      "✅ Clean job sites, every time",
    ],
    ctaLabel:     "Get My Free Estimate →",
    // Crew photo — swap for a real image URL before going live
    // Recommended size: 800×600px or wider, good quality
    crewImageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    crewImageAlt: "Professional painting crew on the job",
    // Small trust line under the button
    trustNote:    "Join 500+ homeowners & businesses we've served",
  },

  // ── QUIZ QUESTIONS ───────────────────────────────────────
  // type: "image-grid" | "button-list"
  // image-grid: 2-column grid with photos — best for visual choices
  // button-list: stacked full-width buttons — best for non-visual choices
  questions: [
    {
      id:       "service_type",
      progress: "Question 1 of 5",
      question: "What type of painting do you need?",
      type:     "image-grid",
      options: [
        { label: "Interior",   emoji: "🛋️", image: "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=400&q=80" },
        { label: "Exterior",   emoji: "🏡", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80" },
        { label: "Commercial", emoji: "🏢", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
        { label: "Both Int. & Ext.", emoji: "🏘️", image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=80" },
      ],
    },
    {
      id:       "property_type",
      progress: "Question 2 of 5",
      question: "What best describes your property?",
      type:     "button-list",
      options: [
        { label: "Single-family home",  emoji: "🏠" },
        { label: "Condo / townhouse",   emoji: "🏙️" },
        { label: "Multi-unit building", emoji: "🏗️" },
        { label: "Commercial space",    emoji: "🏢" },
      ],
    },
    {
      id:       "scope",
      progress: "Question 3 of 5",
      question: "How many rooms or areas need painting?",
      type:     "button-list",
      options: [
        { label: "1–2 rooms",          emoji: "🚪" },
        { label: "3–5 rooms",          emoji: "🏠" },
        { label: "Whole house / unit",  emoji: "🏡" },
        { label: "Full commercial job", emoji: "🏢" },
      ],
    },
    {
      id:       "timeline",
      progress: "Question 4 of 5",
      question: "When are you looking to get started?",
      type:     "button-list",
      options: [
        { label: "As soon as possible",  emoji: "⚡" },
        { label: "Within 4–6 weeks",     emoji: "🗓️" },
        { label: "Within 3–6 months",    emoji: "📆" },
        { label: "Just getting quotes",  emoji: "👀" },
      ],
    },
    {
      id:       "budget",
      progress: "Question 5 of 5",
      question: "What's your approximate budget?",
      type:     "button-list",
      options: [
        { label: "Under $1,000",        emoji: "💰" },
        { label: "$1,000 – $3,000",     emoji: "💵" },
        { label: "$3,000 – $7,500",     emoji: "💳" },
        { label: "$7,500+",             emoji: "🏦" },
      ],
    },
  ],

  // ── FORM / CONTACT STEP ──────────────────────────────────
  form: {
    eyebrow:  "Almost done! 🎉",
    headline: "Where should we send your free estimate?",
    subtext:  "We'll review your project details and reach out within 1 business day.",
    // Zip code is collected separately — always shown, always required
    zipPlaceholder: "ZIP / Postal code",
    fields: [
      { name: "name",  placeholder: "First & last name", type: "text",  required: true },
      { name: "email", placeholder: "Email address",      type: "email", required: true },
      { name: "phone", placeholder: "Phone number",       type: "tel",   required: true },
    ],
    ctaLabel:    "Send My Free Estimate →",
    privacyText: "We respect your privacy. No spam, ever.",
  },

  // ── THANK YOU PAGE ───────────────────────────────────────
  thankYou: {
    headline:   "You're all set! 🙌",
    body:       "We've received your request and will be in touch within 1 business day with your personalised painting estimate.",
    callPrompt: "Prefer to talk now? Call us during business hours:",
    callLabel:  "Call Us Now",
  },

  // ── TRACKING ─────────────────────────────────────────────
  // ⚠️  REPLACE BOTH VALUES BEFORE GOING LIVE — never ship with placeholders
  clarityId:   "YOUR_CLARITY_ID",    // clarity.microsoft.com → your project ID
  metaPixelId: "YOUR_META_PIXEL_ID", // Meta Events Manager → your pixel ID (15–16 digits)

  // ── SMS / A2P COMPLIANCE ─────────────────────────────────
  // Required opt-in checkbox on the contact form.
  // Keep STOP and HELP keywords intact — required for 10DLC compliance.
  smsConsentText: "I agree to receive SMS messages from {businessName} about my estimate request. Message & data rates may apply. Reply STOP to unsubscribe or HELP for help.",

  // ── WEBHOOK ──────────────────────────────────────────────
  webhookUrl: "https://hook.eu1.make.com/YOUR_HOOK_ID",

  // ── FOOTER ───────────────────────────────────────────────
  footerLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use",   href: "/terms" },
  ],
};
