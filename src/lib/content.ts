/**
 * Editorial content for Phase 1 placeholder pages.
 * Copy is written to be replaced by verified facts (Phase 2) and database
 * records (Phase 4) — nothing here invents pricing, litters or credentials.
 */

export type Breed = {
  slug: "devon-rex" | "sphynx";
  name: string;
  latin: string;
  summary: string;
  traits: { label: string; value: string }[];
  care: string[];
};

export const breeds: Breed[] = [
  {
    slug: "devon-rex",
    name: "Devon Rex",
    latin: "Felis catus · rex mutation",
    summary:
      "The pixie of the cat world. A soft, rippled coat, enormous ears and a face that reads every mood in the room. Devons are social to the point of nosiness — they follow, supervise and sleep against you.",
    traits: [
      { label: "Coat", value: "Short, wavy, low-shedding" },
      { label: "Temperament", value: "Affectionate, playful, people-focused" },
      { label: "Weight", value: "2.3 – 4.5 kg" },
      { label: "Grooming", value: "Minimal; ears weekly" },
    ],
    care: ["Warmth and soft bedding", "Ear and nail care", "Interactive play daily"],
  },
  {
    slug: "sphynx",
    name: "Sphynx",
    latin: "Felis catus · hairless",
    summary:
      "Warm to the touch and impossible to ignore. The Sphynx is a peach-fuzz cat with a velvet nap, a permanent curiosity and a need to be wherever the people are — usually under the duvet.",
    traits: [
      { label: "Coat", value: "Hairless with fine down" },
      { label: "Temperament", value: "Outgoing, comedic, deeply bonded" },
      { label: "Weight", value: "3 – 5.5 kg" },
      { label: "Grooming", value: "Weekly bath and ear care" },
    ],
    care: ["Weekly skin care", "Sun and draft protection", "Warm sweaters in winter"],
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  summary: string;
  detail: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Application",
    summary: "Tell us about your home, your household and your experience with the breed.",
    detail:
      "Applications are reviewed by a person, not an algorithm. We look for indoor-only homes, a plan for vet care, and realistic expectations about a breed that needs company.",
  },
  {
    number: "02",
    title: "Conversation & video call",
    summary: "A scheduled call to meet the kittens, see the cattery and ask every question.",
    detail:
      "You will see the room, the parents and the litter live. We would rather answer forty questions now than have a mismatch later.",
  },
  {
    number: "03",
    title: "Reservation",
    summary: "A signed contract and a reservation fee hold your kitten until pickup.",
    detail:
      "Reservation terms, health guarantee and spay/neuter obligations are in writing before any payment is made. No deposits by social media DM, ever.",
  },
  {
    number: "04",
    title: "Preparation",
    summary: "Weekly photos and updates while your kitten grows, plus a home-prep checklist.",
    detail:
      "We send weight checks, vaccine dates and a shopping list built for the breed — food, litter, warmth, safe toys.",
  },
  {
    number: "05",
    title: "Gotcha day",
    summary: "In-person pickup or a flight nanny, with a health record and a go-home kit.",
    detail:
      "Kittens leave at 12–14 weeks with vaccines, deworming, microchip, a vet check and their registration paperwork.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "How much does a Velvet Pixie kitten cost?",
    answer:
      "Pricing depends on breed, colour and whether a kitten is placed as a pet or show prospect. Your application packet lists the current range for each breed in writing. We never discuss a deposit before you have seen the contract, the parents and the kitten on a video call.",
  },
  {
    question: "Are your cats registered?",
    answer:
      "Yes. Our breeding cats and litters are registered with TICA and CFA, and registration numbers are published across the site. Every kitten leaves with its registration paperwork and a no-breeding contract unless a breeding arrangement has been agreed in advance.",
  },
  {
    question: "Do you ship kittens?",
    answer:
      "We do not use cargo. Adopters either collect their kitten in person or we arrange a flight nanny who carries the kitten in the cabin and hands them over directly. Flight nanny costs are quoted separately and paid to the provider.",
  },
  {
    question: "What health testing do the parents receive?",
    answer:
      "Breeding cats are screened with a cardiac ultrasound read by a cardiologist, genetic panels relevant to the breed, and FeLV/FIV testing. Devon Rex lines are also checked for pyruvate kinase deficiency and hypokalemia. Results are available to approved adopters and summarised on each parent's profile.",
  },
  {
    question: "At what age do kittens go home?",
    answer:
      "Never before 12 weeks, and usually between 12 and 14 weeks. By then kittens are vaccinated, dewormed, microchipped, litter trained and well past the fragile early weeks. Spay or neuter proof is due at six months under the adoption contract.",
  },
  {
    question: "How does the waitlist work?",
    answer:
      "Apply first, then join the waitlist once approved. Waitlist families are contacted in order when a litter is expected, and kittens are matched by temperament and household rather than first-come. You can pause or leave the waitlist at any time before a reservation is signed.",
  },
  {
    question: "Can I visit the cattery?",
    answer:
      "Approved adopters meet the cattery and the litter on a scheduled video call. In-person visits are limited to pickup days because of biosecurity — a single outside infection can endanger a whole litter.",
  },
  {
    question: "What happens if I can no longer keep my cat?",
    answer:
      "Our contract requires that the cat comes back to us rather than being rehomed or surrendered elsewhere. We support our cats for life, and we will always take one of our own back.",
  },
  {
    question: "How can I verify you are legitimate?",
    answer:
      "Every message from us comes from an @velvetpixiecattery.com address. We never request deposits through social media DMs, cash apps or gift cards, and we never hand over a kitten without a signed contract and a live video call. If an offer looks unusual, email us directly before sending money.",
  },
];

