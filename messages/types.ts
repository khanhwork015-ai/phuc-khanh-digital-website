export type Dict = {
  meta: { title: string; description: string };
  nav: { skip: string; switchLabel: string; switchHref: string; switchText: string; switchAria: string; themeToggle: string };
  /** Nhãn chương của câu chuyện cuộn (thanh chương + nhãn đầu section). */
  scenes: {
    rail: string;
    hint: string;
    chapters: Record<"hero" | "problem" | "audit" | "services" | "deliverables" | "process" | "trust" | "faq" | "contact", string>;
  };
  draftNotice: string;
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
  problem: { title: string; items: { q: string; a: string }[] };
  audit: {
    title: string;
    intro: string;
    question: string;
    options: { id: string; label: string; tips: string[] }[];
    resultTitle: string;
  };
  services: { title: string; items: { id: string; name: string; for: string; includes: string[] }[] };
  deliverables: { title: string; items: string[] };
  process: { title: string; steps: { name: string; detail: string }[] };
  trust: { title: string; points: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    lead: string;
    zalo: string;
    form: {
      name: string;
      phone: string;
      phoneHint: string;
      website: string;
      websiteHint: string;
      service: string;
      serviceOptions: Record<"business" | "landing" | "catalog" | "unsure", string>;
      message: string;
      consent: string;
      privacyLink: string;
      privacyHref: string;
      submit: string;
      submitting: string;
      success: string;
      errors: Record<string, string>;
      optional: string;
    };
  };
  footer: { line: string; email: string; phone: string; privacy: string; privacyHref: string };
  logoAlt: string;
};
