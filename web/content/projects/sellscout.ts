import type { Project } from "@/content/types";

/**
 * SellScout — a multi-tenant CRM for companies that sell through ad
 * campaigns, qualifying leads inside WhatsApp before a rep ever sees them.
 *
 * Still in build, so the case covers the system and its screens rather
 * than results it has not earned yet. The public site is deliberately out
 * of scope: it is being redrawn.
 */
export const sellscout: Project = {
  slug: "sellscout",
  title: { lead: "SellScout", rest: "" },
  summary:
    "A CRM that qualifies leads inside WhatsApp, by rules each company writes itself — never by AI. Design system, product design and the screens.",
  category: "Product Design · Design System",
  year: "2026",
  tags: ["Product Design", "Design System", "UX/UI", "Interface Copy"],
  brand: { bg: "#c1f42e", ink: "#111318" },

  cover: {
    kind: "image",
    src: "/projects/sellscout/pipeline.webp",
    alt: "The SellScout sales funnel: opportunities as cards across configurable stages",
  },

  sections: [
    {
      eyebrow: "The Product",
      heading: "Leads qualify themselves,\nbefore a rep sees them.",
      body: [
        "SellScout is a multi-tenant CRM for companies that sell through ad campaigns — it starts with Brazilian consórcio firms, where a single lead can be worth hundreds of thousands of reais and a rep's hour is the scarce thing.",
        "The loop is one line long: someone clicks an ad, the conversation opens in WhatsApp, a fixed flow asks what matters, the company's own rules classify the answer, and only then does a rep get the lead. Everything upstream of that hand-off is the product.",
      ],
      media: {
        kind: "image",
        src: "/projects/sellscout/home.webp",
        alt: "The owner's home screen: the day's leads, the queue and what needs attention",
        caption: "Home, owner — what moved since yesterday",
      },
    },
    {
      eyebrow: "My Role",
      heading: "Product design,\nthe system, and the screens.",
      body: [
        "I own product design, the design system, the interface copy and the front-end screens; my counterpart owns the data model, the engines and the integrations. We share the contracts between them.",
        "That split is why the system had to be real rather than a mockup kit: the screens I draw are the screens that ship, so a component that only works in a prototype is a component that costs someone a day.",
      ],
      media: {
        kind: "image",
        src: "/projects/sellscout/ds-app-shell.webp",
        alt: "The app shell documented: rail, top bar, page header and content area in light and dark",
        caption: "The shell every screen is built in, documented in both themes",
      },
    },
    {
      eyebrow: "The Problem",
      heading: "Configurable,\nwithout feeling like settings.",
      body: [
        "Nothing in this product is allowed to be hard-coded. Each company defines its own pipelines, stages, fields, qualification questions and thresholds — one firm calls a lead hot above R$ 50,000, the next above R$ 35,000, and neither number may live in the code.",
        "The usual outcome of that requirement is a product that looks like its own settings panel. The design problem was to let a company bend the system to its shape while a rep opening the app on Monday still sees a sales tool, not a configuration screen.",
      ],
      media: {
        kind: "image",
        src: "/projects/sellscout/rules.webp",
        alt: "The rules screen: a company's own classification thresholds, written in its own words",
        caption: "Rules — each company types its own thresholds, and the engine explains its verdict",
      },
    },
    {
      eyebrow: "The Decision",
      heading: "Rules classify.\nNot AI.",
      body: [
        "The conversation that qualifies a lead runs on a fixed flow: options by tap, typing only where a value needs validating — amount, email, CEP, CPF, a date. No model decides who is worth a rep's time.",
        "That is a product decision before it is a design one, and it changes the interface completely. A rule a company wrote can be read, argued with and corrected; a classification a model made can only be trusted or ignored. So every verdict in the product shows its reason, and every reason traces back to a line somebody typed.",
      ],
      callout:
        "A lead who stops halfway is never discarded. One reminder inside WhatsApp's 24-hour window, a timeout the company sets, partial answers kept, and the flow resumes where it stopped.",
      media: {
        kind: "image",
        src: "/projects/sellscout/inbox.webp",
        alt: "The inbox: WhatsApp conversations with where each lead stopped in the flow",
        caption: "Inbox — every conversation, and how far down the flow it got",
      },
    },
  ],

  gallery: {
    eyebrow: "The System",
    heading: "Forty-four routes.\nOne way of working.",
    intro:
      "The screens a rep, a supervisor and an owner actually live in. Each is drawn at the viewport they are used at, not as a scrolling page.",
    items: [
      {
        kind: "image",
        src: "/projects/sellscout/leads.webp",
        alt: "The leads table with classification, source and owner",
        caption: "Leads — classification, source and owner, filterable by any of them",
      },
      {
        kind: "image",
        src: "/projects/sellscout/lead-detail.webp",
        alt: "A single lead: answers, classification reason and history",
        caption: "Lead detail — the answers, the verdict, and why the verdict",
      },
      {
        kind: "image",
        src: "/projects/sellscout/pipeline.webp",
        alt: "The sales funnel as a kanban of opportunities by stage",
        caption: "Funnel — stages each company configures, with the value at each one",
      },
      {
        kind: "image",
        src: "/projects/sellscout/tasks.webp",
        alt: "The task list across the team",
        caption: "Tasks — what each rep owes, and when",
      },
      {
        kind: "image",
        src: "/projects/sellscout/dashboard.webp",
        alt: "Company statistics: sales, funnel, team and lead sources",
        caption: "Statistics — sales, funnel, team and where leads come from",
      },
      {
        kind: "image",
        src: "/projects/sellscout/calendar.webp",
        alt: "The week calendar with meetings per rep",
        caption: "Calendar — the week, by rep",
      },
      {
        kind: "image",
        src: "/projects/sellscout/settings.webp",
        alt: "Workspace settings",
        caption: "Settings — where a company bends the system to its shape",
      },
      {
        kind: "image",
        src: "/projects/sellscout/pipeline-dark.webp",
        alt: "The same funnel in the dark theme",
        caption: "The same funnel, dark — every screen is drawn in both",
      },
    ],
  },

  components: {
    eyebrow: "The Design System",
    heading: "Six hundred tokens.\nThree hundred classes.",
    intro:
      "The system is documented as its own canvas — foundations, primitives, components, patterns and the rules that keep them honest. Every page below is generated from the product's own stylesheet, so documentation cannot drift from what ships.",
    items: [
      {
        kind: "image",
        src: "/projects/sellscout/ds-color.webp",
        alt: "The colour page: every token with its light and dark value and the job it does",
        caption: "Colour — 604 tokens, each with its job and both theme values",
      },
      {
        kind: "image",
        src: "/projects/sellscout/ds-typography.webp",
        alt: "The type scale with each size's use",
        caption: "Type — the scale, and what each step is for",
      },
      {
        kind: "image",
        src: "/projects/sellscout/ds-button.webp",
        alt: "The button component: every variant, size and state",
        caption: "Button — every variant, size and state, in one place",
      },
      {
        kind: "image",
        src: "/projects/sellscout/ds-motion.webp",
        alt: "The motion page: durations and curves with what each is for",
        caption: "Motion — the durations and curves, and when to reach for each",
      },
      {
        kind: "image",
        src: "/projects/sellscout/ds-do-dont.webp",
        alt: "The do-and-don't page, pairing a sanctioned use with the banned one",
        caption: "Do and don't — the rules, written beside the thing they forbid",
      },
    ],
  },

  results: {
    eyebrow: "Where It Stands",
    heading: "A system the team\ncan build against.",
    body: [
      "Phase one is a working prototype on mock data: the whole core loop, drawn and clickable, with the architecture decisions it implies already made and written down.",
      "What the design work bought is specific. The screens exist at the viewport they are used at, in both themes. The components are documented from the stylesheet that ships them rather than from a separate file that drifts. And the rules that govern the system are written next to the thing they forbid, where someone will actually read them.",
    ],
    stats: [
      { value: "604", label: "Design tokens" },
      { value: "159", label: "Documented frames" },
      { value: "52", label: "App screens" },
      { value: "311", label: "Component classes" },
    ],
  },

  stack: {
    eyebrow: "Built With",
    heading: "Designed and shipped\nin the same repository.",
    tools: [
      { name: "Next.js 16", role: "App Router and Cache Components, the app the screens ship in" },
      { name: "Tailwind CSS v4", role: "Every token declared once, light and dark" },
      { name: "shadcn/ui + Radix", role: "The primitive layer the system restyles rather than forks" },
      { name: "Doop", role: "The canvas the design system and its screens are documented on" },
      { name: "Claude Code", role: "Generating the documentation canvas from the stylesheet itself" },
    ],
  },

  cta: {
    heading: "Need a system\nyour team can build against?",
    body: "I design the system and the screens in the same place the product ships from, so documentation cannot drift from what is live.",
  },
};