export type CareGuide = {
  title: string;
  category: string;
  summary: string;
  readTime: string;
};

export const careGuides: CareGuide[] = [
  {
    title: "Bathing a Sphynx without a battle",
    category: "Sphynx care",
    summary:
      "Oils build up on hairless skin. A weekly routine — warm water, a gentle cleanser, a warm towel — keeps skin healthy and ears clean.",
    readTime: "6 min",
  },
  {
    title: "Devon Rex ears: the weekly five minutes",
    category: "Devon Rex care",
    summary:
      "Large ears trap wax. Here is the calm, treat-first method we use from kittenhood so ear cleaning never becomes a wrestling match.",
    readTime: "4 min",
  },
  {
    title: "Feeding a high-energy, low-body-fat cat",
    category: "Nutrition",
    summary:
      "Sphynx and Devon Rex run hot. We cover portioning, moisture-rich food, and how to read body condition instead of the scale alone.",
    readTime: "8 min",
  },
  {
    title: "Keeping a hairless cat warm in winter",
    category: "Home setup",
    summary:
      "Heated beds, sweater fit, draft-free corners and safe heat sources — plus what to avoid when the house gets cold.",
    readTime: "5 min",
  },
  {
    title: "Kitten-proofing a small apartment",
    category: "Home setup",
    summary:
      "Vertical space, window safety, plants to remove and the three zones every kitten needs in a compact home.",
    readTime: "7 min",
  },
  {
    title: "HCM in plain language",
    category: "Health",
    summary:
      "What a cardiac screening actually measures, why a clear scan is not a lifetime guarantee, and the questions to ask your vet.",
    readTime: "9 min",
  },
  {
    title: "The first 72 hours home",
    category: "New kitten",
    summary:
      "One room, one routine, no visitors. A calm, evidence-led settling plan for the first three days and nights.",
    readTime: "6 min",
  },
  {
    title: "Spay and neuter at six months",
    category: "Health",
    summary:
      "Why our contract asks for proof at six months, what recovery looks like, and how to prepare the house beforehand.",
    readTime: "5 min",
  },
];

export const healthGuaranteePoints: { title: string; detail: string }[] = [
  {
    title: "Vet-checked before pickup",
    detail:
      "Every kitten is examined by our veterinarian, vaccinated to age, dewormed and cleared for travel before gotcha day.",
  },
  {
    title: "Written genetic guarantee",
    detail:
      "The adoption contract carries a documented guarantee period for congenital and genetic conditions, with the exact terms stated before any payment.",
  },
  {
    title: "Screened parents",
    detail:
      "Cardiac ultrasounds, breed-relevant DNA panels and FeLV/FIV testing are on file for every breeding cat, and shared with approved adopters.",
  },
  {
    title: "72-hour vet window",
    detail:
      "You have three days to have your own veterinarian examine the kitten, and we cover the documented findings under the contract terms.",
  },
  {
    title: "Lifetime return promise",
    detail:
      "If life changes, the cat comes back to us — never to a shelter, a rehoming site or a stranger.",
  },
  {
    title: "Breeder support, not a handoff",
    detail:
      "Questions about food, skin, behaviour or vet visits do not expire. You keep our email for the life of the cat.",
  },
];

