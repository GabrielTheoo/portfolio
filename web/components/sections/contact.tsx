import { Shell } from "@/components/ui/shell";
import { profile } from "@/content/profile";

/**
 * Contact, after the reference's own.
 *
 * The reference closes on almost nothing: the word Contact, the address
 * set large enough to be the last thing you see, and links in a line. No
 * cards, no form, no grid of channels — the page ends on an invitation
 * rather than a directory.
 *
 * The three-card version this replaces made picking a channel feel like a
 * decision. Email is the channel; the rest are links.
 */
export function Contact() {
  const whatsapp = profile.phone.replace(/\D/g, "");
  // Set this large, the address is wider than a narrow viewport. Left to
  // itself the browser breaks it mid-word ("…hotmail.co / m"); a <wbr>
  // after the @ gives it the one break point a reader expects.
  const [user, domain] = profile.email.split("@");

  return (
    <section
      id="contact"
      className="px-5 pb-24 pt-[var(--section-gap)] rail:px-10"
    >
      <Shell>
        <h2 className="mb-10 font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-muted">
          Contact
        </h2>

        <a
          href={`mailto:${profile.email}`}
          className="block font-display text-[clamp(1.5rem,4.6vw,3.6rem)] font-light leading-[1.02] tracking-[-0.05em] text-ink transition-colors duration-[var(--duration-fast)] hover:text-accent"
        >
          {user}@<wbr />
          {domain}
        </a>

        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-meta font-medium text-ink-muted">
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-[var(--duration-fast)] hover:text-ink"
          >
            WhatsApp ↗
          </a>

          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-[var(--duration-fast)] hover:text-ink"
            >
              {social.label} ↗
            </a>
          ))}

          <span className="rail:ml-auto">{profile.location}</span>
        </div>
      </Shell>
    </section>
  );
}
