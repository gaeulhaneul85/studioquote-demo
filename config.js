/* ============================================================
   StudioQuote v1.3.5 · configuration
   Edit this file to make the template yours. Everything else
   (index.html, assets) can stay as it is.
   Prices are plain numbers with a dot for decimals: 1800 or 99.49.
   No commas, currency symbols, or spaces inside a number. If any price has cents,
   every amount is shown with two decimal places; otherwise whole numbers.
   Currencies without decimals (KRW, JPY) always show whole amounts, rounded
   to the whole unit before they are added, so the lines always match the total.
   Timelines (weeks, weeksPerUnit, minWeeks) are plain finite numbers too: strings such as
   "2,5" or "0,5" are rejected by the page notice, so use 2.5 or 0.5. Use at most
   two decimal places (0.25, not 0.125). Leave quote.minWeeks out to use 1 week.
   Set quote.email to your own address: while it is blank or still the sample
   address, the Email button and the footer mailto link stay off.
   ============================================================ */
window.STUDIOQUOTE_CONFIG = {

  /* Page title, description, and language */
  meta: {
    lang: "en",
    title: "Mira Voss · Brand & Web Design",
    description: "Brand identity and website design by Mira Voss, an independent designer in Rotterdam. Build a live project estimate and see the price before we talk."
  },

  /* Colors. Keep text and background pairs at 4.5:1 or better.
     "accent" is the button/selection color; "accent-text" is the accent color
     adjusted so accent text, badges, and check marks stay readable on cards
     (4.5:1 or better on #FFFFFF and #F6F4EF in the light theme). */
  theme: {
    default: "light",            // "light" or "dark"
    respectSystem: true,         // follow the visitor's system setting on first visit
    storageKey: "studioquote-theme",
    light: {
      "bg": "#FAFAF8",
      "surface": "#FFFFFF",
      "ink": "#141413",
      "muted": "#5B5953",
      "line": "#DAD5CA",
      "line-strong": "#868175",
      "accent": "#3F5D45",
      "accent-ink": "#FFFFFF",
      "accent-soft": "#E6ECE3",
      "accent-text": "#3F5D45",
      "error": "#9A3B2A",
      "shadow": "0 16px 40px rgba(20, 20, 19, 0.08)"
    },
    dark: {
      "bg": "#131312",
      "surface": "#1B1B19",
      "ink": "#F2F0E9",
      "muted": "#ABA79C",
      "line": "#322F2A",
      "line-strong": "#807C72",
      "accent": "#A8C499",
      "accent-ink": "#131312",
      "accent-soft": "#232E25",
      "accent-text": "#A8C499",
      "error": "#F0A08D",
      "shadow": "0 16px 40px rgba(0, 0, 0, 0.4)"
    }
  },

  /* Interface labels that appear in more than one place */
  ui: {
    skipToContent: "Skip to content",
    navLabel: "Primary",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    headerCta: "Start a quote",
    backToTop: "Back to top",
    opensInNewTab: "opens in a new tab"
  },

  brand: {
    name: "Mira Voss"
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Quote", href: "#quote" },
    { label: "FAQ", href: "#faq" }
  ],

  hero: {
    titleLines: [
      "Brand and web design,",
      "with the price in the open."
    ],
    lede: "I'm Mira Voss, an independent designer in Rotterdam. Pick a base package, add what you need, and see a working estimate before we ever talk.",
    primaryCta: { label: "Build an estimate", href: "#quote" },
    secondaryCta: { label: "See selected work", href: "#work" },
    availability: "Booking from February 2027",
    facts: [
      { label: "Based in", value: "Rotterdam, NL" },
      { label: "Working with", value: "Clients worldwide" },
      { label: "Next opening", value: "February 2027" },
      { label: "Typical project", value: "3–6 weeks" }
    ]
  },

  work: {
    title: "Selected work",
    lede: "Six sample projects in identity, web, and editorial design. Each one began with a single question about what the business needed to say.",
    projects: [
      {
        title: "Halden Ceramics",
        info: "Brand identity · 2026",
        image: "assets/work/work-01.png",
        alt: "Halden Ceramics brand identity: a speckled stoneware vase with dried flowers, a bowl and a cup beside embossed letterhead, an envelope and a monogram card on a linen-covered table by a window.",
        url: ""
      },
      {
        title: "Northline Coffee",
        info: "Packaging & website · Concept project",
        image: "assets/work/work-02.png",
        alt: "Northline Coffee concept project: a kraft coffee bag with a dark label beside a brand website mockup with a large serif headline and a cup of black coffee on warm paper.",
        url: ""
      },
      {
        title: "Studio Arché",
        info: "Website design · 2025",
        image: "assets/work/work-03.png",
        alt: "Studio Arché website on a laptop showing a concrete and timber house, beside a rolled drawing, a floor plan, brass rulers and stone samples on a travertine desk.",
        url: ""
      },
      {
        title: "The Silent Volume",
        info: "Editorial design · 2025",
        image: "assets/work/work-04.png",
        alt: "The Silent Volume magazine spread open on a wooden table: a photo of a concrete arched courtyard on the left page, and the serif headline The Silent Volume with its subtitle on a clean white right page.",
        url: ""
      },
      {
        title: "Artisan Sourdough",
        info: "Identity & signage · 2025",
        image: "assets/work/work-05.png",
        alt: "Artisan Sourdough bakery packaging: kraft paper bags sealed with a dark green wheat stamp, an opened bag showing a loaf, a scored round sourdough on a linen cloth, and a brass Daily Sourdough menu sign with bread names and prices.",
        url: ""
      },
      {
        title: "Marlow Studio",
        info: "Art direction · 2025",
        image: "assets/work/work-06.png",
        alt: "Marlow Studio art direction flat lay: a vintage camera, folded linen swatches in sage, ochre and charcoal, matching color swatch cards, torn handmade paper sheets, a pencil and dried flowers on plaster.",
        url: ""
      }
    ]
  },

  services: {
    title: "Services",
    lede: "Three ways to work together. Every package includes a written scope, two rounds of revisions, and a handover you can keep using after launch.",
    fromLabel: "From",
    ctaLabel: "Start with this package",
    packages: [
      {
        baseId: "brand",
        featured: false,
        description: "A clear identity for a small team: how you look and sound everywhere, decided once and written down.",
        includes: [
          "Logo and wordmark files",
          "Type and color system",
          "20-page brand guide",
          "Two rounds of revisions"
        ]
      },
      {
        baseId: "web",
        featured: true,
        flag: "Most booked",
        description: "A focused website that tells visitors what you do and makes the next step obvious. Designed and built.",
        includes: [
          "Up to five responsive pages",
          "Static build, ready to host",
          "Page copy review",
          "Two rounds of revisions"
        ]
      },
      {
        baseId: "bundle",
        featured: false,
        description: "Identity and website planned together, so the name, the voice, and the pages ship in one piece.",
        includes: [
          "Everything in Brand Identity",
          "Everything in Website Design",
          "One combined handover",
          "Two rounds of revisions"
        ]
      }
    ]
  },

  quote: {
    title: "Build your estimate",
    lede: "Choose a base package and add what you need. The total and timeline update as you go. Nothing is sent until you choose to email it.",
    baseLegend: "Base package",
    addonsLegend: "Add-ons",
    projectLabel: "Project name (optional)",
    projectPlaceholder: "e.g. Northline Coffee website",
    /* Amounts and the date follow quote.locale and quote.currency through the browser's
       Intl API. Currencies without decimals (KRW, JPY, and similar) always show whole amounts. */
    currency: "USD",
    locale: "en-US",
    /* Your contact address. While this is missing, blank, or still the sample
       address, the Email button and footer contact link are off in the template;
       Copy estimate keeps working. Put your own address here to enable email. */
    email: "hello@miravoss.studio",
    /* The timeline never drops below minWeeks. 0 is allowed (no floor); leave the
       key out and the floor is 1 week. */
    minWeeks: 2,

    /* Quantity control. Set enabled: false to hide it and remove it from the math.
       baseIds optionally limits the control to the base packages listed here (their ids
       from quote.base). Leave baseIds out, or set it to [], to apply extra pages to
       every package. The label shows the unit price (price with quote.currency and
       quote.locale) and the time added per page from weeksPerUnit automatically, for
       example "Extra pages · $260 / page · +0.5 wk/page".
       min and max are whole numbers, 0 or more, with min the same as or less than max.
       Leave them out to use the default range 0 to 12 (min 13 with max left out
       is rejected as 13 > 12). */
    quantity: {
      enabled: true,
      label: "Extra pages",
      description: "For Website Design and Brand + Website (longer than five pages). Priced per page.",
      baseIds: ["web", "bundle"],
      price: 260,
      weeksPerUnit: 0.5,
      min: 0,
      max: 12
    },

    /* Base packages. price is added to the total; weeks is the starting timeline. */
    base: [
      { id: "brand", name: "Brand Identity", price: 1800, weeks: 3, description: "Logo, wordmark, type and color system." },
      { id: "web", name: "Website Design", price: 2400, weeks: 4, description: "Up to five responsive pages, built and ready to host." },
      { id: "bundle", name: "Brand + Website", price: 3900, weeks: 6, description: "Identity and site together, one combined handover." }
    ],

    /* Add-ons. weeks can be negative (Priority schedule shortens the timeline).
       The total timeline never drops below minWeeks. */
    addons: [
      { id: "copy", name: "Copywriting", price: 600, weeks: 1, description: "Page copy written from one interview, with one round of edits." },
      { id: "motion", name: "Basic motion", price: 500, weeks: 1, description: "Scroll and hover details in CSS and plain JavaScript." },
      { id: "cms", name: "CMS setup", price: 450, weeks: 1, description: "A simple editor for text and images on a new or existing website, so you can update pages yourself." },
      { id: "priority", name: "Priority schedule", price: 700, weeks: -1, description: "Your project moves to the front of the queue. The total timeline never drops below the minimum estimate timeline." }
    ],

    summaryTitle: "Your estimate",
    totalLabel: "Estimated total",
    timelineLabel: "Estimated timeline",
    copyLabel: "Copy estimate",
    copiedLabel: "Copied",
    copiedMessage: "Estimate copied to clipboard.",
    copyFailedMessage: "Copy was blocked by the browser. Select the estimate text and copy it manually.",
    emailLabel: "Email this estimate",
    resetLabel: "Reset",
    resetMessage: "Estimate reset.",
    note: "Estimates are for planning. The final scope, price, and dates are confirmed in a written proposal.",
    validity: "Estimate valid for 30 days.",
    /* Wording of the copied / emailed estimate. Translate these to match quote.locale. */
    summary: {
      heading: "Project estimate",
      project: "Project",
      prepared: "Prepared",
      basePackage: "Base package",
      addOns: "Add-ons",
      noAddOns: "Add-ons: none",
      estimatedTotal: "Estimated total",
      estimatedTimeline: "Estimated timeline",
      week: "week",
      weeks: "weeks",
      noChange: "No change"
    },
    emailSubject: "Project estimate: {package}"
  },

  faq: {
    title: "Questions, answered",
    lede: "Six answers about estimates, timelines, and how a project starts.",
    items: [
      {
        q: "How accurate is the estimate?",
        a: "It is built from the same rates I use for written proposals. Small details can move the number, but most projects land within about 10 percent of this figure."
      },
      {
        q: "What happens after I email the estimate?",
        a: "I reply within two working days with a short written proposal and a start date. Nothing is booked until you approve it in writing."
      },
      {
        q: "Can I change the scope later?",
        a: "Yes. Changes are priced at the same rates, and I send an updated estimate before the new work starts. Timeline changes are agreed first."
      },
      {
        q: "How do payments work?",
        a: "Half at kickoff and half at handover, by bank transfer or card. For projects over four weeks, I split the payments into three monthly invoices."
      },
      {
        q: "What do you need from me to start?",
        a: "A short brief, a list of sites you like and do not like, and the name of who can approve decisions. I send a simple brief form after you approve the proposal."
      },
      {
        q: "Do you work with clients in other time zones?",
        a: "Yes. Over half of my projects are remote. I keep a two-hour window of overlap each day and send progress notes every Friday."
      }
    ]
  },

  footer: {
    note: "Brand and web design for small studios, makers, and independent firms.",
    contactTitle: "Contact",
    indexTitle: "Index",
    rights: "All rights reserved.",
    credit: "Built with StudioQuote v1.3.5"
  }
};
