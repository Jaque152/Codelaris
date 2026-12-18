import type { TierSlug } from "@/lib/products";

export type Locale = "es" | "en";

export type LegalKey = "privacidad" | "terminos" | "reembolsos";

export interface LocalizedTierText {
  name: string;
  title: string;
  description: string;
  long: string;
}

export interface LocalizedProductText {
  name: string;
  short: string;
  features: string[];
  purpose: string;
}

export interface LocalizedLegalDoc {
  title: string;
  note: string;
  sections: { h: string; p: string }[];
}

export type ContactSubjectValue =
  | "informacion"
  | "cotizacion"
  | "soporte"
  | "facturacion"
  | "alianzas"
  | "otro";

export interface Dictionary {
  home: {
    hero: {
      eyebrow: string;
      headlineBefore: string;
      headlineHighlight: string;
      lead: string;
      demoCaption: string;
      stats: { k: string; v: string }[];
    };
    chatDemo: {
      agentName: string;
      online: string;
      responseLabel: string;
      qualifiedLabel: string;
      qualifiedHigh: string;
      script: { from: "user" | "agent"; text: string }[];
    };
    capabilities: {
      channels: string[];
      eyebrow: string;
      title: string;
      body: string;
      codeComment: string;
      items: {
        ix: string;
        title: string;
        body: string;
        tag: string;
      }[];
    };
    features: {
      srHeading: string;
      items: {
        fig: string;
        caption: string;
        image: string;
        eyebrow: string;
        title: string;
        body: string;
        ticks: string[];
        href: string;
        cta: string;
        chip?: { eyebrow: string; title: string };
      }[];
    };
    tiersSection: {
      eyebrow: string;
      titleLine1: string;
      titleHighlight: string;
      titleLine2End: string;
      viewAll: string;
      addAria: (name: string) => string;
      viewTier: (name: string) => string;
    };
    ctaBand: {
      eyebrow: string;
      title: string;
      body: string;
      primaryCta: string;
      secondaryCta: string;
    };
  };
  common: {
    skipToContent: string;
    brandHomeAria: string;
    languageSwitchAria: string;
    switchToEs: string;
    switchToEn: string;
    optional: string;
    breadcrumbAria: string;
  };
  site: {
    tagline: string;
    metaTitleDefault: string;
    metaOgTitle: string;
  };
  header: {
    menuOpen: string;
    menuClose: string;
    menuDialogLabel: string;
    mainNavLabel: string;
    desktopNavLabel: string;
    cartLabel: string;
    cartAriaLabel: (count: number) => string;
    tiersHeading: string;
    talkHeading: string;
    footerBadge: string;
    nav: {
      home: string;
      catalog: string;
      contact: string;
      cart: string;
    };
  };
  cart: {
    addedToast: string;
    drawerEyebrow: string;
    drawerTitle: string;
    drawerDescription: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    removeAria: (name: string) => string;
    subtotal: string;
    iva: string;
    total: string;
    viewCart: string;
    checkout: string;
  };
  contactForm: {
    subjects: Record<ContactSubjectValue, string>;
    validation: {
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
      privacy: string;
    };
    unknownAgent: string;
    mailSubjectPrefix: string;
    toastSuccessTitle: string;
    toastSuccessDesc: string;
    toastErrorTitle: string;
    toastErrorDesc: string;
    sent: {
      eyebrow: string;
      thanks: (firstName: string) => string;
      bodyStart: string;
      bodyMiddle: string;
      bodyEnd: string;
      sendAnother: string;
      viewCatalog: string;
    };
    fields: {
      name: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      company: string;
      subject: string;
      subjectPlaceholder: string;
      agent: string;
      agentPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      messageHint: (len: number) => string;
    };
    privacyPrefix: string;
    privacyLink: string;
    privacySuffix: string;
    errorBannerStart: string;
    errorBannerLink: string;
    errorBannerEnd: string;
    sending: string;
    submit: string;
    sentTo: string;
  };
  tiers: Record<TierSlug, LocalizedTierText>;
  products: Record<string, LocalizedProductText>;
  legal: Record<LegalKey, LocalizedLegalDoc>;
  orders: {
    networkError: string;
  };
  footer: {
    exploreHeading: string;
    legalHeading: string;
    businessHeading: string;
    copyright: string;
    paymentMethodsAria: string;
    securePayments: string;
  };
  legalPage: {
    legalCrumb: string;
    tocHeading: string;
    otherDocsHeading: string;
    questionsStart: string;
    questionsMiddle: string;
    questionsLink: string;
  };
  shop: {
    priceSuffix: string;
    qtyDefaultLabel: string;
    qtyDecrease: string;
    qtyIncrease: string;
    qtyAria: (name: string) => string;
    addToCart: string;
    inCartSuffix: string;
    hire: string;
    hireAria: (name: string) => string;
    detail: string;
    detailAria: (name: string) => string;
    allTab: string;
    filterAria: string;
    showingResults: (count: number) => string;
    sortAria: string;
    sortDefault: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortName: string;
    customCard: {
      eyebrow: string;
      title: string;
      body: string;
      cta: string;
      amountLabel: string;
      amountPlaceholder: string;
      amountError: string;
      conceptLabel: string;
      conceptPlaceholder: string;
      addCta: string;
      quoteLink: string;
    };
  };
  notFound: {
    errorPrefix: string;
    errorLabel: string;
    title: string;
    body: string;
    homeCta: string;
    catalogCta: string;
  };
  pages: {
    catalog: {
      crumb: string;
      title: string;
      lead: string;
    };
    cart: {
      crumb: string;
      title: string;
      lead: (count: number) => string;
      emptyTitle: string;
      emptyBody: string;
      emptyCta: string;
      colAgent: string;
      colQty: string;
      colAmount: string;
      eachSuffix: string;
      removeAria: (name: string) => string;
      removeLabel: string;
      continueShopping: string;
      clearCart: string;
      summaryHeading: string;
      subtotal: string;
      iva: string;
      delivery: string;
      deliveryValue: string;
      total: string;
      proceedCta: string;
      secureBadge: string;
    };
    checkout: {
      cartCrumb: string;
      payCrumb: string;
      title: string;
      lead: string;
      steps: [string, string, string];
      emptyTitle: string;
      emptyBody: string;
      emptyCta: string;
      validationToastTitle: string;
      validationToastDesc: (count: number) => string;
      validation: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address: string;
        state: string;
        city: string;
        zip: string;
        rfc: string;
        legalName: string;
        taxRegime: string;
        cfdiUse: string;
        taxZip: string;
        cardNumber: string;
        cardName: string;
        cardExp: string;
        cardCvv: (len: number) => string;
        terms: string;
      };
      paymentErrors: {
        declined: string;
        gatewayError: string;
        generic: string;
      };
      sections: {
        contact: { step: string; title: string; desc: string };
        billing: { step: string; title: string; desc: string };
        payment: { step: string; title: string; desc: string };
        notes: { step: string; title: string; desc: string };
      };
      fields: {
        firstName: string;
        lastName: string;
        email: string;
        emailPlaceholder: string;
        phone: string;
        phonePlaceholder: string;
        company: string;
        address: string;
        addressPlaceholder: string;
        state: string;
        statePlaceholder: string;
        city: string;
        zip: string;
        requireInvoice: string;
        requireInvoiceDesc: string;
        rfc: string;
        legalName: string;
        taxRegime: string;
        taxRegimePlaceholder: string;
        cfdiUse: string;
        cfdiUsePlaceholder: string;
        taxZip: string;
        cardOption: string;
        cardNumber: string;
        cardName: string;
        cardExp: string;
        cardCvv: string;
        notesLabel: string;
        notesPlaceholder: string;
      };
      regimenes: string[];
      usosCfdi: string[];
      summary: {
        headerCount: (count: number) => string;
        edit: string;
        subtotal: string;
        iva: string;
        totalLabel: string;
        termsStart: string;
        termsLink: string;
        termsMiddle1: string;
        privacyLink: string;
        termsMiddle2: string;
        refundsLink: string;
        payAmount: (amount: string) => string;
        tlsBadge: string;
        demoNote: string;
        backToCart: string;
      };
      processing: {
        title: string;
        subtitle: string;
      };
    };
    contact: {
      crumb: string;
      title: string;
      lead: string;
      formTitle: string;
      directEmailLabel: string;
      writeNow: string;
      phoneLabel: string;
      hoursLabel: string;
      hoursValue: string;
      hoursNote: string;
      officeLabel: string;
      faqHeading: string;
      faqs: { q: string; a: string }[];
    };
    tier: {
      catalogCrumb: string;
      tierPrefix: string;
      agentsStat: string;
      fromStat: string;
      toStat: string;
      viewAll: string;
    };
    product: {
      homeCrumb: string;
      tierScale: (index: string) => string;
      tierPrefix: (name: string) => string;
      priceNote: string;
      assurances: string[];
      categoryLabel: string;
      descriptionEyebrow: string;
      includesHeading: string;
      purposeEyebrow: string;
      relatedHeading: string;
      viewTier: (name: string) => string;
    };
    orderConfirmed: {
      notFoundTitle: string;
      notFoundBody: string;
      notFoundCta: string;
      eyebrow: string;
      thanks: (name: string) => string;
      cardSummary: (brand: string, last4: string, email: string) => string;
      orderNumberLabel: string;
      dateLabel: string;
      totalLabel: string;
      detailHeading: string;
      subtotal: string;
      iva: string;
      total: string;
      customerHeading: string;
      billingHeading: string;
      noInvoice: string;
      nextStepsHeading: string;
      nextSteps: { t: string; d: string }[];
      questions: string;
      mailSubject: (id: string) => string;
      keepExploring: string;
      goHome: string;
    };
  };
}