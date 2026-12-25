/**
 * Single source of truth for brand, contact and navigation data.
 * Placeholders marked `[PLACEHOLDER]` are intentionally unresolved until the
 * owner supplies verified registration numbers and location details.
 */

/**
 * Placeholder details (registration numbers, state) stay off the page until a
 * real value replaces them, so no "[PLACEHOLDER]" text ever reaches a visitor.
 */
export function publishedValue(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.startsWith("[PLACEHOLDER") ? null : trimmed;
}

export const siteConfig = {
  name: "Velvet Pixie Cattery",
  shortName: "Velvet Pixie",
  url: "https://www.velvetpixiecattery.com",
  domain: "velvetpixiecattery.com",
  locale: "en_US",
  tagline: "TICA & CFA registered Devon Rex and Sphynx, raised underfoot.",
  description:
    "Velvet Pixie Cattery is a TICA & CFA registered Devon Rex and Sphynx cattery in Tampa, Florida. Health-tested parents, a transparent adoption process, and kittens raised underfoot in a private family home.",
  keywords: [
    "Devon Rex breeder",
    "Sphynx breeder",
    "TICA registered cattery",
    "CFA registered cattery",
    "health tested Devon Rex",
    "HCM screened Sphynx",
    "Devon Rex kittens",
    "Sphynx kittens",
    "ethical cat breeder United States",
  ],
  registrations: {
    tica: "[PLACEHOLDER]",
    cfa: "[PLACEHOLDER]",
  },
  location: {
    city: "Tampa",
    region: "Florida",
    regionCode: "FL",
    country: "United States",
    countryCode: "US",
    display: "Tampa, Florida",
    pickupNote: "Pickup is in Tampa, Florida. Travel is by in-cabin flight nanny only — never cargo.",
  },
  emails: {
    adoptions: "adoptions@velvetpixiecattery.com",
    health: "health@velvetpixiecattery.com",
    hello: "hello@velvetpixiecattery.com",
  },
  socials: [
    {
      label: "TikTok",
      handle: "@velvetpixiecattery",
      href: "https://www.tiktok.com/@velvetpixiecattery",
      icon: "tiktok",
    },
    {
      label: "Facebook",
      handle: "Velvet Pixie Cattery",
      href: "https://facebook.com/velvetpixiecattery",
      icon: "facebook",
    },
    {
      label: "Instagram",
      handle: "@velvetpixiecattery",
      href: "https://instagram.com/velvetpixiecattery",
      icon: "instagram",
    },
  ],
  cta: {
    primary: { label: "Apply for a Kitten", href: "/apply" },
    secondary: { label: "View Available Kittens", href: "/kittens" },
  },
  media: {
    heroBreederPhoto: {
      src: "/images/hero-breeder.jpg",
      alt: "The Velvet Pixie breeder holding three of her cats — two Devon Rex and one Sphynx",
      width: 1024,
      height: 1024,
      placeholder: false,
    },
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  summary: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", summary: "Who we are and how we raise our cats." },
  {
    label: "Kings & Queens",
    href: "/kings-and-queens",
    summary: "Our health-tested Devon Rex and Sphynx parents.",
  },
  {
    label: "Available Kittens",
    href: "/kittens",
    summary: "Current litters and the reservation waitlist.",
  },
  {
    label: "Adoption Process",
    href: "/process",
    summary: "Application, reservation, health guarantee and contract.",
  },
  { label: "Care Guides", href: "/care-guides", summary: "Breed care, written by us." },
  { label: "Reviews", href: "/reviews", summary: "Words from our adopters." },
  { label: "FAQ", href: "/faq", summary: "Pricing, travel, timelines and policies." },
];

export const footerNav = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Kings & Queens", href: "/kings-and-queens" },
      { label: "Available Kittens", href: "/kittens" },
      { label: "Past Litters", href: "/past-litters" },
    ],
  },
  {
    title: "Adoption",
    links: [
      { label: "Our Process", href: "/process" },
      { label: "Apply for a Kitten", href: "/apply" },
      { label: "Waitlist", href: "/kittens#waitlist" },
      { label: "Reviews", href: "/reviews" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Care Guides", href: "/care-guides" },
      { label: "FAQ", href: "/faq" },
      { label: "Health Guarantee", href: "/process#health-guarantee" },
      { label: "Breeding Rights", href: "/breeding-rights" },
      { label: "Contact", href: "/contact" },
      { label: "Your account", href: "/account" },
      { label: "Staff sign in", href: "/admin/login" },
    ],
  },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Website Terms", href: "/terms" },
] as const;

export type RouteDefinition = {
  path: string;
  label: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
};

export const routes: RouteDefinition[] = [
  { path: "/", label: "Home", priority: 1, changeFrequency: "weekly" },
  {
    path: "/kings-and-queens",
    label: "Kings & Queens",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/kittens",
    label: "Available Kittens",
    priority: 0.9,
    changeFrequency: "daily",
  },
  {
    path: "/past-litters",
    label: "Past Litters",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/process",
    label: "Adoption Process",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  { path: "/apply", label: "Apply", priority: 0.9, changeFrequency: "monthly" },
  {
    path: "/care-guides",
    label: "Care Guides",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  { path: "/reviews", label: "Reviews", priority: 0.6, changeFrequency: "monthly" },
  {
    path: "/breeding-rights",
    label: "Breeding Rights",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  { path: "/contact", label: "Contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/faq", label: "FAQ", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", label: "Privacy Policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", label: "Website Terms", priority: 0.3, changeFrequency: "yearly" },
];

/** Every public page, listed in the footer directory and the sitemap. */
export const siteDirectory = [
  { label: "Home", href: "/" },
  { label: "Kings & Queens", href: "/kings-and-queens" },
  { label: "Available Kittens", href: "/kittens" },
  { label: "Waitlist", href: "/kittens#waitlist" },
  { label: "Past Litters", href: "/past-litters" },
  { label: "Adoption Process", href: "/process" },
  { label: "Health Guarantee", href: "/process#health-guarantee" },
  { label: "Apply for a Kitten", href: "/apply" },
  { label: "Breeding Rights", href: "/breeding-rights" },
  { label: "Care Guides", href: "/care-guides" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Your Account", href: "/account" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Website Terms", href: "/terms" },
] as const;
