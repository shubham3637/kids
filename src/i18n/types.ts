export type Language = "en" | "gu" | "hi";

export interface TranslationContent {
  langName: string;
  nav: {
    home: string;
    categories: string;
    coloringStudio: string;
    about: string;
    childSafety: string;
    contact: string;
    startColoring: string;
    tagline: string;
    kidSafePromise: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustBadges: { label: string; detail: string }[];
    defaultCheer: string;
    cheerSubtitle: string;
    cubes: {
      abcCheer: string;
      numCheer: string;
      artCheer: string;
    };
  };
  toyBox: {
    paintNow: string;
    items: Record<
      "superhero" | "safari" | "robot" | "unicorn" | "pirate",
      { title: string; subtitle: string }
    >;
  };
  home: {
    categoryEyebrow: string;
    categoryTitle: string;
    categoryDescription: string;
    categoryAction: string;
    coloringEyebrow: string;
    coloringTitle: string;
    coloringDescription: string;
    coloringAction: string;
  };
  cards: {
    activitiesCount: (count: number) => string;
    explore: string;
    bigCartoon: string;
    colorOrPrint: string;
    ageLabel: (age: string) => string;
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    description: string;
    reasons: { title: string; description: string }[];
  };
  parentSection: {
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    safetyBtn: string;
    aboutBtn: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
  };
  footer: {
    description: string;
    badge: string;
    exploreHeading: string;
    parentsHeading: string;
    safetyHeading: string;
    allCategories: string;
    coloringCategory: string;
    coloringStudio: string;
    aboutLink: string;
    safetyPromise: string;
    contactLink: string;
    privacyLink: string;
    termsLink: string;
    childSafetyLink: string;
    parentTipTitle: string;
    parentTipText: string;
    copyright: string;
    madeWith: string;
    forFamilies: string;
  };
  coloringData: {
    category: {
      name: string;
      shortName: string;
      description: string;
      longDescription: string;
      skills: string[];
    };
    pages: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  studio: {
    bigBadge: string;
    bigCartoonScene: string;
    reset: string;
    print: string;
    tip: string;
    crayonBoxTitle: string;
    suggestedColors: string;
    erase: string;
    crayons: Record<string, string>;
  };
  pages: {
    categories: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
    };
    categoryDetail: {
      eyebrow: string;
      templatesCount: (n: number) => string;
      openStudio: string;
      templatesTitle: string;
      templatesDesc: string;
    };
    coloring: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
      loading: string;
    };
    about: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
      pill: string;
      storyHeading: string;
      storyP1: string;
      storyP2: string;
      values: { title: string; text: string }[];
      ctaTitle: string;
      ctaDesc: string;
      ctaBtn1: string;
      ctaBtn2: string;
    };
    childSafety: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
      pillars: { title: string; description: string }[];
      checklistTitle: string;
      checklist: string[];
      cta1: string;
      cta2: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
      formTitle: string;
      formNote: string;
      generalTitle: string;
      generalDesc: string;
      safetyTitle: string;
      safetyDesc: string;
      communityTitle: string;
      communityDesc: string;
      replyWindow: string;
      form: {
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        topicLabel: string;
        topics: string[];
        messageLabel: string;
        messagePlaceholder: string;
        directEmail: string;
        submitBtn: string;
        thankYou: (name: string) => string;
        thankYouBody: (topic: string) => string;
        sendAnother: string;
      };
    };
    privacy: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
      summary: string;
      sections: { heading: string; body: string }[];
    };
    terms: {
      eyebrow: string;
      title: string;
      description: string;
      breadcrumb: string;
      sections: { heading: string; body: string }[];
    };
    notFound: {
      title: string;
      description: string;
      homeBtn: string;
      studioBtn: string;
    };
  };
}
