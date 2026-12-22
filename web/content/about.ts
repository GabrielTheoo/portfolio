/**
 * About section.
 *
 * A summary and a portrait, nothing more. The year-by-year timeline that
 * used to live here duplicated the Resume section below it, which carries
 * every role in full — so this is the short version, condensed from
 * Gabriel's own bio.
 */
export const about = {
  eyebrow: "About me",
  /** One sentence, continuing from "I'm Gabriel" and the inline portrait.
   *  The reference's About is a single statement set large — the three
   *  supporting paragraphs that used to follow said the same thing again
   *  at a size nobody reads. */
  statement:
    " \u2014 UX/UI and Product Designer in S\u00e3o Paulo, deep into design systems. I draw the system and the screens in the same place the product ships from, so what is documented is what is live.",
  heading: "Design that\nholds up under\nuse.",
  body: [
    "I am a graphic designer and UX professional working across branding, interface design and illustration, with advanced command of Photoshop, Illustrator, After Effects and Figma.",
    "What I build is meant to work, not just to look right: user research and usability testing sit behind the visual decisions, so the result serves the person using it and the business paying for it.",
    "Five years across e-commerce, product teams and a multinational trade marketing floor. The through-line has always been the same — make the thing clear enough that people act.",
  ],
  portrait: {
    src: "/about/gabriel-portrait.webp",
    alt: "Gabriel Teobaldo, portrait",
  },
  /** Short factual markers, shown beside the portrait. */
  facts: [
    { label: "Based in", value: "São Paulo, Brazil" },
    { label: "Currently", value: "Earned Media Productions" },
    { label: "Focus", value: "UX/UI and website build" },
    { label: "Working since", value: "2020" },
  ],
};
