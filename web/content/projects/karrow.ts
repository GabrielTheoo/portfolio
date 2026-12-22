import type { Project } from "../types";

export const karrow: Project = {
  slug: "karrow",
  title: { lead: "Karrow", rest: "Design System" },
  summary:
    "SaaS studio for newsletter operators. Design system, component library and the Brazilian release.",
  category: "Product Design · Design System",
  year: "2026",
  tags: ["Product Design", "Design System", "UX/UI", "Localisation"],
  liveUrl: "https://getkarrow.com",
  /* The product's own green, read off its tokens, so the case opens in the
     colour an operator actually works in. */
  brand: { bg: "#0b1f14", ink: "#eafff2" },
  liveLabel: "getkarrow.com",
  // The cover is the system, not the marketing site. The landing page
  // said what the product sells; this says what the work was — the
  // components the case is actually about, on the product's own colour.
  cover: {
    kind: "image",
    src: "/projects/karrow/cover-components.webp",
    alt: "Karrow design system components: stat cards, a channel-mix donut, a performance chart and a reach-rate gauge, laid out as a kit",
  },
  pull: {
    quote:
      "A design system is not a folder of components. It is a set of rules strict enough that someone can follow them without me in the room.",
    attribution: "Design principle, Karrow",
  },
  sections: [
    {
      media: {
        kind: "image",
        src: "/projects/karrow/ds-glass-dashboard.webp",
        alt: "The Karrow dashboard: frosted cards over a tinted backdrop",
        caption: "The studio an operator lands in",
      },
      eyebrow: "The Product",
      heading: "One newsletter issue.\nA week of posts.\nStill in your voice.",
      body: [
        "Karrow connects to a newsletter, learns the operator's voice from their own back catalogue, and turns every issue into platform-native drafts for X, LinkedIn, Threads, Reddit and Facebook — then schedules and publishes them from one studio. Nothing posts without a human approving it.",
        "The product's whole promise is that the output does not read like AI. That put the same demand on the interface: if the surface looked like every other AI tool, the promise was broken before a draft was read.",
      ],
    },
    {
      media: {
        kind: "image",
        src: "/projects/karrow/board-screens.webp",
        alt: "Every screen in the system laid out on the design board",
        caption: "Every screen in the system, on one board",
      },
      eyebrow: "My Role",
      heading: "Prototype, system,\njourney, and the\nhandoff that held.",
      body: [
        "I worked as UX/UI and Product Designer across the whole surface: prototyping, the design system and its component library, the user journey end to end, and implementation alongside the engineering team using AI-assisted tooling. I also owned the Brazilian release of the product.",
        "Designing and building in the same loop changed what a specification had to be. A Figma file hands over intent; a token and a documented rule hands over a decision. Most of the work below is the second kind.",
      ],
    },
    {
      media: {
        kind: "image",
        src: "/projects/karrow/ds-antipatterns.webp",
        alt: "Anti-pattern page: the banned gradient heading beside the sanctioned use",
        caption: "The look the system rejects, written down as a rule",
      },
      eyebrow: "The Problem",
      heading: "Generic AI tools\nall look the same.",
      body: [
        "Dark canvas, purple gradient, neon on black, glassmorphism as decoration, a hero metric nobody asked for. The category has a house style, and it signals exactly the thing Karrow sells against.",
        "So the system was written as a rejection: a near-white canvas, cool near-black ink, structure from one-pixel rules and barely-there shadows. One living green, and only on the things that move the work forward. A screen that could be mistaken for a crypto landing page has failed.",
      ],
      callout:
        "The creative north star — a writing room, not a dashboard. Quiet surface, one accent, and that accent earned by role rather than applied for decoration.",
    },
    {
      media: {
        kind: "image",
        src: "/projects/karrow/ds-colors.webp",
        alt: "The green family page with contrast ratios and the job each green may do",
        caption: "One screen's decisions, written down so they could be multiplied",
      },
      eyebrow: "The Method",
      heading: "Prove it on one screen.\nThen multiply it.",
      body: [
        "The product already stood on a shadcn base, with prototypes built on top of it. Rebuilding that from scratch would have thrown away work that was already correct, so the starting point was deliberate: keep the base, and prove the system on a single screen before touching anything else.",
        "I designed one prototype screen end to end — every state drawn, every token decision made explicitly rather than inherited from the starter. That screen became the reference implementation. From it, working in Claude Code with skills I had set up for the job, I propagated the same decisions across the rest of the library: what each colour is allowed to say, which radius belongs to a control versus a card, what an empty state looks like, and what is banned outright.",
        "The multiplication is the part that matters. One screen is a sample; a system is the same decision holding in forty places. Making that propagation mechanical rather than manual is why the library is documented to the same depth all the way through, instead of thinning out after the first few components.",
      ],
      callout:
        "Start from what already works, prove the rules on one screen, then let tooling carry them everywhere — rather than redrawing a component library by hand and hoping it stays consistent.",
    },
  ],
  palette: {
    eyebrow: "Palette",
    heading: "One green,\nthree jobs.",
    swatches: [
      { name: "Brand", hex: "#21A259", role: "Indicators only — dots, rings, rules" },
      { name: "Brand Hover", hex: "#008640", role: "Any fill carrying a white label" },
      { name: "Brand Deep", hex: "#006633", role: "Green text and links" },
      { name: "Ink", hex: "#1B1E22", role: "Primary text — never pure black" },
      { name: "Hairline", hex: "#E3E5E7", role: "The default 1px border" },
    ],
  },
  typography: {
    name: "Poppins + Geist Sans",
    meta: "Poppins · Display & headline / Geist Sans · everything else",
    specimen: "Turn one issue\ninto a week\nof posts",
    rationale:
      "Two typefaces with hard boundaries rather than a single family doing both jobs. Poppins carries display and headline; Geist Sans carries interface and body. The boundary is written into the system so the choice never gets re-litigated per screen.",
  },
  process: {
    eyebrow: "How it was built",
    heading: "Rules first,\ncomponents second.",
    intro:
      "Every decision that could be argued twice got written down once, with the reasoning attached. That document is what made parallel work with engineers possible.",
    steps: [
      {
        index: "01",
        title: "Audit the Base",
        body: "The product already ran on shadcn with working prototypes. I read what was there before changing any of it, and kept the parts that were already right — the goal was a system on top of that base, not a second one beside it.",
      },
      {
        index: "02",
        title: "User Journey",
        body: "Mapped the operator's path end to end: connect a publication, train the voice, review drafts, schedule, publish, read performance. Each stage became a route, and each route a set of states to design — including the empty and failed ones.",
      },
      {
        index: "03",
        title: "One Reference Screen",
        body: "Designed a single prototype screen with every decision made explicitly: which green, which radius, which elevation, and why each. Settling the arguments once on one screen is cheaper than settling them forty times during review.",
      },
      {
        index: "04",
        title: "Token Foundation",
        body: "295 design tokens covering colour, type, elevation, motion and the chart ramps. Light and dark are both designed rather than derived, each contrast-checked to the same floors. No component ever hardcodes a value.",
      },
      {
        index: "05",
        title: "Named Rules",
        body: "The parts of a system that usually live in someone's head got names and reasons: which green may carry text, what ink means versus what green means, when a gradient is earned. A rule with a name can be cited in review.",
      },
      {
        index: "06",
        title: "Component Library",
        body: "Propagated the reference screen across the library in Claude Code, driven by skills set up for the task. 76 components in 71 Storybook stories — including stories for anti-patterns and cold states, so the library shows what not to build and what an empty screen looks like, not just the happy path.",
      },
      {
        index: "07",
        title: "Build With the Team",
        body: "Implemented alongside the engineers using AI-assisted tooling, working directly in the codebase rather than handing off a file. Design review happened against the running product, which is where the rules earned their keep.",
      },
      {
        index: "08",
        title: "Brazilian Release",
        body: "Owned the pt-BR version: 2,530 translated strings and the layout consequences of them. Portuguese runs longer than English, so the system had to hold at text lengths the original screens were never drawn for.",
      },
    ],
  },
  gallery: {
    eyebrow: "The Product",
    heading: "Every state.\nEvery channel.",
    intro:
      "The studio where an operator reviews, schedules and publishes \u2014 each screen at the viewport it is used at, not as a scrolling page. Platform-native preview cards are the signature component: a draft is shown as it will appear on the channel it is going to, not as a text field.",
    items: [
      {
        kind: "image",
        src: "/projects/karrow/scr-dashboard.webp",
        alt: "The dashboard: followers, impressions, engagements and the day's queue",
        caption: "Dashboard \u2014 the last thirty days across every publication and channel",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-compose-draft.webp",
        alt: "Compose: turning a newsletter issue into a batch of posts",
        caption: "Compose \u2014 one issue in, a week of posts out",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-compose-edit.webp",
        alt: "Editing a draft with its channel-native preview beside it",
        caption: "Edit draft \u2014 the post shown as the channel will render it",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-posts-calendar.webp",
        alt: "The posts calendar with the unscheduled queue alongside",
        caption: "Calendar \u2014 the month, with what still needs a date",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-publications.webp",
        alt: "The publications list with each one's channels",
        caption: "Publications \u2014 every newsletter and where it posts",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-publication-detail.webp",
        alt: "A publication's own settings: voice, channels and issues",
        caption: "Publication \u2014 its voice, its channels, its issues",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-analytics.webp",
        alt: "Analytics across channels",
        caption: "Analytics \u2014 what actually travelled, by channel",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-playbooks.webp",
        alt: "Playbooks: reusable rules for turning issues into posts",
        caption: "Playbooks \u2014 the rules an operator reuses",
      },
      {
        kind: "image",
        src: "/projects/karrow/scr-automations.webp",
        alt: "Automations that run the loop without a person",
        caption: "Automations \u2014 the loop, running without anyone in it",
      },
      {
        kind: "image",
        src: "/projects/karrow/email-welcome.webp",
        alt: "The welcome email, built on the same design system",
        caption: "Transactional email \u2014 the system extended to the inbox",
      },
    ],
  },
  components: {
    eyebrow: "The System",
    heading: "What the library\nactually documents.",
    intro:
      "Pulled straight from the project's Storybook. The app ships a glass layer — frosted surfaces over a tinted backdrop — scoped to the authenticated product so the public site never sees it, and written as an unlayered stylesheet so it restyles the shared components without forking them. Underneath it the rules are unchanged: each page states one, shows the contrast figure behind it, and puts the correct use beside the banned one.",
    items: [
      {
        kind: "image",
        src: "/projects/karrow/ds-glass-dashboard.webp",
        alt: "Dashboard built from the glass layer: frosted cards over a tinted backdrop",
        caption: "The glass layer — frosted surfaces over the light they blur",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-glass-analytics.webp",
        alt: "Analytics surfaces rendered in the glass layer",
        caption: "Analytics, same layer — charts, gauges and ordered ramps",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-colors.webp",
        alt: "The green family: three greens with their contrast ratios and the job each one is allowed to do",
        caption: "Colour — three greens, three jobs, each decided by contrast",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-antipatterns.webp",
        alt: "Anti-pattern page showing a correct gradient use beside a banned gradient heading",
        caption: "Anti-patterns — the banned case shown next to the correct one",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-platform-preview.webp",
        alt: "Platform preview cards rendering a draft as it will appear on each channel",
        caption: "The signature component — a draft shown as the channel will render it",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-typography.webp",
        alt: "Typography rule: which family a control is allowed to use",
        caption: "Typography — which family a control may use, and the failure that names the rule",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-motion.webp",
        alt: "Motion vocabulary: one curve and a duration chosen by how often the motion is seen",
        caption: "Motion — one curve, durations set by how often you see them",
      },
      {
        kind: "image",
        src: "/projects/karrow/ds-cold-states.webp",
        alt: "Cold states: empty, loading and error states across analytics surfaces",
        caption: "Cold states — the empty and failed screens, documented like any other",
      },
    ],
  },
  results: {
    eyebrow: "The Outcome",
    heading: "A system the team\ncould build against\nwithout me.",
    body: [
      "The measure of this one was not a launch metric. It was whether an engineer could pick a component, read the rule, and ship a screen that looked like the rest of the product without a design review catching it. By the end, that was the normal case.",
      "Writing the reasoning down is what made that possible. A token says what the value is; a named rule says why, and which of two defensible options the product already chose. The second is what stops a system drifting once more than one person is building on it.",
    ],
    stats: [
      { value: "295", label: "Design tokens" },
      { value: "76", label: "Components" },
      { value: "71", label: "Storybook stories" },
      { value: "2,530", label: "Strings localised to pt-BR" },
    ],
  },
  stack: {
    eyebrow: "Tools & Stack",
    heading: "Designed and built\nin the same loop.",
    tools: [
      { name: "Figma", role: "Prototyping" },
      { name: "Claude Code", role: "Implementation" },
      { name: "Storybook", role: "Component library" },
      { name: "React 19", role: "Product surface" },
      { name: "Tailwind", role: "Token layer" },
      { name: "Paraglide", role: "Localisation" },
    ],
  },
  cta: {
    heading: "Need a system\nyour team can\nactually build on?",
    body: "I design the rules, the components and the documentation that keep a product consistent after the handoff.",
  },
};
