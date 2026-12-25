import type { Metadata } from "next";

import { publishedValue, siteConfig } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Absolute or root-relative social image; defaults to the generated card. */
  image?: string | null;
  /** Set for care guides so OpenGraph carries article timestamps. */
  article?: { published: string; updated: string };
};

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const localBusinessId = `${siteConfig.url}/#localbusiness`;

const defaultImage = {
  url: `${siteConfig.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — TICA & CFA registered Devon Rex and Sphynx`,
};

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  image,
  article,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle =
    path === "/" ? `${siteConfig.name} — Devon Rex & Sphynx` : `${title} | ${siteConfig.name}`;

  // Storage URLs arrive absolute; anything else is a path on this site.
  const resolved = image
    ? /^https?:\/\//.test(image)
      ? image
      : absoluteUrl(image)
    : defaultImage.url;
  const images = [
    resolved === defaultImage.url
      ? defaultImage
      : { url: resolved, width: 1200, height: 630, alt: fullTitle },
  ];

  return {
    title: { absolute: fullTitle },
    description,
    keywords: keywords ? [...siteConfig.keywords, ...keywords] : [...siteConfig.keywords],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: article ? "article" : "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
      images,
      ...(article
        ? { publishedTime: article.published, modifiedTime: article.updated }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [resolved],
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

/**
 * The cattery is a real place with a real address region, so the home page
 * carries a LocalBusiness node alongside the Organization. Answer engines use
 * it for "Devon Rex breeder near Tampa" style questions; nothing here invents a
 * street address or a phone number we do not have.
 */
export function localBusinessJsonLd() {
  const region = publishedValue(siteConfig.location.region);

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": localBusinessId,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    image: defaultImage.url,
    logo: absoluteUrl("/icon.png"),
    description: siteConfig.description,
    email: siteConfig.emails.hello,
    priceRange: "$$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      ...(region ? { addressRegion: region } : {}),
      addressCountry: siteConfig.location.countryCode,
    },
    areaServed: [
      { "@type": "City", name: siteConfig.location.city },
      { "@type": "State", name: region ?? siteConfig.location.country },
      { "@type": "Country", name: siteConfig.location.country },
    ],
    knowsAbout: [
      "Devon Rex",
      "Sphynx",
      "TICA registration",
      "CFA registration",
      "HCM screening",
    ],
    sameAs: siteConfig.socials.map((social) => social.href),
    parentOrganization: { "@id": organizationId },
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Devon Rex kitten placement",
          serviceType: "Ethical cat breeding and adoption placement",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sphynx kitten placement",
          serviceType: "Ethical cat breeding and adoption placement",
        },
      },
    ],
    potentialAction: {
      "@type": "ReserveAction",
      name: "Apply for a kitten",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/apply"),
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: { "@type": "Reservation", name: "Placement on the waitlist" },
    },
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
  image?: string | null;
}) {
  const url = absoluteUrl(`/care-guides/${article.slug}`);
  const image = article.image
    ? /^https?:\/\//.test(article.image)
      ? article.image
      : absoluteUrl(article.image)
    : defaultImage.url;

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
    image: [image],
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": organizationId,
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon.png"),
      },
    },
    about: { "@type": "Thing", name: "Cat care" },
  };
}
