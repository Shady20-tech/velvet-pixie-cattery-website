import { TextLink } from "@/components/ui/button-link";
import { FaqList } from "@/components/ui/faq-list";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/content";

export function FaqPreview() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                Answers before you <em className="italic text-plum">apply</em>.
              </>
            }
            lead="Pricing, health testing, travel, timelines and the rules we never bend."
          />
          <div className="mt-8">
            <TextLink href="/faq">All frequently asked questions</TextLink>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <FaqList items={faqs.slice(0, 5)} />
        </Reveal>
      </div>
    </section>
  );
}
