import type { WebDesignDictionary } from "./types";

export const enDictionary: WebDesignDictionary = {
  locale: "en",
  otherLocale: "vi",
  otherLocaleLabel: "VI",
  otherLocalePath: "/thiet-ke-website",
  canonicalPath: "/en/web-design",
  meta: {
    title: "Business Website & Landing Page Design | Phuc Khanh Digital",
    description:
      "Phuc Khanh Digital designs clear, mobile-first business websites, service landing pages, and product catalogs built to convert visitors via Zalo and verified brief forms."
  },
  header: {
    homeLabel: "Phuc Khanh Digital, back to top",
    nav: [
      { label: "Problems", href: "#van-de" },
      { label: "Before / After", href: "#kiem-tra-bo-cuc" },
      { label: "Services", href: "#dich-vu" },
      { label: "Deliverables", href: "#dau-ra" },
      { label: "Process", href: "#quy-trinh" },
      { label: "FAQ", href: "#hoi-dap" }
    ],
    themeDarkLabel: "Dark mode",
    themeLightLabel: "Light mode",
    themeToggleAria: "Toggle light and dark theme",
    ctaLabel: "Get a review",
    menuOpenAria: "Open navigation menu",
    menuCloseAria: "Close navigation menu"
  },
  hero: {
    h1: "A website that explains what you do, and makes contacting you effortless.",
    subhead:
      "We design clear websites that explain what you offer in seconds and guide visitors straight to Zalo or your brief form.",
    primaryCta: "Send your link on Zalo",
    secondaryCta: "See what you receive",
    stageControlsAria: "Select illustrated website architecture layer",
    layers: [
      {
        key: "structure",
        label: "Content hierarchy",
        title: "Clear value proposition in the first 5 seconds",
        description:
          "Headlines state the core service immediately, organized in the order buyers actually evaluate decisions."
      },
      {
        key: "conversion",
        label: "Conversion flow",
        title: "One clear action per stopping point",
        description:
          "Direct Zalo contact paired with a durable brief form that preserves input and confirms submission."
      },
      {
        key: "mobile",
        label: "Mobile precision",
        title: "Readable typography and accurate touch targets",
        description:
          "Zero horizontal overflow, 44px minimum controls, and floating buttons that hide when filling forms."
      }
    ],
    disclaimer: "Design illustration, not an actual client project"
  },
  problem: {
    heading: "Why many finished websites still bring zero qualified inquiries",
    intro:
      "Most underperforming websites fail not from a lack of visual effects, but because visitors cannot verify three basic questions within seconds.",
    beforeLabel: "Common generic approach",
    afterLabel: "Structured clarity by PKD",
    items: [
      {
        title: "Visitors cannot tell what you actually sell",
        symptom:
          "Opening screens rely on vague slogans and oversized stock photos without stating the core offer, target buyer, or service area.",
        beforeSnippet: "Comprehensive digital transformation elevating your brand to new heights.",
        afterSnippet:
          "Turnkey office interior build in Ca Mau with itemized 3D planning and transparent material quotes."
      },
      {
        title: "Interested visitors struggle to reach you",
        symptom:
          "Contact links sit buried in the footer, or forms launch the visitor's desktop mail client without any confirmation.",
        beforeSnippet: "Contact us for details (triggers mailto link).",
        afterSnippet:
          "Direct Zalo shortcut paired with a 4-field brief form saved reliably on the server."
      },
      {
        title: "Nothing grounds trust before they send a message",
        symptom:
          "Unverified vanity numbers and template badges make discerning business owners skeptical right away.",
        beforeSnippet: "1000+ happy clients, guaranteed #1 Google ranking.",
        afterSnippet:
          "Transparent 4-step review checkpoints, exact handover list, and a real studio address."
      }
    ]
  },
  audit: {
    heading: "Compare the layout: before and after restructuring",
    intro:
      "With the exact same service information, ordering the headline, proof, and call to action properly removes guesswork for your visitors.",
    tablistAria: "Toggle between Before and After layout states",
    demoDomain: "demo.phuckhanh.digital",
    before: {
      id: "before",
      tabLabel: "Before restructuring",
      headline: "Welcome to our official company website",
      subcopy:
        "We are proud to deliver trusted, high-quality services backed by years of dedicated experience for every customer.",
      ctaText: "Learn more",
      navItems: ["Home", "News", "Careers", "Gallery", "More"],
      proofText: "Trusted by many satisfied customers nationwide",
      notes: [
        "Greeting headline occupies the top screen without naming the service.",
        "Five unfocused navigation links pull visitors away from the offer.",
        "Generic button gives no expectation of the next step."
      ]
    },
    after: {
      id: "after",
      tabLabel: "After restructuring",
      headline: "Turnkey commercial interior build in Ca Mau",
      subcopy:
        "On-site measurement, 3D layout approval, and itemized material pricing confirmed before construction begins.",
      ctaText: "Send floorplan on Zalo for a quote",
      navItems: ["Scope", "Process", "Deliverables", "Contact"],
      proofText: "Clear material specs, milestone sign-off, written warranty terms",
      notes: [
        "Headline answers what you do and where in a single scannable line.",
        "Navigation narrows to four decision-supporting anchors.",
        "Primary CTA specifies the exact action and channel."
      ]
    },
    disclaimer: "Interactive structural mockup, not an automated live URL scanner.",
    afterCta: "Send your current link for a practical review"
  },
  services: {
    heading: "Three website formats matched to your business stage",
    intro:
      "Every company needs a different page architecture. We define what is included and what stays outside standard scope up front.",
    tablistAria: "Select website service scope",
    bestForLabel: "Best suited for",
    includedLabel: "Included in standard scope",
    excludedLabel: "Not included by default (quoted separately if needed)",
    items: [
      {
        key: "business",
        tabLabel: "Business Website",
        title: "Company & service credibility website",
        bestFor:
          "Companies, clinics, workshops, and agencies that need partners and buyers to verify capabilities clearly before reaching out.",
        included: [
          "Homepage framing your positioning, core services, and contact flow",
          "Company profile, workflow steps, and transparent working terms",
          "Multi-channel contact (Zalo, phone, and server-saved brief form)",
          "Responsive engineering verified across mobile, tablet, and desktop"
        ],
        excluded: [
          "Custom internal CRM or ERP software",
          "Complex member portals and role-based dashboards"
        ],
        ctaLabel: "Select Business Website"
      },
      {
        key: "landing",
        tabLabel: "Service Landing Page",
        title: "Conversion-focused landing page for a single offer or campaign",
        bestFor:
          "Teams running paid campaigns or launching a flagship service that needs clear persuasion and reliable lead capture.",
        included: [
          "10-section narrative from problem framing to brief submission",
          "Purpose-built interactive comparisons to clarify deliverables",
          "Brief form with phone validation and duplicate-submit protection",
          "Privacy-safe behavioral event tracking without PII"
        ],
        excluded: [
          "Multi-category editorial blog publishing systems",
          "Online checkout or shipping workflows"
        ],
        ctaLabel: "Select Service Landing Page"
      },
      {
        key: "catalog",
        tabLabel: "Product Catalog",
        title: "Product showcase & quote-inquiry catalog website",
        bestFor:
          "Showrooms, material suppliers, and equipment dealers where buyers browse specifications and request pricing on Zalo.",
        included: [
          "Structured product categories aligned to buyer needs",
          "Specification pages with direct quote-request shortcuts",
          "Fast mobile filtering to locate models without clutter",
          "Practical handover guide so your staff can update listings"
        ],
        excluded: [
          "Shopping cart, online payment gateways, and shipping sync",
          "Real-time multi-warehouse inventory management"
        ],
        ctaLabel: "Select Product Catalog"
      }
    ]
  },
  deliverables: {
    heading: "What you actually receive at handover",
    intro:
      "Every project is accepted against four concrete deliverables rather than vague verbal promises.",
    items: [
      {
        kind: "sitemap",
        title: "Content structure & approved sitemap",
        description:
          "Page architecture and copy hierarchy agreed in plain language before development starts, preventing costly late revisions."
      },
      {
        kind: "responsive",
        title: "Desktop & mobile UI craftsmanship",
        description:
          "Tailored to your brand tokens and checked across 390px, 768px, and 1440px viewports with legible spacing and zero overflow."
      },
      {
        kind: "leadflow",
        title: "Verified contact points & lead pipeline",
        description:
          "Direct Zalo routing paired with server-side brief persistence, phone validation, and safe retry handling if connections drop."
      },
      {
        kind: "handover",
        title: "Operations guide & clear ownership",
        description:
          "Walkthrough for reviewing inquiries and updating routine content, with source code, domain, and hosting terms stated clearly."
      }
    ],
    ownershipNote:
      "Transparency note: Domain registration, hosting infrastructure, and ongoing maintenance retainers are listed as separate optional items.",
    ctaLabel: "Send a brief to define scope"
  },
  process: {
    heading: "Four steps that keep scope and budget predictable",
    intro:
      "You review and sign off at each key milestone. Any request beyond the initial scope is quoted clearly before extra work starts.",
    checkpointLabel: "Your sign-off",
    steps: [
      {
        step: 1,
        title: "Share your current link or a short brief",
        description:
          "Send your existing website, Fanpage, or a brief summary of your business via Zalo or the form below.",
        checkpoint: "Confirm page goal and target audience"
      },
      {
        step: 2,
        title: "Align on scope, sitemap, and fixed quote",
        description:
          "We present the proposed page outline, explicit inclusions and exclusions, and an itemized quote.",
        checkpoint: "Approve scope and handover terms"
      },
      {
        step: 3,
        title: "Review interface design before full build",
        description:
          "We refine the layout across desktop and mobile so you can verify messaging and visual hierarchy before production coding.",
        checkpoint: "Approve visual design and copy"
      },
      {
        step: 4,
        title: "Test across devices, hand over, and guide",
        description:
          "We verify performance, form reliability, and accessibility before handing over credentials and operational docs.",
        checkpoint: "Final acceptance on staging before launch"
      }
    ],
    policyNote:
      "If new features are added mid-project, we confirm any timeline or cost impact in writing before implementing them."
  },
  trust: {
    heading: "How Phuc Khanh Digital works in Ca Mau and remotely",
    intro:
      "We build on verifiable engineering and honest claims, avoiding inflated case numbers or promises outside anyone's control.",
    locationLabel: "Studio address",
    address: "177 Ngo Quyen, An Xuyen Ward, Ca Mau City",
    pillars: [
      {
        title: "No fabricated case studies or vanity stats",
        description:
          "Every illustration on this page is clearly labeled as a design concept. Real client showcases appear only with explicit owner permission."
      },
      {
        title: "Four-layer pre-launch verification",
        description:
          "Each build is checked for message clarity, keyboard accessibility, WCAG color contrast, and end-to-end form persistence."
      },
      {
        title: "Owner-first control over assets",
        description:
          "Your domain, hosting account, and customer inquiry records stay under your agreed ownership from day one."
      }
    ]
  },
  faq: {
    heading: "Common questions before getting started",
    intro:
      "Clear answers on pricing structure, copy preparation, mobile support, and post-launch maintenance.",
    items: [
      {
        question: "How is website pricing calculated?",
        answer:
          "Pricing depends on page count, bespoke interface requirements, bilingual needs, and backend lead handling. After a 15-minute discovery call, we provide an itemized quote with no hidden add-ons."
      },
      {
        question: "What if we do not have polished copy or photos yet?",
        answer:
          "We conduct a short structured interview to draft clear, natural copy around your real strengths. You can supply real shop photos or arrange local shooting support in Ca Mau."
      },
      {
        question: "Will the website work properly on phones and tablets?",
        answer:
          "Yes. Layouts are engineered mobile-first and checked across phone, tablet, and desktop widths to ensure comfortable reading and zero horizontal scrolling."
      },
      {
        question: "Do you guarantee top Google rankings after launch?",
        answer:
          "No honest studio can guarantee fixed search positions. We build solid technical SEO foundations: clean heading structure, metadata, fast loading, and valid sitemaps."
      },
      {
        question: "How do warranty and updates work after handover?",
        answer:
          "Technical bugs covered under the agreed warranty period are resolved promptly, and we provide concise documentation so your team can manage routine updates."
      }
    ]
  },
  contact: {
    heading: "Take 15 minutes to map what your website needs next",
    intro:
      "Message us directly on Zalo or send a brief beside this section. We review your current links first and reply with practical next steps.",
    directHeading: "Direct channels",
    zaloCta: "Chat on Zalo 0886 684 778",
    phoneLabel: "Phone",
    emailLabel: "Email",
    responseNote:
      "Based in Ca Mau City, working directly on-site or remotely across Vietnam via Zalo and video calls.",
    form: {
      nameLabel: "Your name (optional)",
      namePlaceholder: "e.g. Minh Tuan",
      phoneLabel: "Phone or Zalo number",
      phonePlaceholder: "e.g. 0886 684 778",
      websiteLabel: "Current website or Fanpage URL (optional)",
      websitePlaceholder: "https://...",
      serviceLabel: "What are you looking to build?",
      serviceOptions: {
        business: "Business Website",
        landing: "Service Landing Page",
        catalog: "Product Catalog Website",
        unsure: "Not sure yet, need advice on the right scope"
      },
      messageLabel: "Notes about your business or goals (optional)",
      messagePlaceholder: "Briefly describe your products or what you want to improve...",
      consentPrefix: "I agree that Phuc Khanh Digital may use these details to respond regarding my inquiry under the ",
      consentLinkText: "Data Privacy Policy",
      consentSuffix: ".",
      submitButton: "Review and send brief",
      submittingButton: "Processing...",
      requiredHint: "Required fields marked *",
      errors: {
        phoneRequired: "Please enter a phone or Zalo number so we can reach you.",
        phoneInvalid: "Please enter a valid Vietnamese phone number (e.g. 0886 684 778 or +84886684778).",
        websiteInvalid: "The URL must start with http:// or https://.",
        consentRequired: "Please confirm data consent before submitting.",
        rateLimited: "Too many submissions in a short period. Please wait a few minutes or message Zalo directly.",
        serverError: "Unable to save your brief right now. Your input is preserved so you can retry or use Zalo.",
        networkError: "Network connection failed. Your input has been kept safely so you can try again."
      },
      success: {
        title: "Brief received",
        description:
          "Your inquiry has been saved on our server. We will review your details and reply via the phone or Zalo number provided.",
        leadIdLabel: "Reference ID",
        newRequestButton: "Send another brief"
      },
      confirmDialog: {
        title: "Confirm your brief submission",
        description:
          "Please verify the details below before saving your inquiry and notifying our team.",
        nameLabel: "Name",
        emptyValue: "Not provided",
        phoneLabel: "Phone / Zalo",
        websiteLabel: "Reference URL",
        serviceLabel: "Requested scope",
        messageLabel: "Notes",
        cancelButton: "Go back and edit",
        closeAria: "Close confirmation dialog",
        confirmButton: "Confirm and submit",
        sendingButton: "Submitting..."
      }
    }
  },
  footer: {
    tagline:
      "Structured, mobile-first websites crafted for clarity, speed, and real customer inquiries.",
    navHeading: "Sections",
    contactHeading: "Contact",
    legalHeading: "Privacy & Language",
    privacyLink: "Privacy Policy",
    copyright: "© 2027 Phuc Khanh Digital. Ca Mau City.",
    floatingZalo: "Zalo Chat"
  },
  privacyPage: {
    title: "Lead Data Privacy Policy | Phuc Khanh Digital",
    heading: "Lead Data Privacy Policy",
    updatedAt: "Last updated: December 18, 2026",
    backLink: "Back to Web Design page",
    sections: [
      {
        title: "1. Information we collect",
        body: "When you submit the consultation form, we store only your optional name, phone or Zalo number, optional reference URL, selected service type, optional notes, and consent timestamp."
      },
      {
        title: "2. How it is used",
        body: "Your details are used solely by Phuc Khanh Digital consultants to review your request and follow up. We never sell or share your phone number with third parties."
      },
      {
        title: "3. Updating or deleting your record",
        body: "You may request modification or deletion of your submitted record at any time via Zalo 0886 684 778 or email at phuckhanhdigital@gmail.com."
      }
    ]
  }
};
