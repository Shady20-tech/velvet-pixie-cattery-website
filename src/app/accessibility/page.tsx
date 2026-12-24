import type { Metadata } from "next";

import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Accessibility",
  description:
    "How the Velvet Pixie Cattery website is built to be readable: larger type, high-contrast text, a text-size control, full keyboard navigation and reduced-motion support.",
  path: "/accessibility",
});

const measures = [
  {
    title: "Type you can actually read",
    detail:
      "Body copy starts at 17px and no label is smaller than 13px. Nothing on this site relies on hairline-thin 9px captions.",
  },
  {
    title: "Contrast that meets WCAG AA",
    detail:
      "Body text runs at 6:1 or better against its background, and small gold labels use a darker ink than the decorative gold rules so they stay legible.",
  },
  {
    title: "A text-size control",
    detail:
      "The “Text size” button in the bottom-right corner steps the whole site up to 112% and 125%. Your choice is remembered on this device.",
  },
  {
    title: "Keyboard and screen readers",
    detail:
      "Every control is reachable by Tab with a visible focus ring, a skip link jumps straight to the content, and each section is labelled for screen readers.",
  },
  {
    title: "Motion you can switch off",
    detail:
      "Animations respect the operating system’s reduced-motion setting, and no content depends on an animation to become visible.",
  },
  {
    title: "Zoom and reflow",
    detail:
      "Layouts are built on relative units, so browser zoom up to 200% reflows without horizontal scrolling or clipped text.",
  },
];

export default function AccessibilityPage() {
  return (
    <>
      <PageIntro
        path="/accessibility"
        tone="mauve"
        eyebrow="Accessibility"
        breadcrumb="Home"
        title="Readable by design"
        lead="A cattery site is a trust document. If a reader cannot comfortably read it — on a phone, at 200% zoom, with low vision — then the health records and the contract summary may as well not exist."
        aside={
          <div className="border border-stone bg-alabaster/60 p-6">
            <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
              Need it another way?
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso">
              We will send any page, contract or health record as a plain-text email or a
              large-print PDF on request.
            </p>
            <a
              href={`mailto:${siteConfig.emails.hello}`}
              className="mt-3 inline-block text-[0.9375rem] font-medium text-plum underline decoration-plum/40 underline-offset-4 hover:decoration-plum"
            >
              {siteConfig.emails.hello}
            </a>
          </div>
        }
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="What we did"
            title={
              <>
                Six decisions that make the page <em className="italic text-plum">readable</em>
              </>
            }
          />

          <div className="mt-12 grid gap-px bg-stone md:grid-cols-2 lg:grid-cols-3">
            {measures.map((measure, index) => (
              <Reveal key={measure.title} delay={(index % 3) * 70} className="bg-ivory p-7">
                <span className="font-display text-[0.9375rem] tracking-[0.28em] text-gold-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[1.2rem] leading-snug text-espresso">{measure.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {measure.detail}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 border-l-2 border-gold-ink/40 pl-6">
            <h2 className="text-[1.35rem] text-espresso">Tell us where it fails</h2>
            <p className="mt-2 max-w-2xl text-[1rem] leading-relaxed text-espresso-muted">
              We test on a real phone, at 200% browser zoom, and with the keyboard only. That is
              not the same as using the site with your eyes, your screen reader or your settings. If
              something is hard to read, hard to reach or announced badly, write to{" "}
              <a
                href={`mailto:${siteConfig.emails.hello}`}
                className="font-medium text-plum underline decoration-plum/40 underline-offset-4 hover:decoration-plum"
              >
                {siteConfig.emails.hello}
              </a>{" "}
              and we will fix it. Accessibility reports get the same reply window as adoption
              enquiries.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
