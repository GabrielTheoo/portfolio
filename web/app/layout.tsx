import type { Metadata } from "next";
import { Geist, Geist_Mono, Pirata_One } from "next/font/google";
import "./globals.css";

import { AmbientBackdrop } from "@/components/ui/ambient-backdrop";
import { MotionProvider } from "@/components/motion-provider";
import { TopBar } from "@/components/top-bar";
import { SvgFilters } from "@/components/ui/svg-filters";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";

/**
 * One grotesque at every size, with a mono for meta.
 *
 * The reference sets display, body and labels in a single variable
 * grotesque and reserves Geist Mono for small caps-ish meta — timestamps,
 * counts, categories. Its own face, early-sans-variable, is an Adobe
 * licence, so Geist stands in: it carries the same wide weight range
 * (the display sizes want 300, not bold) and is the natural partner to
 * the mono the reference already uses.
 */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * The reference sets its own name in blackletter and nothing else on the
 * site in it: one word, at a size where the face reads as a mark rather
 * than as type. Its own cut is licensed; Pirata One is the blackletter
 * that stays legible at that scale, where the more ornate ones turn a
 * seven-letter name into a pattern.
 *
 * For the hero wordmark alone. Nothing else should take it.
 */
const pirata = Pirata_One({
  variable: "--font-gothic-face",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.shortName} | ${profile.role}`,
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${pirata.variable} antialiased`}
    >
      <body>
        <AmbientBackdrop />
        <SvgFilters />
        <TopBar counts={{ work: projects.length, experience: experience.roles.length }} />
        <MotionProvider />
        <main>{children}</main>
      </body>
    </html>
  );
}
