export type Locale = "ko" | "en";

type Lines = readonly string[];

export type SiteContent = {
  locale: Locale;
  path: "/" | "/en";
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  languageSwitch: {
    label: string;
    href: "/?lang=ko" | "/en?lang=en";
    hrefLang: Locale;
    ariaLabel: string;
  };
  skipLink: string;
  brandAriaLabel: string;
  navAriaLabel: string;
  hero: {
    title: Lines;
    support: string;
    primaryAction: string;
    secondaryAction: string;
    signalAriaLabel: string;
  };
  problem: {
    title: Lines;
    lead: string;
    body: string;
    gaps: readonly string[];
  };
  model: {
    title: Lines;
    body: string;
    maturityAriaLabel: string;
    stages: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
      signal: string;
      focus: boolean;
    }[];
    systemsTitle: string;
    systems: readonly {
      number: string;
      english: string;
      title: string;
      items: string;
    }[];
    outcomeBody: string;
  };
  approach: {
    title: Lines;
    body: string;
    loopsAriaLabel: string;
    loops: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
      output: string;
    }[];
  };
  harness: {
    title: Lines;
    body: readonly string[];
    caption: string;
    layers: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
    }[];
  };
  measurement: {
    title: Lines;
    body: string;
    dimensions: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
      question: string;
    }[];
  };
  capabilities: {
    title: Lines;
    body: string;
    items: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
      includes: string;
    }[];
  };
  proof: {
    title: Lines;
    body: string;
    areas: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
    }[];
    note: string;
  };
  perspective: {
    title: string;
    body: string;
    principles: readonly {
      number: string;
      english: string;
      title: string;
      description: string;
    }[];
  };
  contact: {
    title: Lines;
    body: Lines;
  };
  footerTagline: string;
};
