export type ChapterKey = "hero" | "problem" | "audit" | "services" | "deliverables" | "process" | "trust" | "faq" | "contact";

export type Dict = {
  meta: { title: string; description: string };
  nav: {
    skip: string; switchLabel: string; switchHref: string; switchText: string; switchAria: string; themeToggle: string;
    /** Header giống phuckhanh.digital: menu mục trong trang, nút Profile, nút Nhận tư vấn, chọn giao diện 3 chế độ. */
    main: string; links: { href: string; label: string }[]; profile: string; cta: string; menu: string;
    theme: { system: string; light: string; dark: string };
  };
  /** Nhãn chương của câu chuyện cuộn (thanh chương + nhãn đầu section). */
  scenes: {
    rail: string;
    hint: string;
    chapters: Record<ChapterKey, string>;
    /** Câu nối cuối mỗi chương, dẫn sang chương kế: nội dung chạy liền một mạch. [NEEDS_APPROVAL] */
    bridges: Record<Exclude<ChapterKey, "contact">, string>;
    /** Dòng ý tưởng chủ đạo ở hero. [NEEDS_APPROVAL] */
    thread: string;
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
      namePlaceholder: string;
      phone: string;
      phoneHint: string;
      website: string;
      websiteHint: string;
      service: string;
      serviceOptions: Record<"business" | "landing" | "catalog" | "unsure", string>;
      message: string;
      messagePlaceholder: string;
      consent: string;
      privacyLink: string;
      privacyHref: string;
      submit: string;
      submitting: string;
      /** Dòng nhỏ dưới nút gửi, cùng câu với form trên phuckhanh.digital. */
      privacyNote: string;
      success: string;
      errors: Record<string, string>;
      optional: string;
    };
  };
  /** Footer theo bố cục và thông tin liên hệ trên phuckhanh.digital (đọc 2026-12-18). */
  intro: { skip: string };
  quick: { title: string; open: string; close: string; call: string; zalo: string; messenger: string; email: string };
  footer: {
    line: string;
    /** [NEEDS_APPROVAL] câu giới thiệu cho trang thiết kế website. */
    tagline: string;
    email: string;
    phone: string;
    callLabel: string;
    hours: string;
    address: string;
    zalo: string;
    messenger: string;
    navTitle: string;
    contactTitle: string;
    home: string;
    privacy: string;
    privacyHref: string;
    rights: string;
    langTitle: string;
  };
  logoAlt: string;
};
