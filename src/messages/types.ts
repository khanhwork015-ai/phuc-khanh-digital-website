export type Locale = "vi" | "en";

export type ServiceType = "business" | "landing" | "catalog" | "unsure";

export type AnatomyLayerKey = "structure" | "conversion" | "mobile";

export interface NavItem {
  label: string;
  href: string;
}

export interface AnatomyLayerInfo {
  key: AnatomyLayerKey;
  label: string;
  title: string;
  description: string;
}

export interface ProblemCase {
  title: string;
  symptom: string;
  beforeSnippet: string;
  afterSnippet: string;
}

export interface AuditStateView {
  id: "before" | "after";
  tabLabel: string;
  headline: string;
  subcopy: string;
  ctaText: string;
  navItems: string[];
  proofText: string;
  notes: string[];
}

export interface ServiceScope {
  key: Exclude<ServiceType, "unsure">;
  tabLabel: string;
  title: string;
  bestFor: string;
  included: string[];
  excluded: string[];
  ctaLabel: string;
}

export interface DeliverableItem {
  kind: "sitemap" | "responsive" | "leadflow" | "handover";
  title: string;
  description: string;
}

export interface ProcessStepItem {
  step: number;
  title: string;
  description: string;
  checkpoint: string;
}

export interface TrustPillar {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WebDesignDictionary {
  locale: Locale;
  otherLocale: Locale;
  otherLocaleLabel: string;
  otherLocalePath: string;
  canonicalPath: string;
  meta: {
    title: string;
    description: string;
  };
  header: {
    homeLabel: string;
    nav: NavItem[];
    themeDarkLabel: string;
    themeLightLabel: string;
    themeToggleAria: string;
    ctaLabel: string;
    menuOpenAria: string;
    menuCloseAria: string;
  };
  hero: {
    h1: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    stageControlsAria: string;
    layers: AnatomyLayerInfo[];
    disclaimer: string;
  };
  problem: {
    heading: string;
    intro: string;
    beforeLabel: string;
    afterLabel: string;
    items: ProblemCase[];
  };
  audit: {
    heading: string;
    intro: string;
    tablistAria: string;
    demoDomain: string;
    before: AuditStateView;
    after: AuditStateView;
    disclaimer: string;
    afterCta: string;
  };
  services: {
    heading: string;
    intro: string;
    tablistAria: string;
    bestForLabel: string;
    includedLabel: string;
    excludedLabel: string;
    items: ServiceScope[];
  };
  deliverables: {
    heading: string;
    intro: string;
    items: DeliverableItem[];
    ownershipNote: string;
    ctaLabel: string;
  };
  process: {
    heading: string;
    intro: string;
    checkpointLabel: string;
    steps: ProcessStepItem[];
    policyNote: string;
  };
  trust: {
    heading: string;
    intro: string;
    locationLabel: string;
    address: string;
    pillars: TrustPillar[];
  };
  faq: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  contact: {
    heading: string;
    intro: string;
    directHeading: string;
    zaloCta: string;
    phoneLabel: string;
    emailLabel: string;
    responseNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      websiteLabel: string;
      websitePlaceholder: string;
      serviceLabel: string;
      serviceOptions: Record<ServiceType, string>;
      messageLabel: string;
      messagePlaceholder: string;
      consentPrefix: string;
      consentLinkText: string;
      consentSuffix: string;
      submitButton: string;
      submittingButton: string;
      requiredHint: string;
      errors: {
        phoneRequired: string;
        phoneInvalid: string;
        websiteInvalid: string;
        consentRequired: string;
        rateLimited: string;
        serverError: string;
        networkError: string;
      };
      success: {
        title: string;
        description: string;
        leadIdLabel: string;
        newRequestButton: string;
      };
      confirmDialog: {
        title: string;
        description: string;
        nameLabel: string;
        emptyValue: string;
        phoneLabel: string;
        websiteLabel: string;
        serviceLabel: string;
        messageLabel: string;
        cancelButton: string;
        closeAria: string;
        confirmButton: string;
        sendingButton: string;
      };
    };
  };
  footer: {
    tagline: string;
    navHeading: string;
    contactHeading: string;
    legalHeading: string;
    privacyLink: string;
    copyright: string;
    floatingZalo: string;
  };
  privacyPage: {
    title: string;
    heading: string;
    updatedAt: string;
    backLink: string;
    sections: Array<{
      title: string;
      body: string;
    }>;
  };
}
