// ============================================================
// FUNNEL CONFIG — Edit everything here. Touch nothing else.
// ============================================================

const CONFIG = {

  // ----------------------------------------------------------
  // A/B TEST IDENTIFIER — DO NOT CHANGE
  // ----------------------------------------------------------
  abVariant: "v2",

  // --- BUSINESS INFO ---
  businessName: "BrushWorks Pro",
  tagline: "Professional Painting · Interior & Exterior",
  serviceArea: "Serving Austin & Surrounding Areas",
  phone: "+1 (512) 555-0144",
  businessHours: "Mon – Fri, 7am – 5pm",
  email: "hello@brushworkspro.com",

  // --- LOGO ---
  // Use a full URL to your logo image, or leave as "" to show text logo
  logoUrl: "",
  logoAlt: "BrushWorks Pro Logo",

  // --- BRAND COLORS ---
  colors: {
    primary: "#2563EB",       // Bold blue — clean, trustworthy, trade-feel
    primaryDark: "#1D4ED8",
    primaryLight: "#3B82F6",
    dark: "#0F172A",
    body: "#475569",
    muted: "#94A3B8",
    bg: "#F8FAFC",
    white: "#FFFFFF",
    border: "#E2E8F0",
    successGreen: "#16A34A",
  },

  // --- FONTS ---
  fonts: {
    heading: "Syne",      // Geometric, confident, modern trade feel
    body: "Epilogue",     // Clean, readable, slightly characterful
  },

  // --- PROGRESS BAR ---
  showProgressBar: true,
  progressBarLabel: true,

  // --- WEBHOOK ---
  webhookUrl: "https://hooks.zapier.com/hooks/catch/YOUR_HOOK_ID/YOUR_KEY/",

  // --- TRACKING ---
  tracking: {
    clarityId: "YOUR_CLARITY_ID",
    gtmId: "GTM-XXXXXX",
    metaPixelId: "YOUR_META_PIXEL_ID",
    hashRouting: true,
    stepNames: [
      "hero",
      "project-type",
      "rooms-or-surfaces",
      "paint-condition",
      "finish-preference",
      "timeline",
      "contact-form",
      "thank-you",
    ],
  },

  // --- THANK YOU PAGE ---
  thankYou: {
    headline: "Quote request received — we'll be in touch!",
    subtext: "One of our painting specialists will review your project details and reach out within 1 business day with a personalised estimate.",
    callToAction: "Want to talk through your project now?",
    callButtonLabel: "📞 Call Us Now",
  },

  // --- INTRO / HERO ---
  hero: {
    eyebrow: "Free Estimate · No Obligation",
    headline: "Get a Free Painting Quote in 60 Seconds",
    subtext: "Tell us about your project and we'll send you a detailed estimate — no surprise fees, no sales pressure.",
    ctaLabel: "Get My Free Estimate →",
    trustBadges: [
      "⭐ 4.8/5 from 300+ reviews",
      "✅ Licensed, Bonded & Insured",
      "🎨 15+ Years Experience",
    ],
  },

  // --- QUIZ QUESTIONS ---
  questions: [
    {
      id: 1,
      type: "image-select",
      question: "What kind of painting project is this?",
      options: [
        { label: "Interior",                  emoji: "🛋️", img: "" },
        { label: "Exterior",                  emoji: "🏡",  img: "" },
        { label: "Interior & Exterior",       emoji: "🏠",  img: "" },
        { label: "Commercial",                emoji: "🏢",  img: "" },
      ],
    },
    {
      id: 2,
      type: "button-select",
      question: "How many rooms or surfaces need painting?",
      options: [
        { label: "1 – 2 rooms / small area",    emoji: "🚪" },
        { label: "3 – 5 rooms / medium area",   emoji: "🏠" },
        { label: "Whole home or full exterior",  emoji: "🏡" },
        { label: "Not sure yet",                 emoji: "🤔" },
      ],
    },
    {
      id: 3,
      type: "button-select",
      question: "What's the current condition of the surfaces?",
      options: [
        { label: "Freshly built or bare",        emoji: "✨" },
        { label: "Good — just needs a refresh",  emoji: "👍" },
        { label: "Some peeling or minor damage", emoji: "🔧" },
        { label: "Heavy damage or stains",       emoji: "⚠️" },
      ],
    },
    {
      id: 4,
      type: "image-select",
      question: "What finish are you after?",
      options: [
        { label: "Flat / Matte",           emoji: "🤍", img: "" },
        { label: "Eggshell / Satin",       emoji: "🌿", img: "" },
        { label: "Semi-Gloss",             emoji: "✨", img: "" },
        { label: "Not sure — advise me",   emoji: "💬", img: "" },
      ],
    },
    {
      id: 5,
      type: "button-select",
      question: "When do you need this done?",
      options: [
        { label: "ASAP",               emoji: "⚡" },
        { label: "Within 2 – 4 weeks", emoji: "📅" },
        { label: "1 – 3 months",       emoji: "🗓️" },
        { label: "Just getting quotes", emoji: "🔍" },
      ],
    },
  ],

  // --- CONTACT FORM ---
  form: {
    headline: "Almost there — where should we send your estimate? 🎨",
    subLabel: "We'll review your answers and send a detailed quote within 1 business day.",
    fields: [
      { id: "name",    label: "Full Name",    type: "text",  placeholder: "Jane Smith",              required: true  },
      { id: "email",   label: "Email",        type: "email", placeholder: "jane@example.com",        required: true  },
      { id: "phone",   label: "Phone Number", type: "tel",   placeholder: "(512) 555-0100",          required: true  },
      { id: "address", label: "Property Address (optional)", type: "text", placeholder: "123 Oak St, Austin TX", required: false },
    ],
    privacyText: "We respect your privacy. No spam — ever.",
    submitLabel: "Send Me My Free Estimate →",
  },

};
