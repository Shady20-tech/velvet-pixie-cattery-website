import { ButtonLink, TextLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { adoptionIncludes } from "@/lib/content";
import { getAvailableKittenCount } from "@/lib/cms";

export async function KittensPreview() {
  const availableKittenCount = await getAvailableKittenCount();

  return (
    <section className="border-b border-rose/30 bg-blush py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Available kittens"
            title={
              <>
                No kittens are available for reservation <em className="italic text-plum">today</em>.
              </>
            }
            lead="We publish a litter only once it is confirmed and thriving. When a litter is ready, available kittens appear here with photos, temperament notes and status — and the waitlist hears first."
            action={<TextLink href="/kittens">View available kittens &amp; waitlist</TextLink>}
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-stretch">
          <Reveal className="relative border border-stone bg-alabaster/50 p-8 sm:p-10">
            <span className="inline-flex items-center gap-2 border border-champagne/50 bg-ivory px-3 py-1.5 text-[0.8125rem] uppercase tracking-[0.22em] text-plum">
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-plum" />
              Waitlist open
            </span>
            <h3 className="mt-6 max-w-md text-[1.7rem] leading-snug text-espresso">
              Join the waitlist before the next litter is announced.
            </h3>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-espresso-muted">
              Waitlist families are contacted in order and matched by household and temperament.
              There is no fee to apply, and you can pause your place at any time before a
              reservation is signed.
            </p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {adoptionIncludes.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.9375rem] text-espresso-soft">
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/apply">Start an application</ButtonLink>
              <ButtonLink href="/process" variant="outline">
                How adoption works
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <MediaFrame label="Litter 01" aspect="tall" tone="plum" />
            <div className="grid gap-4 pt-10">
              <MediaFrame label="Litter 02" aspect="square" tone="stone" />
              <div className="border border-stone p-5">
                <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
                  Current status
                </p>
                <p className="mt-2 font-display text-[1.35rem] leading-tight text-espresso">
                  {availableKittenCount > 0
                    ? `${availableKittenCount} kitten${availableKittenCount === 1 ? "" : "s"} available`
                    : "Waitlist only"}
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {availableKittenCount > 0
                    ? "Listed the day the litter is born, with exact birthdates and parentage."
                    : "No kitten is open for reservation right now. Applications still reach the next litter."}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
