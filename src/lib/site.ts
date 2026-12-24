/**
 * Single source of truth for brand, contact and navigation data.
 * Placeholders marked `[PLACEHOLDER]` are intentionally unresolved until the
 * owner supplies verified registration numbers and location details.
 */

export const siteConfig = {
  name: "Velvet Pixie Cattery",
  shortName: "Velvet Pixie",
  url: "https://www.velvetpixiecattery.com",
  domain: "velvetpixiecattery.com",
  locale: "en_US",
  tagline: "TICA & CFA registered Devon Rex and Sphynx, raised underfoot.",
  description:
    "Velvet Pixie Cattery is a TICA & CFA registered Devon Rex and Sphynx cattery in the United States. Health-tested parents, a transparent adoption process, and kittens raised underfoot in a private family home.",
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
    region: "[PLACEHOLDER — State]",
    country: "United States",
    countryCode: "US",
  },
  emails: {
    adoptions: "adoptions@velvetpixiecattery.com",
    health: "health@velvetpixiecattery.com",
    hello: "hello@velvetpixiecattery.com",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/velvetpixiecattery" },
    { label: "Facebook", href: "https://facebook.com/velvetpixiecattery" },
  ],
  cta: {
    primary: { label: "Apply for a Kitten", href: "/apply" },
    secondary: { label: "View Available Kittens", href: "/kittens" },
  },
  media: {
    /**
     * The hero photograph. Drop the real breeder photo into `public/images/`,
     * point `src` at it (4:5 portrait, ideally 1200×1500) and set
     * `placeholder: false` — the "photo slot" caption then disappears by itself.
     */
    heroBreederPhoto: {
      src: "/images/hero-breeder-slot.png",
      alt: "Reserved frame for a real photograph of the Velvet Pixie breeder holding one of her Devon Rex and Sphynx cats",
      width: 960,
      height: 1200,
      placeholder: true,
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
      { label: "Accessibility", href: "/accessibility" },
      { label: "Admin", href: "/admin" },
    ],
  },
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
  { path: "/faq", label: "FAQ", priority: 0.7, changeFrequency: "monthly" },
  { path: "/accessibility", label: "Accessibility", priority: 0.3, changeFrequency: "yearly" },
];
