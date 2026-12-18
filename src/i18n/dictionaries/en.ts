import { site } from "@/lib/site";
import type { Dictionary } from "../types";

const legalUpdated = "Last updated: 12/14/2026.";

export const en: Dictionary = {
  footer: {
    exploreHeading: "Explore",
    legalHeading: "Legal",
    businessHeading: "Business",
    copyright: "© 2026 Codelaris. All rights reserved.",
    paymentMethodsAria: "Accepted payment methods",
    securePayments: "Secure payments",
  },
  legalPage: {
    legalCrumb: "Legal",
    tocHeading: "Contents",
    otherDocsHeading: "Related documents",
    questionsStart: "Questions about this document? Reach out at",
    questionsMiddle: "or use our",
    questionsLink: "contact form",
  },
  common: {
    skipToContent: "Skip to content",
    brandHomeAria: "Codelaris — go to home",
    languageSwitchAria: "Switch interface language",
    switchToEs: "Switch to Spanish",
    switchToEn: "Switch to English",
    optional: "Optional",
    breadcrumbAria: "Breadcrumb navigation",
  },
  site: {
    tagline:
      "AI-powered conversational systems and intelligent agents: from instant replies to autonomous sales and multichannel support.",
    metaTitleDefault:
      "Codelaris – Conversational Systems & Intelligent AI Agents",
    metaOgTitle: "Codelaris – Intelligent AI Agents",
  },
  header: {
    menuOpen: "Menu",
    menuClose: "Close",
    menuDialogLabel: "Site navigation menu",
    mainNavLabel: "Main navigation",
    desktopNavLabel: "Primary",
    cartLabel: "Cart",
    cartAriaLabel: (count: number) =>
      `View cart (${count} ${count === 1 ? "item" : "items"})`,
    tiersHeading: "Tiers",
    talkHeading: "Direct contact",
    footerBadge: "Intelligent conversation · MX",
    nav: {
      home: "Home",
      catalog: "Catalog",
      contact: "Contact",
      cart: "Cart",
    },
  },
  tiers: {
    esencial: {
      name: "Essential",
      title: "Frictionless first contact",
      description:
        "Enable automated replies and log conversations from the very first message.",
      long: "Compact modules designed so no message goes unanswered. The ideal starting point to automate initial customer touchpoints and turn chats into structured leads.",
    },
    profesional: {
      name: "Professional",
      title: "Qualify, assist, and convert",
      description:
        "Agents that score prospects, operate around the clock, and guide the purchase.",
      long: "Agents equipped with business logic: they assess prospect intent, provide after-hours coverage, resolve technical support, and guide purchases right inside the chat.",
    },
    empresarial: {
      name: "Enterprise",
      title: "Autonomous conversational operations",
      description:
        "Multichannel networks and agent ecosystems integrated as the core of your communication.",
      long: "End-to-end conversational infrastructure: coordinated multi-agent setups, omnichannel presence, and continuous interaction-based refinement serving as your company's main communication layer.",
    },
  },
  products: {
    "punto-de-respuesta-rapida-automatizada": {
      name: "Automated Quick-Response Module",
      short:
        "A lightweight component that triggers instant automated replies to common questions on a digital channel.",
      features: [
        "5 preconfigured automated responses",
        "Keyword-based trigger detection",
        "Core conversation flow",
        "Quick implementation guide",
      ],
      purpose: "Prevents initial customer messages from going unanswered.",
    },
    "microasistente-de-informacion-comercial": {
      name: "Commercial Orientation Micro-Assistant",
      short:
        "A compact conversational system built to guide users through your product or service catalog in a structured way.",
      features: [
        "Guided Q&A sequence",
        "Welcome conversational menu",
        "Informational content organized by category",
        "Deployment ready for web or WhatsApp",
      ],
      purpose:
        "Helps visitors immediately understand what your business offers.",
    },
    "capturador-conversacional-de-datos": {
      name: "Conversational Lead Capturer",
      short:
        "An agent focused on turning open-ended chats into structured records of potential customers.",
      features: [
        "Structured data-collection chat flow",
        "Customizable fields (name, interest, contact info)",
        "Exportable database",
        "Automated response validation",
      ],
      purpose: "Turns everyday chats into organized sales opportunities.",
    },
    "evaluador-automatico-de-prospectos": {
      name: "Automated Prospect Qualifier",
      short:
        "A conversational system that gauges user intent through a targeted sequence of qualifying questions.",
      features: [
        "Dynamic qualification questionnaire",
        "Lead scoring model",
        "Automatic segmentation (high, medium, or low intent)",
        "Structured evaluation summary",
      ],
      purpose:
        "Filters and prioritizes prospects before routing them to the sales team.",
    },
    "asistente-conversacional-de-ventas-basico": {
      name: "Essential Conversational Sales Assistant",
      short:
        "An agent that walks users step by step through a streamlined purchase journey inside the chat.",
      features: [
        "Structured sales journey",
        "Predefined persuasive messaging",
        "Common FAQ handling",
        "Guided closing sequence",
      ],
      purpose: "Drives sales conversions without constant human oversight.",
    },
    "motor-de-atencion-automatizada-24-7": {
      name: "24/7 Continuous Support Engine",
      short:
        "A robust conversational platform delivering uninterrupted customer care powered by trained responses.",
      features: [
        "Custom business knowledge base",
        "Full conversational architecture",
        "Topic-organized responses",
        "Starter multichannel setup",
      ],
      purpose: "Ensures round-the-clock customer care even after office hours.",
    },
    "agente-inteligente-de-soporte-operativo": {
      name: "Intelligent Technical & Operational Support Agent",
      short:
        "A solution built to resolve technical issues and service questions without direct human escalation.",
      features: [
        "Technical troubleshooting repository",
        "Interactive diagnostic flow",
        "Issue-categorized responses",
        "Agent content update manual",
      ],
      purpose: "Significantly reduces the operational load on your support team.",
    },
    "red-conversacional-multicanal-unificada": {
      name: "Unified Multichannel Conversational Network",
      short:
        "A system connecting a single agent across multiple channels while maintaining consistent tone and accuracy.",
      features: [
        "Integration across 2 to 4 channels (web, WhatsApp, social)",
        "Centralized knowledge base",
        "Standardized conversation flow",
        "Basic monitoring dashboard",
      ],
      purpose:
        "Ensures your company responds with the same precision at every touchpoint.",
    },
    "sistema-de-venta-automatizada-por-conversacion-avanzada": {
      name: "Advanced Autonomous Conversational Sales System",
      short:
        "An agent engineered to run full sales cycles independently, addressing questions and handling objections.",
      features: [
        "End-to-end conversational sales funnel",
        "Structured persuasive argumentation",
        "Automated objection handling",
        "Conversion-optimized closing flow",
      ],
      purpose: "Converts conversations into closed sales autonomously.",
    },
    "ecosistema-de-agentes-inteligentes-especializados": {
      name: "Department-Specialized Agent Ecosystem",
      short:
        "An environment featuring multiple agents trained to handle specific functions across your organization.",
      features: [
        "3 to 6 specialized agents (sales, support, info, lead capture)",
        "Agent management console",
        "Editable knowledge base",
        "Integration with internal business systems",
      ],
      purpose:
        "Dedicates an automated assistant to each key area of your business.",
    },
    "infraestructura-autonoma-de-comunicacion-con-ia": {
      name: "Autonomous Enterprise AI Communication Infrastructure",
      short:
        "A comprehensive agent architecture operating as your company's core digital communication layer.",
      features: [
        "Full intelligent agent architecture",
        "Advanced multichannel integration",
        "Interaction-based learning mechanism",
        "Enterprise control dashboard",
        "Technical scalability documentation",
      ],
      purpose:
        "Enables your organization to run intelligent automated communication across every channel.",
    },
  },
  legal: {
    privacidad: {
      title: "Privacy Notice",
      note: `${legalUpdated} Base document; data controller details will be confirmed by the merchant.`,
      sections: [
        {
          h: "Data controller identity",
          p: `Codelaris (hereinafter "the merchant"), located at ${site.address}, is responsible for processing your personal data in accordance with Mexico's Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).`,
        },
        {
          h: "Data we collect",
          p: "We collect identification and contact details (name, email address, and phone number), as well as billing details needed to process your service purchase. We do not collect sensitive personal data.",
        },
        {
          h: "Purposes",
          p: "Primary purposes: processing your orders, issuing receipts, providing technical support, and following up on contracted services. Secondary purposes: sharing commercial updates about our solutions, which you may opt out of at any time.",
        },
        {
          h: "Data transfers",
          p: "Your information may only be shared with payment gateways and technology infrastructure providers strictly necessary to complete the transaction. We never sell your data to third parties.",
        },
        {
          h: "ARCO rights",
          p: `You may exercise your rights of Access, Rectification, Cancellation, and Opposition, or revoke your consent, by emailing ${site.email}.`,
        },
        {
          h: "Cookies",
          p: "We use cookies and similar technologies to operate the shopping cart and analyze platform usage. You can disable them in your browser settings.",
        },
        {
          h: "Changes",
          p: "Any updates to this notice will be published directly on this page.",
        },
      ],
    },
    terminos: {
      title: "Terms & Conditions",
      note: `${legalUpdated} Base document; subject to confirmation by the merchant.`,
      sections: [
        {
          h: "Scope",
          p: "These Terms & Conditions govern the contracting of intelligent agents and conversational systems offered by Codelaris through this website.",
        },
        {
          h: "Nature of services",
          p: "All listed solutions are digital services and involve no physical shipping. Once your purchase is complete, the Codelaris team coordinates the rollout of your contracted service with you.",
        },
        {
          h: "Pricing and taxes",
          p: "Prices are displayed in Mexican pesos (MXN) before taxes. At checkout, 16% VAT (IVA) is added in accordance with applicable tax law.",
        },
        {
          h: "Purchase and payment process",
          p: "Payment is processed through the gateway enabled on this site. Once payment is confirmed, you will receive a receipt and we will reach out to begin implementation.",
        },
        {
          h: "Service delivery",
          p: "Timelines and deliverables for each service match those described on its product page. Any additional scope is quoted separately.",
        },
        {
          h: "Intellectual property",
          p: "Delivered configurations and materials are licensed for client use as contracted. Codelaris's proprietary methodologies and tools remain the property of the merchant.",
        },
        {
          h: "Liability",
          p: "Codelaris is not liable for uses outside the agreed scope or for inaccurate information provided by the client.",
        },
        {
          h: "Governing law",
          p: "These terms are governed by the laws of the United Mexican States, under the jurisdiction of Mexico City.",
        },
      ],
    },
    reembolsos: {
      title: "Refund Policy",
      note: `${legalUpdated} Base document; subject to confirmation by the merchant.`,
      sections: [
        {
          h: "Digital services",
          p: "Because these are digital services whose preparation begins once payment is confirmed, refund requests are evaluated based on implementation progress.",
        },
        {
          h: "Before kickoff",
          p: "If you request cancellation before service configuration begins, 100% of the amount paid will be refunded.",
        },
        {
          h: "Work in progress",
          p: "If implementation is already underway, only the unexecuted proportional portion will be refunded, deducting work and resources already invested.",
        },
        {
          h: "Delivered services",
          p: "Once a service has been delivered and accepted, refunds do not apply except in cases of a verifiable defect attributable to Codelaris.",
        },
        {
          h: "How to request a refund",
          p: `Email ${site.email} with your order number and reason. We will respond within 5 business days. All refunds are issued to the original payment method.`,
        },
      ],
    },
  },
  orders: {
    networkError: "Network error",
  },
  cart: {
    addedToast: "Added to cart",
    drawerEyebrow: "Codelaris · Order summary",
    drawerTitle: "Your cart",
    drawerDescription: "Solutions added to your order",
    emptyTitle: "Your cart is currently empty.",
    emptyBody:
      "Browse the catalog and pick the tier that fits your current operation.",
    emptyCta: "Browse catalog",
    removeAria: (name: string) => `Remove ${name}`,
    subtotal: "Subtotal",
    iva: "VAT (16%)",
    total: "Total",
    viewCart: "View cart",
    checkout: "Checkout",
  },
  contactForm: {
    subjects: {
      informacion: "Agent details",
      cotizacion: "Custom agent quote",
      soporte: "Order support",
      facturacion: "Billing & invoicing",
      alianzas: "Partnerships & distribution",
      otro: "Other inquiry",
    },
    validation: {
      name: "Enter your full name.",
      email: "Enter a valid email address.",
      phone: "Enter a 10-digit phone number.",
      subject: "Select a subject.",
      message: "Please share a bit more context (at least 20 characters).",
      privacy: "We need your consent to reply to you.",
    },
    unknownAgent: "Not sure yet",
    mailSubjectPrefix: "Contact",
    toastSuccessTitle: "Message received",
    toastSuccessDesc: "We'll get back to you very soon.",
    toastErrorTitle: "Could not send message",
    toastErrorDesc: "Check your connection or email us directly.",
    sent: {
      eyebrow: "Message received",
      thanks: (firstName: string) => `Thank you, ${firstName}.`,
      bodyStart: "We received your inquiry regarding",
      bodyMiddle: "We'll reply to",
      bodyEnd: "within 24 business hours.",
      sendAnother: "Send another inquiry",
      viewCatalog: "Browse catalog",
    },
    fields: {
      name: "Full name",
      email: "Email address",
      emailPlaceholder: "you@company.com",
      phone: "Phone",
      phonePlaceholder: "55 1234 5678",
      company: "Company",
      subject: "Subject",
      subjectPlaceholder: "How can we help?",
      agent: "Solution of interest",
      agentPlaceholder: "Choose a solution",
      message: "Message",
      messagePlaceholder:
        "Tell us about your business, your current channels, and what workflows you want to automate…",
      messageHint: (len: number) => `${len} / 20 characters minimum`,
    },
    privacyPrefix: "I accept the",
    privacyLink: "Privacy Notice",
    privacySuffix:
      "and authorize Codelaris to contact me using the details provided.",
    errorBannerStart: "Something went wrong sending the form. You can",
    errorBannerLink: "send it from your email client",
    errorBannerEnd: "to",
    sending: "Sending…",
    submit: "Send inquiry",
    sentTo: "Sent to",
  },
  home: {
    hero: {
      eyebrow: "Intelligent systems · Conversational AI",
      headlineBefore: "Agents that converse, qualify, and",
      headlineHighlight: "close deals",
      lead: "From instant replies to autonomous communication infrastructure. We build AI agents that assist customers, qualify leads, and close sales across every channel—without constant manual oversight.",
      demoCaption: "Live simulation of the qualification flow",
      stats: [
        { k: "11", v: "Available solutions" },
        { k: "3", v: "Operating tiers" },
      ],
    },
    chatDemo: {
      agentName: "Codelaris Assistant",
      online: "online",
      responseLabel: "Response ·",
      qualifiedLabel: "Lead scored ·",
      qualifiedHigh: "high",
      script: [
        { from: "user", text: "Hi, do you have options for WhatsApp?" },
        {
          from: "agent",
          text: "Of course. I can match you based on your daily message volume. How many chats do you get per day?",
        },
        {
          from: "user",
          text: "Around 200, and I need it to qualify leads.",
        },
        {
          from: "agent",
          text: "Great: the Automated Prospect Qualifier scores every contact and segments them before reaching sales.",
        },
      ],
    },
    capabilities: {
      channels: [
        "WhatsApp",
        "Website",
        "Instagram",
        "Messenger",
        "Telegram",
        "Email",
        "Embedded widget",
        "CRM",
      ],
      eyebrow: "What a Codelaris agent does",
      title: "One conversational architecture, four core jobs.",
      body: "A single agent handles the entire conversation lifecycle—from the initial hello to closing—without fragmenting workflows across tools or teams.",
      codeComment: "// autonomous operation",
      items: [
        {
          ix: "01",
          title: "Respond",
          body: "Replies to the first message immediately using keyword flows, ensuring no customer is left waiting.",
          tag: "respond()",
        },
        {
          ix: "02",
          title: "Capture",
          body: "Turns every dialogue into a structured record with name, interest, and contact info ready to export.",
          tag: "capture()",
        },
        {
          ix: "03",
          title: "Qualify",
          body: "Gauges prospect intent with key questions and segments leads before routing them to sales.",
          tag: "qualify()",
        },
        {
          ix: "04",
          title: "Close",
          body: "Guides the purchase, handles objections, and closes deals autonomously across web, WhatsApp, and social.",
          tag: "close()",
        },
      ],
    },
    features: {
      srHeading: "Detailed agent capabilities",
      items: [
        {
          fig: "Fig. 01",
          caption: "Always-on support architecture",
          image: "/images/media/server-violet.webp",
          eyebrow: "Uninterrupted service",
          title: "Your business responds even after hours.",
          body: "The 24/7 Continuous Support Engine runs trained conversations built on your company's knowledge base, organized by topic across channels. No customer waits for office hours to get help.",
          ticks: [
            "Dedicated knowledge base",
            "End-to-end conversational architecture",
            "Multichannel integration",
          ],
          href: "/producto/motor-de-atencion-automatizada-24-7",
          cta: "Explore 24/7 Support Engine",
        },
        {
          fig: "Fig. 02",
          caption: "Autonomous sales funnel",
          image: "/images/media/ai-brain.webp",
          eyebrow: "From chat to close",
          title: "Agents that handle objections and close the sale.",
          body: "The Advanced Autonomous Sales System executes the full commercial funnel: persuasive messaging, objection handling, and an optimized closing sequence. Turns chats into sales with zero manual intervention.",
          ticks: [
            "Complete conversational funnel",
            "Automated objection handling",
            "Optimized closing sequence",
          ],
          href: "/producto/sistema-de-venta-automatizada-por-conversacion-avanzada",
          cta: "Explore Advanced Sales System",
          chip: { eyebrow: "Conversion", title: "Autonomous close" },
        },
      ],
    },
    tiersSection: {
      eyebrow: "Catalog",
      titleLine1: "Three tiers.",
      titleHighlight: "Eleven",
      titleLine2End: "solutions.",
      viewAll: "Browse full catalog",
      addAria: (name: string) => `Add ${name} to cart`,
      viewTier: (name: string) => `Explore ${name} tier`,
    },
    ctaBand: {
      eyebrow: "Start today",
      title: "Your next conversation can be handled by an agent.",
      body: "Pick the tier your business needs today and expand capabilities as your operation grows.",
      primaryCta: "Browse catalog",
      secondaryCta: "Contact us",
    },
  },
  shop: {
    priceSuffix: "MXN + VAT",
    qtyDefaultLabel: "Quantity",
    qtyDecrease: "Decrease quantity",
    qtyIncrease: "Increase quantity",
    qtyAria: (name: string) => `Quantity for ${name}`,
    addToCart: "Get agent",
    inCartSuffix: "in your cart ·",
    hire: "Select",
    hireAria: (name: string) => `Add ${name} to cart`,
    detail: "Details",
    detailAria: (name: string) => `View details for ${name}`,
    allTab: "All",
    filterAria: "Filter by tier",
    showingResults: (count: number) =>
      `Showing ${count} ${count === 1 ? "solution" : "solutions"}`,
    sortAria: "Sort catalog",
    sortDefault: "Recommended order",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    sortName: "Name (A–Z)",
    customCard: {
      eyebrow: "Tailor-made",
      title: "Custom agent",
      body: "Need a different workflow? We build a custom agent tailored to your channels, data sources, and sales process.",
      cta: "Request a quote",
      amountLabel: "Amount (MXN + VAT)",
      amountPlaceholder: "e.g., 8500",
      amountError: "Please enter a valid amount (minimum $100 MXN).",
      conceptLabel: "Concept (optional)",
      conceptPlaceholder: "e.g., CRM Integration",
      addCta: "Add to Cart",
      quoteLink: "Would you prefer to request a quote?",
    },
  },
  notFound: {
    errorPrefix: "error",
    errorLabel: ": route not found",
    title: "This route doesn't lead to any conversation.",
    body: "The link you're looking for isn't available or has moved. Let's head back to the start.",
    homeCta: "Back to home",
    catalogCta: "Browse catalog",
  },
  pages: {
    contact: {
      crumb: "Contact",
      title: "Let's talk",
      lead: "Tell us which processes you want to automate and we'll help you choose the right agent—or design one tailored to your operation.",
      formTitle: "Send us an inquiry",
      directEmailLabel: "Direct email",
      writeNow: "Write now",
      phoneLabel: "Phone",
      hoursLabel: "Business hours",
      hoursValue: "Monday to Friday · 9:00 AM – 6:00 PM (CDMX)",
      hoursNote: "Of course, our agents operate 24/7.",
      officeLabel: "Office",
      faqHeading: "Frequently asked questions",
      faqs: [
        {
          q: "How long does implementation take?",
          a: "Essential modules go live within days; Professional and Enterprise tiers depend on scope and the channels to integrate.",
        },
        {
          q: "Do you issue tax invoices?",
          a: "Yes. We issue CFDI 4.0 invoices; simply enter your tax details at checkout or send them after your purchase.",
        },
        {
          q: "Can I combine different agents?",
          a: "Of course. You can bundle multiple agents from different tiers in a single order and scale whenever your business needs it.",
        },
      ],
    },
    tier: {
      catalogCrumb: "Catalog",
      tierPrefix: "Tier",
      agentsStat: "Solutions",
      fromStat: "From",
      toStat: "Up to",
      viewAll: "View full catalog",
    },
    product: {
      homeCrumb: "Home",
      tierScale: (index: string) => `Tier ${index} / 03`,
      tierPrefix: (name: string) => `${name} Tier`,
      priceNote:
        "Prices in Mexican pesos (MXN). 16% VAT (IVA) is added at checkout.",
      assurances: [
        "100% digital service · no physical shipping",
        "Rollout coordinated after payment",
        "CFDI tax invoicing available",
      ],
      categoryLabel: "Category:",
      descriptionEyebrow: "Specifications",
      includesHeading: "What this agent includes",
      purposeEyebrow: "Core purpose",
      relatedHeading: "Related solutions",
      viewTier: (name: string) => `Explore ${name} tier →`,
    },
    orderConfirmed: {
      notFoundTitle: "We couldn't find this order.",
      notFoundBody:
        "If you just completed your purchase, check your inbox or reach out at",
      notFoundCta: "Back to catalog",
      eyebrow: "Order recorded",
      thanks: (name: string) => `Thank you, ${name}!`,
      cardSummary: (brand: string, last4: string, email: string) =>
        `Your payment with ${brand} •••• ${last4} has been recorded. We sent the receipt to ${email}.`,
      orderNumberLabel: "Order ID",
      dateLabel: "Date",
      totalLabel: "Total",
      detailHeading: "Order summary",
      subtotal: "Subtotal",
      iva: "VAT (16%)",
      total: "Total",
      customerHeading: "Customer details",
      billingHeading: "Billing details",
      noInvoice: "No invoice requested.",
      nextStepsHeading: "Next steps",
      nextSteps: [
        {
          t: "Email confirmation",
          d: "You'll receive your order summary and, if requested, your CFDI invoice.",
        },
        {
          t: "Kickoff session",
          d: "Our team will reach out within 24 business hours to begin setup.",
        },
        {
          t: "Go live",
          d: "We train, test, and deploy your agent across the agreed channels.",
        },
      ],
      questions: "Questions about your order?",
      mailSubject: (id: string) => `Order ${id}`,
      keepExploring: "Keep exploring",
      goHome: "Back to home",
    },
    catalog: {
      crumb: "Catalog",
      title: "Solution catalog",
      lead: "Eleven intelligent agents ranging from instant replies to autonomous infrastructure. All prices in MXN + VAT.",
    },
    cart: {
      crumb: "Cart",
      title: "Cart",
      lead: (count: number) =>
        `${count} ${count === 1 ? "solution ready" : "solutions ready"} to order. Review quantities before continuing.`,
      emptyTitle: "Your cart is empty.",
      emptyBody:
        "Choose a solution from the catalog to get started. You can combine multiple tiers in one order.",
      emptyCta: "Browse catalog",
      colAgent: "Solution",
      colQty: "Quantity",
      colAmount: "Amount",
      eachSuffix: "ea.",
      removeAria: (name: string) => `Remove ${name}`,
      removeLabel: "Remove",
      continueShopping: "Continue browsing",
      clearCart: "Clear cart",
      summaryHeading: "Order summary",
      subtotal: "Subtotal",
      iva: "VAT (16%)",
      delivery: "Delivery",
      deliveryValue: "Digital · free",
      total: "Total",
      proceedCta: "Proceed to checkout",
      secureBadge: "Secure checkout · MXN",
    },
    checkout: {
      cartCrumb: "Cart",
      payCrumb: "Checkout",
      title: "Checkout",
      lead: "Enter your details to activate your agents. Amounts in MXN; 16% VAT is included in the total.",
      steps: ["Cart", "Details & payment", "Confirmation"],
      emptyTitle: "Nothing to pay for yet.",
      emptyBody: "Add at least one solution to your cart to proceed to checkout.",
      emptyCta: "Go to catalog",
      validationToastTitle: "Check highlighted fields",
      validationToastDesc: (count: number) =>
        `${count} ${count === 1 ? "field requires" : "fields require"} attention.`,
      validation: {
        firstName: "Enter your first name.",
        lastName: "Enter your last name.",
        email: "Enter a valid email address.",
        phone: "Enter a 10-digit phone number.",
        address: "Enter your street address.",
        state: "Select a state.",
        city: "Enter your city.",
        zip: "ZIP code must be 5 digits.",
        rfc: "Invalid RFC (12 or 13 characters).",
        legalName: "Enter the legal business name.",
        taxRegime: "Select a tax regime.",
        cfdiUse: "Select a CFDI use.",
        taxZip: "Tax ZIP code must be 5 digits.",
        cardNumber: "Invalid card number.",
        cardName: "Enter the name as it appears on the card.",
        cardExp: "Invalid expiration date (MM/YY).",
        cardCvv: (len: number) => `CVV must be ${len} digits.`,
        terms: "You must accept the terms to continue.",
      },
      paymentErrors: {
        declined:
          "Payment was declined by your bank. Please check your card details or try another card.",
        gatewayError:
          "We could not reach the payment gateway. Please try again in a moment.",
        generic: "An error occurred while processing your payment. Please try again.",
      },
      sections: {
        contact: {
          step: "01",
          title: "Contact details",
          desc: "We'll send your confirmation and coordinate onboarding through these details.",
        },
        billing: {
          step: "02",
          title: "Billing & invoicing",
          desc: "Billing address and Mexican tax details (CFDI 4.0), if needed.",
        },
        payment: {
          step: "03",
          title: "Payment method",
          desc: "Protected transactions processed in Mexican pesos (MXN).",
        },
        notes: {
          step: "04",
          title: "Additional notes",
          desc: "Optional: share details about your operation to speed up setup.",
        },
      },
      fields: {
        firstName: "First name",
        lastName: "Last name",
        email: "Email address",
        emailPlaceholder: "you@company.com",
        phone: "Phone",
        phonePlaceholder: "55 1234 5678",
        company: "Company",
        address: "Street address",
        addressPlaceholder: "222 Reforma Ave, Suite 4",
        state: "State",
        statePlaceholder: "Select",
        city: "City",
        zip: "ZIP code",
        requireInvoice: "Request tax invoice (CFDI 4.0)",
        requireInvoiceDesc:
          "Issued based on your Tax Status Certificate (Constancia de Situación Fiscal).",
        rfc: "RFC",
        legalName: "Legal business name",
        taxRegime: "Tax regime",
        taxRegimePlaceholder: "Select your tax regime",
        cfdiUse: "CFDI use",
        cfdiUsePlaceholder: "Select",
        taxZip: "Tax ZIP code",
        cardOption: "Credit or debit card",
        cardNumber: "Card number",
        cardName: "Name on card",
        cardExp: "Expiration",
        cardCvv: "CVV",
        notesLabel: "Notes",
        notesPlaceholder:
          "Primary channel (WhatsApp, web, social), estimated message volume, business hours…",
      },
      regimenes: [
        "601 · General Corporate Tax Regime",
        "603 · Non-Profit Legal Entities",
        "605 · Wages and Salaries",
        "606 · Leasing",
        "612 · Individuals with Business and Professional Activities",
        "621 · Tax Incorporation Regime",
        "626 · Simplified Trust Regime (RESICO)",
      ],
      usosCfdi: [
        "G03 · General expenses",
        "G01 · Acquisition of goods",
        "I04 · Computer equipment and accessories",
        "S01 · Without tax effects",
      ],
      summary: {
        headerCount: (count: number) =>
          `Your order · ${count} ${count === 1 ? "solution" : "solutions"}`,
        edit: "Edit",
        subtotal: "Subtotal",
        iva: "VAT (16%)",
        totalLabel: "Total MXN",
        termsStart: "I have read and accept the",
        termsLink: "Terms & Conditions",
        termsMiddle1: ",",
        privacyLink: "Privacy Notice",
        termsMiddle2: "and",
        refundsLink: "Refund Policy",
        payAmount: (amount: string) => `Pay ${amount}`,
        tlsBadge: "TLS encryption · Protected data",
        demoNote:
          "Demo gateway active: no real charge is made. We will log your order and contact you to confirm payment.",
        backToCart: "Back to cart",
      },
      processing: {
        title: "Processing your order…",
        subtitle: "Please do not close this tab",
      },
    },
  },
};