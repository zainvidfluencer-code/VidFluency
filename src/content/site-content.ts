export const siteContent = {
  name: "Vidfluencer",
  domain: "Vidfluencer.io",
  url: "https://vidfluencer.io",
  logo: "/vidfluencer-icon.svg",
  calendlyUrl: "https://calendly.com/milsonneill/30min",
  social: {
    tiktok: {
      label: "TikTok",
      handle: "@vidfluencer",
      url: "https://www.tiktok.com/@vidfluencer",
    },
    instagram: {
      label: "Instagram",
      handle: "@vidfluencer.io",
      url: "https://www.instagram.com/vidfluencer.io",
    },
  },
  navigation: [
    { label: "Case studies", href: "#case-studies" },
    { label: "Services", href: "#services" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "UGC for ambitious brands",
    headline: "Top-tier UGC. Four languages. Zero agency fees.",
    description:
      "Work with qualified creators across English, Spanish, French and German. We run the campaign. Brands pay no agency fee.",
    badge: "100% free for brands",
    proof: "150+ qualified Tier 1 creators · 6B+ lifetime views · 2,600+ vetted creators",
  },
  stats: [
    { value: 150, suffix: "+", label: "qualified Tier 1 creators" },
    { value: 6, suffix: "B+", label: "combined lifetime views" },
    { value: 2600, suffix: "+", label: "in our wider vetted community" },
    { value: 4, suffix: "", label: "languages: English, Spanish, French, German" },
  ],
  freeForBrands: {
    heading: "Your agency fee is $0.",
    explanation:
      "Brands pay us nothing. We earn commission from creators only, so our incentive is to find the right creators and help the campaign perform.",
    traditional: {
      label: "Traditional agency",
      items: ["Retainers", "Markups", "Hidden fees"],
    },
    vidfluencer: {
      label: "Vidfluencer",
      items: ["$0 agency fees", "No retainers", "No markups"],
    },
    note:
      "Creator content is paid for by the brand at the rate agreed for each campaign. Free means no agency fee.",
  },
  creatorNetwork: {
    heading: "A vetted network, built for the brief.",
    description:
      "Choose from 150+ qualified Tier 1 creators and a wider community of 2,600+ vetted creators. Tier 1 describes the quality of their content, reliability and performance history.",
    vetting:
      "We look at content quality, reliability and performance history when matching creators to a campaign.",
    languages: ["English", "Spanish", "French", "German"],
    locationLabel: "Creator / audience location split",
    locations: [
      { country: "USA", percentage: 60 },
      { country: "UK", percentage: 20 },
      { country: "Spain", percentage: 10 },
      { country: "France", percentage: 5 },
      { country: "Germany", percentage: 5 },
    ],
  },
  caseStudies: [
    {
      id: "revizely",
      name: "Revizely",
      type: "End-to-end campaign",
      metric: "8,000%",
      metricLabel: "increase in sign-ups",
      details: ["$12,000 campaign budget", "Now valued at $2.52M"],
      layout: "featured",
    },
    {
      id: "capcut",
      name: "CapCut",
      type: "Cross-language campaign · In progress",
      metric: "200M+",
      metricLabel: "forecast views",
      details: ["200+ creators onboarded"],
      layout: "blue",
    },
    {
      id: "kori",
      name: "Kori",
      type: "Language-learning app · Creator sourcing",
      metric: "100+",
      metricLabel: "Tier 1 creators sourced",
      details: [],
      layout: "paper",
    },
    {
      id: "volo",
      name: "Volo",
      type: "Paid ads campaign",
      metric: "$300K+",
      metricLabel: "revenue helped bring in",
      details: ["Campaign with 4 creators"],
      layout: "wide",
    },
  ],
  services: [
    {
      number: "01",
      name: "End-to-end campaign management",
      description: "From creator selection through content delivery, we run the campaign with you.",
    },
    {
      number: "02",
      name: "Creator sourcing",
      description: "Find qualified Tier 1 creators who fit your product, audience and brief.",
    },
    {
      number: "03",
      name: "Multi-language UGC",
      description: "Build creator campaigns in English, Spanish, French and German.",
    },
    {
      number: "04",
      name: "Paid ads creative",
      description: "Make creator-led content for paid campaigns, with terms agreed per campaign.",
    },
  ],
  process: [
    {
      number: "01",
      title: "Book a 30-minute call",
      description: "Tell us about your product, goals, timing and target markets.",
    },
    {
      number: "02",
      title: "We match the creators",
      description: "We bring you vetted Tier 1 creators who fit the campaign brief.",
    },
    {
      number: "03",
      title: "Creators make the content",
      description: "Creators produce the work and deliverables agreed for the campaign.",
    },
    {
      number: "04",
      title: "Launch and scale",
      description: "Put the content to work, learn from the results and plan what comes next.",
    },
  ],
  faqs: [
    {
      question: "How much does it cost for brands?",
      answer: "Fully free. We work on commission with creators only.",
    },
    {
      question: "What is the minimum contract size?",
      answer: "Usually $20k/month. We occasionally accept lower contracts if needed.",
    },
    {
      question: "What does “Tier 1” mean?",
      answer:
        "Tier 1 describes creators selected for the quality of their content, reliability and performance history. We match creators to the needs of each campaign.",
    },
    {
      question: "Which languages and countries do you cover?",
      answer:
        "We work in English, Spanish, French and German. The stated creator/audience location split is USA 60%, UK 20%, Spain 10%, France 5% and Germany 5%.",
    },
    {
      question: "How are creators vetted?",
      answer:
        "We assess content quality, reliability and performance history when matching creators to a campaign.",
    },
    {
      question: "How fast can a campaign launch?",
      answer:
        "Timing depends on the brief, language mix, creator availability and approval timeline. After we understand the brief, we can outline a realistic schedule.",
    },
    {
      question: "Can you run paid ads (Spark Ads / whitelisting) with creators?",
      answer:
        "We have run paid ads with creators. Spark Ads, whitelisting and creator permissions are agreed for each campaign.",
      // TODO: confirm exact platform coverage and the creator permissions workflow before publishing.
    },
    {
      question: "Who owns the content and what are the usage rights?",
      answer:
        "Content ownership and usage rights are agreed per campaign before production. Confirm the scope, channels, territory and term in writing for each campaign.",
      // TODO: confirm standard terms and whether brands receive ownership or a license.
    },
    {
      question: "Do you work with apps, e-commerce and DTC brands?",
      answer:
        "Yes. We support apps, e-commerce and direct-to-consumer brands where the campaign is a fit. Share your product and audience on the call.",
    },
    {
      question: "Do brands pay creators for content?",
      answer:
        "Yes. Brands pay creators for their content and work at the rate agreed for each campaign. Vidfluencer's agency fee is free for brands.",
    },
    {
      question: "How do we get started?",
      answer:
        "Book a free 30-minute call. We’ll talk through your product, goals, campaign budget and next steps.",
    },
  ],
  footerDescription: "UGC creator campaigns for brands, across four languages.",
  legal: {
    privacyTitle: "Privacy policy",
    termsTitle: "Terms",
    placeholder:
      "This page is a launch placeholder. Replace it with Vidfluencer’s approved legal copy before publishing the website.",
  },
} as const;
