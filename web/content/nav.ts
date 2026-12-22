/**
 * Navigation items.
 *
 * Lives here rather than in the rail component because both the server-
 * rendered hero and the client-side rail need it: exports from a
 * `"use client"` module cross the RSC boundary as client references, so a
 * server component importing this array from there receives a proxy, not
 * the data.
 */
export type NavItem = { label: string; id: string };

/**
 * Lower-case single nouns, in the order the page runs. The reference
 * writes its nav this way and it is doing real work: a nav of sentence
 * fragments ("About me", "What you get") reads as marketing, while one
 * word reads as a place.
 *
 * `capabilities` and `resume` are gone with the sections they pointed at.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", id: "top" },
  { label: "work", id: "work" },
  { label: "about", id: "about" },
  { label: "experience", id: "experience" },
  { label: "contact", id: "contact" },
];
