/**
 * ============================================================
 *  FUNNEL CONFIGURATION — Edit this file to customize everything
 *  This is the ONLY file you need to touch.
 * ============================================================
 */

const CONFIG = {

  // ----------------------------------------------------------
  // BUSINESS INFO
  // ----------------------------------------------------------
  businessName: "PaintPro",
  logoUrl: "",                        // Image URL e.g. "https://yourdomain.com/logo.png"
                                      // Leave blank to show the default paint emoji icon

  // ----------------------------------------------------------
  // INTEGRATIONS
  // ----------------------------------------------------------
  webhookUrl: "https://your-webhook-url.com/painting-leads",  // ← REPLACE with your webhook
  redirectUrl: "",                    // Optional: page to redirect to after submission
                                      // Leave blank to stay on thank-you screen

  // ----------------------------------------------------------
  // PHONE (shown on thank-you page)
  // ----------------------------------------------------------
  phone: {
    display:          "(555) 123-4567",     // Text shown on the Call Now button
    tel:              "+15551234567",        // Dialable — no spaces, include country code
    businessHoursText: "Want to speak to someone right now? Call us during business hours.",
    businessHours:    "Mon–Fri: 8am – 6pm  •  Sat: 9am – 3pm",
  },

  // ----------------------------------------------------------
  // COLORS
  // ----------------------------------------------------------
  colors: {
    primary:     "#1E6BFF",   // Buttons, progress bar, links
    primaryDark: "#0F52D9",   // Button hover state
    accent:      "#FF6B1E",   // Call Now button color
    bg:          "#F0F4FF",   // Page background
    card:        "#ffffff",   // Cards and input backgrounds
    text:        "#0D1B2A",   // Primary text
    muted:       "#5A6A7E",   // Hints, labels, secondary text
    border:      "#DDE3F0",   // Card borders and dividers
  },

  // ----------------------------------------------------------
  // HERO PAGE
  // ----------------------------------------------------------
  hero: {
    badge:             "Local Discount Available",
    headline:          "See If Your Painting Project Qualifies For Our",
    headlineHighlight: "Local Discount",
    sub:               "Answer 6 quick questions in under 60 seconds and get a fast, discounted quote.",
    image:             "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80",
    ctaText:           "Start My Free Quote",
    disclaimer:        "Takes < 60 Seconds  •  Free Quote  •  No Obligation",
    trustBadges: [
      "⭐ Top Rated",
      "🛡️ Licensed & Insured",
      "✅ 500+ Projects",
    ],
  },

  // ----------------------------------------------------------
  // QUIZ STEPS
  // type: "single"   → radio-style option cards (auto-advances on selection)
  // type: "contact"  → name / phone / email / zip input fields
  // You can add, remove, or reorder steps freely.
  // ----------------------------------------------------------
  quiz: [
    {
      id: "project_type",
      emoji: "🎨",
      question: "What type of painting project do you need?",
      hint: "Select the option that best describes your project.",
      type: "single",
      options: [
        { icon: "🏠", label: "Interior Painting",   sub: "Rooms, ceilings, trim" },
        { icon: "🏡", label: "Exterior Painting",   sub: "Siding, shutters, deck" },
        { icon: "🚪", label: "Cabinet Painting",    sub: "Kitchen or bathroom cabinets" },
        { icon: "🏢", label: "Commercial Painting", sub: "Office or commercial space" },
      ],
    },
    {
      id: "area_size",
      emoji: "📐",
      question: "What's the approximate area size?",
      hint: "This helps us estimate the scope and cost.",
      type: "single",
      options: [
        { icon: "🛏️", label: "1–2 Rooms",         sub: "Up to 500 sq ft" },
        { icon: "🏠", label: "3–5 Rooms",          sub: "500–1,200 sq ft" },
        { icon: "🏘️", label: "Whole House",        sub: "1,200–2,500 sq ft" },
        { icon: "🏗️", label: "Large / Commercial", sub: "2,500+ sq ft" },
      ],
    },
    {
      id: "current_condition",
      emoji: "🔍",
      question: "What's the current condition of the surfaces?",
      hint: "Be honest — we'll factor this into your quote.",
      type: "single",
      options: [
        { icon: "✨", label: "Excellent", sub: "Just need a color refresh" },
        { icon: "👍", label: "Good",      sub: "Minor scuffs or fading" },
        { icon: "🔧", label: "Fair",      sub: "Some peeling or damage" },
        { icon: "🆘", label: "Poor",      sub: "Major repairs needed" },
      ],
    },
    {
      id: "timeline",
      emoji: "📅",
      question: "When would you like to get started?",
      hint: "We'll check availability based on your preference.",
      type: "single",
      options: [
        { icon: "⚡", label: "ASAP",           sub: "Within the next 1–2 weeks" },
        { icon: "📆", label: "Next Month",     sub: "Flexible on exact date" },
        { icon: "🗓️", label: "2–3 Months",   sub: "Still planning" },
        { icon: "🔮", label: "Just Exploring", sub: "No rush, getting quotes" },
      ],
    },
    {
      id: "budget",
      emoji: "💰",
      question: "What's your estimated budget range?",
      hint: "This helps us tailor the right package for you.",
      type: "single",
      options: [
        { icon: "💵", label: "Under $1,000",    sub: "Small scope project" },
        { icon: "💴", label: "$1,000 – $3,000", sub: "Mid-size project" },
        { icon: "💷", label: "$3,000 – $7,000", sub: "Large project" },
        { icon: "💎", label: "$7,000+",          sub: "Whole home or commercial" },
      ],
    },
    {
      id: "contact",
      emoji: "📋",
      question: "Where should we send your quote?",
      hint: "We'll reach out within 24 hours — no spam, ever.",
      type: "contact",
    },
  ],

  // ----------------------------------------------------------
  // THANK YOU PAGE
  // ----------------------------------------------------------
  thankYou: {
    headline: "You're All Set! 🎉",
    sub: "We've received your details and will contact you within 24 hours with your personalized quote.",
    nextSteps: [
      "Our team reviews your project details",
      "We prepare a customized quote for you",
      "You receive a call or text within 24 hours",
    ],
  },

};
