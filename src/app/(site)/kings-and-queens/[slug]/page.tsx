import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HealthRecord } from "@/components/cattery/health-record";
import { Pedigree } from "@/components/cattery/pedigree";
import { StatusPill } from "@/components/kittens/status-pill";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ageFrom, breedLabels, formatDate, roleLabels } from "@/data";
import { getCat, getCats, getLitters } from "@/lib/cms";
import { absoluteUrl, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const cats = await getCats();
  return cats.map((cat) => ({ slug: cat.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCat(slug);

  if (!cat) {
    return { title: "Cat not found" };
  }

  return createMetadata({
    title: `${cat.callName} — ${breedLabels[cat.breed]} ${roleLabels[cat.role]}`,
    description: `${cat.registeredName} (${cat.callName}) is a health-tested ${breedLabels[cat.breed]} ${roleLabels[cat.role].toLowerCase()} at Velvet Pixie Cattery. Pedigree, HCM echocardiogram, FeLV/FIV and DNA panel results.`,
    path: `/kings-and-queens/${cat.slug}`,
    keywords: [`${breedLabels[cat.breed]} ${roleLabels[cat.role]}`, cat.registeredName],
  });
}

export default async function CatPage({ params }: PageProps) {
  const { slug } = await params;
  const cat = await getCat(slug);
  if (!cat) notFound();

  const tone = cat.breed === "devon-rex" ? "mulberry" : "clay";
  const [litters, cats] = await Promise.all([getLitters(), getCats()]);
  const relatedLitters = litters.filter(
    (litter) => litter.sireSlug === cat.slug || litter.damSlug === cat.slug,
  );

  return (
    <>
      <PageIntro
        tone={tone}
        eyebrow={`${roleLabels[cat.role]} · ${breedLabels[cat.breed]}`}
        breadcrumb="Kings & Queens"
        title={
          <>
            {cat.callName}
            <span className="mt-3 block font-display text-[0.32em] italic tracking-[0.02em] text-champagne-light">
              {cat.registeredName}
            </span>
          </>
        }
        lead={cat.summary}
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border border-ivory/20 bg-ivory/5 p-6 text-[0.875rem]">
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Born</dt>
              <dd className="mt-1 text-ivory">{formatDate(cat.born)}</dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Age</dt>
              <dd className="mt-1 text-ivory">{ageFrom(cat.born)}</dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Colour</dt>
              <dd className="mt-1 text-ivory">
                {cat.colour} {cat.pattern.toLowerCase()}
              </dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Eyes</dt>
              <dd className="mt-1 text-ivory">{cat.eyeColour}</dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Weight</dt>
              <dd className="mt-1 text-ivory">{cat.weight}</dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Titles</dt>
              <dd className="mt-1 text-ivory">{cat.titles.length ? cat.titles[0] : "—"}</dd>
            </div>
          </dl>
        }
      />

      <div className="shell pt-6">
        <Link
          href="/kings-and-queens"
          className="inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted transition-colors hover:text-plum"
        >
          <span aria-hidden="true">←</span>
          <span className="link-underline">All kings &amp; queens</span>
        </Link>
      </div>

      <section className="py-10 sm:py-12">
        <div className="shell grid gap-4 sm:grid-cols-3">
          {cat.photos && cat.photos.length > 0
            ? cat.photos.slice(0, 6).map((photo, index) => (
                <Reveal key={photo.url} delay={index * 70}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */}
                  <img
                    src={photo.url}
                    alt={photo.alt ?? `${cat.callName}, ${cat.breed === "sphynx" ? "Sphynx" : "Devon Rex"} at Velvet Pixie Cattery`}
                    className="aspect-[3/4] w-full border border-stone object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </Reveal>
              ))
            : cat.gallery.map((plate, index) => (
                <Reveal key={plate.label} delay={index * 70}>
                  <MediaFrame
                    label={plate.label}
                    aspect="portrait"
                    tone={cat.breed === "sphynx" ? "champagne" : "plum"}
                    caption={plate.note}
                    showNote
                  />
                </Reveal>
              ))}
        </div>
      </section>

      <section className="pb-14 sm:pb-16">
        <div className="shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <Reveal>
            <div className="border border-stone bg-ivory p-7 sm:p-8">
              <h2 className="text-[1.5rem] leading-tight text-espresso">Temperament</h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-espresso-soft">{cat.temperament}</p>

              <dl className="mt-7 grid gap-px border border-stone bg-stone sm:grid-cols-2">
                {cat.traits.map((trait) => (
                  <div key={trait.label} className="bg-ivory px-4 py-3.5">
                    <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-espresso-muted">
                      {trait.label}
                    </dt>
                    <dd className="mt-1 text-[0.9375rem] text-espresso-soft">{trait.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 border-t border-stone pt-5">
                <p className="text-[0.625rem] uppercase tracking-[0.18em] text-espresso-muted">
                  Registration
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-soft">
                  {cat.registration.tica || cat.registration.cfa
                    ? `TICA ${cat.registration.tica ?? "—"} · CFA ${cat.registration.cfa ?? "—"}`
                    : "Registered with TICA and CFA. Registration numbers are confirmed in writing with the kitten paperwork."}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <HealthRecord cat={cat} />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-stone bg-sand/50 py-14 sm:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="Lineage"
            title={
              <>
                Where the <em className="italic text-plum">type</em> comes from.
              </>
            }
            lead="Structure, coat and temperament are not accidents. This is the three-generation picture we breed from."
          />
          <Reveal className="mt-10">
            <Pedigree cat={cat} />
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="In the program"
            title="Litters from this line"
            lead="Every litter is documented with its dates and parents, whether the kittens are still here or long since home."
          />

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedLitters.map((litter) => {
              const partnerSlug = litter.sireSlug === cat.slug ? litter.damSlug : litter.sireSlug;
              const partner = cats.find((entry) => entry.slug === partnerSlug);
              if (!partner) return null;
              const isCurrent = litter.status === "nursery";

              return (
                <div key={litter.id} className="border border-stone bg-ivory p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">
                      {litter.name}
                    </p>
                    <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted">
                      {isCurrent ? "Nursery" : "Archive"}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[1.15rem] leading-snug text-espresso">
                    {cat.callName} <span className="italic text-plum">×</span> {partner.callName}
                  </h3>
                  <p className="mt-2 text-[0.875rem] text-espresso-muted">
                    Born {formatDate(litter.born)} · {litter.kittens.length} kittens
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {litter.kittens.map((kitten) => (
                      <li key={kitten.slug}>
                        <StatusPill status={kitten.status} />
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={isCurrent ? "/kittens" : "/past-litters"}
                    className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-plum hover:text-plum-deep"
                  >
                    <span className="link-underline">
                      {isCurrent ? "See the litter" : "See the archive"}
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PageCta
        title={`Ask us anything about ${cat.callName}.`}
        description="Health records, pedigree certificates and the contract are available before you apply. We would rather answer twenty questions than place a kitten twice."
        secondaryHref="/kittens"
        secondaryLabel="See available kittens"
        note={`Records: ${siteConfig.emails.health}`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              {
                "@type": "ListItem",
                position: 2,
                name: "Kings & Queens",
                item: absoluteUrl("/kings-and-queens"),
              },
              {
                "@type": "ListItem",
                position: 3,
                name: cat.callName,
                item: absoluteUrl(`/kings-and-queens/${cat.slug}`),
              },
            ],
          }),
        }}
      />
    </>
  );
}
