import { Hero } from "@/components/hero";
import { Work } from "@/components/sections/work";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

/**
 * Home, in the reference's order: the name, the work, who made it, where
 * they made it, how to reach them.
 *
 * Four sections that were here before are gone. Capabilities and
 * Transform listed what the work already shows; the résumé printed every
 * bullet of every job, which the experience list says in a line each. The
 * reference's whole home page is shorter than the old one's first two
 * sections, and that is the thing to copy.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