export const catteryPrinciples: { title: string; detail: string }[] = [
  {
    title: "Registered, not improvised",
    detail:
      "TICA and CFA registrations, documented pedigrees and health records for every cat in the program.",
  },
  {
    title: "Raised underfoot",
    detail:
      "Litters grow up in our living space — household noise, visitors, dogs, vacuum cleaners and all. Never a cage room.",
  },
  {
    title: "Matched, not sold",
    detail:
      "We place kittens by temperament and household, and we decline applications that are not a fit.",
  },
  {
    title: "Transparent about limits",
    detail:
      "Health screening reduces risk; it does not erase it. We tell you what we test for and what we cannot promise.",
  },
];

export const adoptionIncludes: string[] = [
  "TICA / CFA registration paperwork",
  "Age-appropriate vaccinations and deworming",
  "Microchip registered to you",
  "Veterinary health certificate",
  "Go-home kit with food, blanket and records",
  "Lifetime breeder support",
];


export type VerificationItem = {
  key: string;
  label: string;
  detail: string;
  image?: string;
  icon?: "cardiac" | "dna" | "shield" | "return";
};

export const verifications: VerificationItem[] = [
  {
    key: "tica",
    label: "TICA Registered",
    detail: "Cattery & litters",
    image: "/brand/tica-badge.jpg",
  },
  {
    key: "cfa",
    label: "CFA Registered",
    detail: "Cattery & litters",
    image: "/brand/cfa-badge.jpg",
  },
  {
    key: "hcm",
    label: "HCM Scanned Annually",
    detail: "Cardiologist-read echo",
    icon: "cardiac",
  },
  {
    key: "felv",
    label: "FeLV / FIV Negative",
    detail: "Tested before breeding",
    icon: "shield",
  },
  {
    key: "takeback",
    label: "Lifetime Take-Back",
    detail: "Our cats never leave us",
    icon: "return",
  },
];

export type ParentPreview = {
  role: string;
  breed: "Devon Rex" | "Sphynx";
  registeredName: string;
  hcm: string;
  panel: string;
};

export const parentsPreview: ParentPreview[] = [
  {
    role: "Stud",
    breed: "Devon Rex",
    registeredName: "Registered name pending",
    hcm: "[Month Year]",
    panel: "Cardiac + DNA panel",
  },
  {
    role: "Dam",
    breed: "Devon Rex",
    registeredName: "Registered name pending",
    hcm: "[Month Year]",
    panel: "Cardiac + DNA panel",
  },
  {
    role: "Stud",
    breed: "Sphynx",
    registeredName: "Registered name pending",
    hcm: "[Month Year]",
    panel: "Cardiac + DNA panel",
  },
  {
    role: "Dam",
    breed: "Sphynx",
    registeredName: "Registered name pending",
    hcm: "[Month Year]",
    panel: "Cardiac + DNA panel",
  },
];

export type AdoptionStep = {
  number: string;
  title: string;
  summary: string;
};

export const adoptionSteps: AdoptionStep[] = [
  {
    number: "01",
    title: "Submit application",
    summary: "Ten minutes, no fee, no obligation. Tell us about your home and the cat you hope for.",
  },
  {
    number: "02",
    title: "Approval & waitlist",
    summary: "A real conversation, then a place in order once we are both sure it is a fit.",
  },
  {
    number: "03",
    title: "Weekly updates & vet checks",
    summary: "Photos, weights and vaccine dates while your kitten grows, plus the contract up front.",
  },
  {
    number: "04",
    title: "Go home at 12–16 weeks",
    summary: "Pickup or flight nanny, with records, registration papers and a go-home kit.",
  },
];

export type TestimonialSlot = {
  id: string;
  household: string;
  breed: string;
  format: "photo" | "video";
  note: string;
};

export const testimonialSlots: TestimonialSlot[] = [
  {
    id: "slot-01",
    household: "Adopter 01",
    breed: "Devon Rex",
    format: "photo",
    note: "Photo of the family with their kitten, published only after a completed adoption.",
  },
  {
    id: "slot-02",
    household: "Adopter 02",
    breed: "Sphynx",
    format: "video",
    note: "A 30–60 second clip of the cat at home, filmed by the adopter, not by us.",
  },
  {
    id: "slot-03",
    household: "Adopter 03",
    breed: "Devon Rex",
    format: "photo",
    note: "The written review is quoted exactly as sent — including anything critical.",
  },
];
