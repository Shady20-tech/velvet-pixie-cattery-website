import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/care/article-body";
import { Ornament } from "@/components/ui/ornament";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { breedLabels, formatDate } from "@/data";
import { getArticle, getArticles } from "@/lib/cms";
import { absoluteUrl, articleJsonLd, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) return { title: "Guide not found" };

  return createMetadata({
    title: article.title,
    description: article.summary,
    path: `/care-guides/${article.slug}`,
    keywords: [article.category, `${breedLabels[article.breed]} care`],
    image: article.coverImage,
    article: { published: article.published, updated: article.updated },
  });
}

export default async function CareGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const related = (await getArticles()).find((entry) => entry.slug !== article.slug);

  return (
    <>
      <PageIntro
        tone={article.breed === "sphynx" ? "clay" : "mulberry"}
        eyebrow={`${breedLabels[article.breed]} care`}
        breadcrumb="Care guides"
        title={article.title}
        lead={article.subtitle}
        aside={
          <dl className="grid gap-3 border border-ivory/20 bg-ivory/5 p-6 text-[0.875rem]">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Reading</dt>
              <dd className="text-ivory">{article.readTime}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Published</dt>
              <dd className="text-ivory">{formatDate(article.published)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Updated</dt>
              <dd className="text-ivory">{formatDate(article.updated)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Review</dt>
              <dd className="text-ivory">{article.vetReviewed ? "Vet reviewed" : "In review"}</dd>
            </div>
          </dl>
        }
      />

      <div className="shell pt-6">
        <Link
          href="/care-guides"
          className="inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted transition-colors hover:text-plum"
        >
          <span aria-hidden="true">←</span>
          <span className="link-underline">All care guides</span>
        </Link>
      </div>

      <section className="py-12 sm:py-16">
        <div className="shell grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-stone bg-ivory p-6">
              <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Contents</p>
              <ol className="mt-4 grid gap-2.5">
                {article.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex gap-3 text-[0.9375rem] leading-snug text-espresso-soft transition-colors hover:text-plum"
                    >
                      <span className="font-display text-[0.8125rem] text-espresso-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="link-underline">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 border border-champagne/60 bg-sand/40 p-6">
              <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">
                At a glance
              </p>
              <ul className="mt-4 grid gap-3">
                {article.takeaways.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-espresso-soft">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div>
            <Reveal>
              <ArticleBody sections={article.sections} />
            </Reveal>

            <div className="mt-12 flex flex-col items-start gap-4 border-t border-stone pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-espresso-muted">
                  Written by
                </p>
                <p className="mt-1 text-[0.9375rem] text-espresso">
                  {article.author}
                  {article.vetReviewed ? (
                    <span className="text-espresso-muted"> · reviewed by our veterinarian</span>
                  ) : null}
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.emails.health}`}
                className="text-[0.8125rem] uppercase tracking-[0.18em] text-plum hover:text-plum-deep"
              >
                <span className="link-underline">Ask a care question</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {related ? (
        <section className="border-y border-stone bg-blush/50 py-14">
          <div className="shell flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-5">
              <Ornament className="mt-1 hidden text-gold-ink sm:block" />
              <div>
                <p className="eyebrow">Read next</p>
                <h2 className="mt-3 max-w-xl text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight text-espresso">
                  {related.title}
                </h2>
                <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {related.summary}
                </p>
              </div>
            </div>
            <Link
              href={`/care-guides/${related.slug}`}
              className="shrink-0 border border-espresso/25 px-6 py-3 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
            >
              Read the guide
            </Link>
          </div>
        </section>
      ) : null}

      <PageCta
        eyebrow="Adopters"
        title="Bringing one of these cats home?"
        description="Every adopter gets the routine we use written down, plus our email for the life of the cat. The application is the start of that conversation."
        secondaryHref="/faq"
        secondaryLabel="Read the FAQ"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(
            articleJsonLd({ ...article, image: article.coverImage }),
          ) }}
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
                name: "Care Guides",
                item: absoluteUrl("/care-guides"),
              },
              {
                "@type": "ListItem",
                position: 3,
                name: article.title,
                item: absoluteUrl(`/care-guides/${article.slug}`),
              },
            ],
          }),
        }}
      />
    </>
  );
}
