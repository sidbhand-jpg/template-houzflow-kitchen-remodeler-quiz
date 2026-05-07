/**
 * ============================================================
 *  QUIZ FUNNEL CONFIGURATION — Edit everything in this file
 * ============================================================
 *
 *  This is the single source of truth for your painting company's
 *  quiz funnel. Update the values below and the entire funnel
 *  (branding, colors, copy, webhook) will reflect your changes.
 */

const CONFIG = {

  // ----------------------------------------------------------
  //  BUSINESS IDENTITY
  // ----------------------------------------------------------
  businessName: "ProColor Painting Co.",
  tagline: "Premium Painting. Lasting Impressions.",
  phone: "(555) 012-3456",
  email: "hello@procolorpainting.com",
  website: "https://procolorpainting.com",

  // ----------------------------------------------------------
  //  LOGO
  //  logoUrl: URL or relative path to your logo image.
  //  logoAlt: Alt text for accessibility.
  //  logoHeight: Height of the logo in the header (px).
  //  If logoUrl is empty (""), the businessName text is shown.
  // ----------------------------------------------------------
  logoUrl: "",                       // e.g. "https://procolorpainting.com/logo.png"
  logoAlt: "ProColor Painting Co. Logo",
  logoHeight: 44,

  // ----------------------------------------------------------
  //  BRAND COLORS
  //  Use any valid CSS color: hex, rgb(), hsl(), etc.
  // ----------------------------------------------------------
  colors: {
    primary:        "#D4541A",   // Main CTA, progress bar, accents
    primaryDark:    "#AA3F10",   // Hover state for primary
    secondary:      "#1A2744",   // Header background, dark sections
    secondaryLight: "#243562",   // Lighter secondary for cards
    accent:         "#F5C842",   // Highlight, star ratings, badges
    background:     "#F7F4EF",   // Page background
    surface:        "#FFFFFF",   // Card / form surface
    textPrimary:    "#1A1A1A",   // Body text
    textSecondary:  "#5A5A5A",   // Captions, labels
    border:         "#E2DDD6",   // Input borders, dividers
    success:        "#2E7D32",   // Confirmation messages
    error:          "#C62828",   // Validation errors
  },

  // ----------------------------------------------------------
  //  TYPOGRAPHY
  //  Uses Google Fonts. Change to any Google Font names.
  // ----------------------------------------------------------
  fonts: {
    heading: "Playfair Display",   // Display / headings
    body:    "DM Sans",            // Body text, labels, CTAs
  },

  // ----------------------------------------------------------
  //  QUIZ CONTENT
  // ----------------------------------------------------------
  quiz: {
    // Shown at the very top of the funnel
    headline:    "Get Your Free Painting Estimate in 60 Seconds",
    subheadline: "Answer a few quick questions and we'll give you an instant ballpark — no obligation, no spam.",

    // Label shown on the final CTA button
    ctaLabel: "Get My Free Estimate →",

    // Shown on the results / thank-you screen
    thankYouHeadline: "You're all set! 🎉",
    thankYouMessage:  "One of our painting specialists will review your project and reach out within 1 business day with a detailed estimate.",

    // Social proof shown under the headline
    socialProof: {
      show: true,
      reviewCount: "500+",
      rating: "4.9",
      label: "5-star reviews on Google",
    },
  },

  // ----------------------------------------------------------
  //  LEAD FORM FIELDS
  //  Collected on the final step before submission.
  // ----------------------------------------------------------
  form: {
    fields: {
      name:    { show: true, required: true,  label: "Full Name",    placeholder: "Jane Smith" },
      email:   { show: true, required: true,  label: "Email",        placeholder: "jane@example.com" },
      phone:   { show: true, required: true,  label: "Phone Number", placeholder: "(555) 000-0000" },
      address: { show: true, required: false, label: "Project Address (optional)", placeholder: "123 Main St, City, State" },
    },
    // GDPR / consent text shown below the submit button
    consentText: "By submitting this form you agree to be contacted about your painting project. We never sell your data.",
  },

  // ----------------------------------------------------------
  //  WEBHOOK
  //  Replace WEBHOOK_URL_PLACEHOLDER with your actual endpoint.
  //  method: "POST" (recommended)
  //  headers: add any auth headers your endpoint needs
  // ----------------------------------------------------------
  webhook: {
    url:     "WEBHOOK_URL_PLACEHOLDER",   // 👈 Replace with your endpoint
    method:  "POST",
    headers: {
      "Content-Type": "application/json",
      // "Authorization": "Bearer YOUR_TOKEN",  // Uncomment if needed
    },
    // Fields sent alongside quiz answers in the payload
    includeMetadata: true,   // sends timestamp, page URL, referrer
  },

  // ----------------------------------------------------------
  //  QUIZ STEPS
  //  Each step has a question, icon, and array of options.
  //  id:    snake_case key — used as the field name in the webhook payload
  //  icon:  any emoji or leave "" for no icon
  //  type:  "single" (pick one) | "multi" (pick multiple)
  // ----------------------------------------------------------
  steps: [
    {
      id:       "project_type",
      question: "What type of painting project do you need?",
      icon:     "🏠",
      type:     "single",
      options: [
        { value: "interior",          label: "Interior Painting",       icon: "🛋️" },
        { value: "exterior",          label: "Exterior Painting",       icon: "🌤️" },
        { value: "interior_exterior", label: "Both Interior & Exterior", icon: "🏡" },
        { value: "commercial",        label: "Commercial / Office",     icon: "🏢" },
        { value: "cabinet",           label: "Cabinet Refinishing",     icon: "🚪" },
        { value: "deck_fence",        label: "Deck / Fence",            icon: "🌲" },
      ],
    },
    {
      id:       "property_size",
      question: "How big is the area you need painted?",
      icon:     "📐",
      type:     "single",
      options: [
        { value: "small",   label: "Small (1–2 rooms / < 500 sq ft)",      icon: "🔲" },
        { value: "medium",  label: "Medium (3–5 rooms / 500–1,500 sq ft)",  icon: "⬛" },
        { value: "large",   label: "Large (Whole house / 1,500–3,000 sq ft)", icon: "🟫" },
        { value: "xlarge",  label: "Extra Large (3,000+ sq ft)",             icon: "🏗️" },
        { value: "unsure",  label: "Not sure — I need help measuring",       icon: "❓" },
      ],
    },
    {
      id:       "surface_condition",
      question: "What's the current condition of the surfaces?",
      icon:     "🔍",
      type:     "single",
      options: [
        { value: "great",      label: "Great — just a colour change",    icon: "✅" },
        { value: "minor",      label: "Minor scuffs / small repairs needed", icon: "🔧" },
        { value: "significant", label: "Significant peeling or damage",  icon: "⚠️" },
        { value: "unsure",     label: "I'm not sure",                    icon: "🤔" },
      ],
    },
    {
      id:       "services_needed",
      question: "What additional services are you interested in?",
      icon:     "✨",
      type:     "multi",
      options: [
        { value: "color_consult",    label: "Color Consultation",    icon: "🎨" },
        { value: "pressure_wash",    label: "Pressure Washing",      icon: "💧" },
        { value: "drywall_repair",   label: "Drywall / Plaster Repair", icon: "🪣" },
        { value: "prime_coat",       label: "Primer Coat",           icon: "🖌️" },
        { value: "trim_doors",       label: "Trim & Doors",          icon: "🚪" },
        { value: "none",             label: "None — just painting",  icon: "✖️" },
      ],
    },
    {
      id:       "timeline",
      question: "When do you need the work completed?",
      icon:     "📅",
      type:     "single",
      options: [
        { value: "asap",          label: "As soon as possible",       icon: "⚡" },
        { value: "1_month",       label: "Within the next month",     icon: "📆" },
        { value: "1_3_months",    label: "1–3 months from now",       icon: "🗓️" },
        { value: "flexible",      label: "I'm flexible",              icon: "😌" },
        { value: "just_browsing", label: "Just getting quotes for now", icon: "👀" },
      ],
    },
    {
      id:       "budget",
      question: "What's your approximate budget for this project?",
      icon:     "💰",
      type:     "single",
      options: [
        { value: "under_1k",   label: "Under $1,000",       icon: "💵" },
        { value: "1k_3k",      label: "$1,000 – $3,000",    icon: "💵💵" },
        { value: "3k_7k",      label: "$3,000 – $7,000",    icon: "💵💵💵" },
        { value: "7k_plus",    label: "$7,000+",             icon: "💎" },
        { value: "unsure",     label: "I need a quote first", icon: "❓" },
      ],
    },
  ],

};

// Make available as ES module (for bundlers) and browser global
if (typeof module !== "undefined") module.exports = CONFIG;
if (typeof window !== "undefined") window.FUNNEL_CONFIG = CONFIG;
