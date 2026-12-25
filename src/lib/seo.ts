import type { Metadata } from "next";

import { publishedValue, siteConfig } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle =
    path === "/" ? `${siteConfig.name} — Devon Rex & Sphynx` : `${title} | ${siteConfig.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: keywords ? [...siteConfig.keywords, ...keywords] : [...siteConfig.keywords],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: absoluteUrl("/icon.png"),
    image: absoluteUrl("/opengraph-image"),
    email: siteConfig.emails.hello,
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: siteConfig.location.countryCode,
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      ...(publishedValue(siteConfig.location.region)
        ? { addressRegion: publishedValue(siteConfig.location.region) }
        : {}),
      addressCountry: siteConfig.location.countryCode,
    },
    areaServed: {
      "@type": "Country",
      name: siteConfig.location.country,
    },
    knowsAbout: [
      "Devon Rex cats",
      "Sphynx cats",
      "Ethical cat breeding",
      "Feline HCM screening",
      "TICA and CFA registration",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Adoptions",
        email: siteConfig.emails.adoptions,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Health and veterinary records",
        email: siteConfig.emails.health,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "General enquiries",
        email: siteConfig.emails.hello,
        availableLanguage: ["English"],
      },
    ],
    sameAs: siteConfig.socials.map((social) => social.href),
    identifier: [
      { registry: "TICA", value: publishedValue(siteConfig.registrations.tica) },
      { registry: "CFA", value: publishedValue(siteConfig.registrations.cfa) },
    ]
      .filter((entry) => entry.value)
      .map((entry) => ({
        "@type": "PropertyValue",
        name: `${entry.registry} registration`,
        value: entry.value,
      })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(article: {
  slug: string;
  title: string;
  summary: string;
  category: string;
  published: string;
  updated: string;
}) {
  const url = absoluteUrl(`/care-guides/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    articleSection: article.category,
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: { "@id": organizationId },
    about: { "@type": "Thing", name: "Cat care" },
  };
}
