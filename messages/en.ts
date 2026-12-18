import type { Dict } from "./types";

// Draft. EN copy must be reviewed by PO/SEO reviewer before release. Same NEEDS_APPROVAL items as vi.ts.
export const en: Dict = {
  meta: {
    title: "Web design for shops and small businesses | Phuc Khanh Digital",
    description:
      "A website that helps customers understand what you do and how to reach you. Send your website or Facebook page link for feedback before we start.",
  },
  nav: { skip: "Skip to content", switchLabel: "Change language", switchHref: "/thiet-ke-website", switchText: "VI", switchAria: "View this page in Vietnamese", themeToggle: "Toggle light/dark theme" },
  scenes: {
    rail: "Page sections",
    hint: "Scroll to watch a website come together",
    chapters: { hero: "Intro", problem: "Problem", audit: "Self-check", services: "Services", deliverables: "Deliverables", process: "Process", trust: "Promise", faq: "FAQ", contact: "Contact" },
  },
  draftNotice: "Internal draft — content not yet approved.",
  hero: {
    eyebrow: "Web design",
    title: "A website that tells customers what you do — and how to reach you.",
    lead: "We start with what your customers need to know, then design around it. Send us your current website or Facebook page for feedback.",
    primary: "Send your link for feedback on Zalo",
    secondary: "See what you get",
  },
  problem: {
    title: "Is your website doing its job?",
    items: [
      { q: "Do visitors understand what you sell right away?", a: "If they have to read the whole page to find out, many will leave before then." },
      { q: "Is it easy to read and tap on a phone?", a: "Most people look up local businesses on their phones, so mobile comes first." },
      { q: "Do visitors know what to do next?", a: "Every page should offer one clear way to get in touch." },
    ],
  },
  audit: {
    title: "Quick self-check",
    intro: "Pick the situation closest to yours to see what to prioritise.",
    question: "Where are you now?",
    options: [
      { id: "none", label: "No website yet", tips: ["Decide the one thing you want visitors to do", "Gather real photos of your products or shop", "Pick the contact channel you answer fastest"] },
      { id: "outdated", label: "Have a website, but it's dated", tips: ["Open it on a phone and try to contact yourself as a stranger", "Check prices, address and opening hours are still right", "List 3 questions customers ask that the site doesn't answer"] },
      { id: "campaign", label: "Need a campaign landing page", tips: ["One page, one conversion goal", "Agree how you'll measure before running ads", "Prepare handover notes so your team can update it"] },
    ],
    resultTitle: "Prioritise",
  },
  services: {
    title: "Three service groups",
    items: [
      { id: "business", name: "Business website", for: "For shops and businesses that need a trustworthy presence.", includes: ["About, services and contact pages", "Built for mobile", "Guidance for basic content updates"] },
      { id: "landing", name: "Landing page", for: "For a campaign or a single product.", includes: ["One page, one goal", "Contact form that stores submissions", "Measurement set up on request"] },
      { id: "catalog", name: "Product showcase website", for: "For shops with many items to present.", includes: ["Categories and product pages", "Contact/Zalo button on each product", "Structure that makes adding products easy"] },
    ],
  },
  deliverables: {
    title: "What you get",
    items: ["A design you approve before we build", "A website on your own domain", "Admin access and handover documents", "A contact form that keeps customer details", "Post-handover usage guide"],
  },
  process: {
    title: "How we work",
    steps: [
      { name: "Talk", detail: "You send a link or describe what you need; we ask about anything unclear." },
      { name: "Propose", detail: "We send a scope and a sketch for your approval." },
      { name: "Design & build", detail: "We build what you approved and you preview it before launch." },
      { name: "Test", detail: "We check it on phones and desktops and test the contact form." },
      { name: "Hand over", detail: "You get admin access, documentation and a walkthrough." },
    ],
  },
  trust: {
    title: "Why Phuc Khanh Digital",
    points: ["You approve each step before we move on", "You own your domain and content", "No promises of Google rankings"],
  },
  faq: {
    title: "FAQ",
    items: [
      { q: "How much does a website cost?", a: "Every project has a different scope, so we quote individually after talking through your needs directly." },
      { q: "How long does it take?", a: "It depends on the project scope. We agree on a specific schedule with you when we talk directly." },
      { q: "I only have a Facebook page. Is that OK?", a: "Yes — send the page link or a short description. A website link is optional." },
      { q: "Can I edit the site myself after handover?", a: "You'll be shown how to update basic content and get handover documents." },
    ],
  },
  contact: {
    title: "Send your link for feedback",
    lead: "Message us on Zalo for the fastest reply, or leave your details and we'll get back to you.",
    zalo: "Message on Zalo",
    form: {
      name: "Your name",
      phone: "Phone number",
      phoneHint: "Vietnamese mobile number, e.g. 09xx xxx xxx",
      website: "Website or Facebook page link",
      websiteHint: "Starts with https://",
      service: "What do you need?",
      serviceOptions: { business: "Business website", landing: "Landing page", catalog: "Product showcase website", unsure: "Not sure yet" },
      message: "Anything else",
      consent: "I agree that Phuc Khanh Digital may use these details to contact me, under the",
      privacyLink: "privacy policy",
      privacyHref: "/en/privacy",
      submit: "Send",
      submitting: "Sending…",
      success: "We've received your details and will call you back on the number you left.",
      optional: "optional",
      errors: {
        required: "Please fill in this field.",
        invalid: "This doesn't look right.",
        too_long: "This is too long.",
        consent: "Please agree so we can contact you.",
        rate_limited: "Too many attempts. Please try again in a few minutes.",
        unavailable: "Our system is busy and your details weren't saved. Please try again.",
        network: "Couldn't connect. Check your connection and try again — what you typed is still here.",
      },
    },
  },
  footer: { line: "Phuc Khanh Digital", email: "phuckhanhdigital@gmail.com", phone: "0886 684 778", privacy: "Privacy policy", privacyHref: "/en/privacy" },
  logoAlt: "Phuc Khanh Digital",
};
