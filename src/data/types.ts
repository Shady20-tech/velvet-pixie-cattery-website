export type BreedSlug = "devon-rex" | "sphynx";

export type CatRole = "stud" | "dam";

export type Photo = { url: string; alt?: string };

export type Cat = {
  slug: string;
  registeredName: string;
  callName: string;
  breed: BreedSlug;
  role: CatRole;
  sex: "male" | "female";
  born: string;
  colour: string;
  pattern: string;
  eyeColour: string;
  weight: string;
  titles: string[];
  registration: { tica: string | null; cfa: string | null };
  summary: string;
  temperament: string;
  traits: { label: string; value: string }[];
  pedigree: Pedigree;
  health: HealthTest[];
  healthRecord: { href: string; label: string } | null;
  gallery: { label: string; note: string }[];
  photos?: Photo[];
};

export type Pedigree = {
  sire: PedigreeAncestor;
  dam: PedigreeAncestor;
};

export type PedigreeAncestor = {
  name: string;
  detail: string;
  sire?: { name: string; detail: string };
  dam?: { name: string; detail: string };
};

export type HealthTest = {
  key: string;
  label: string;
  method: string;
  date: string;
  result: string;
  status: "clear" | "negative" | "pending";
};

export type LitterStatus = "nursery" | "archived" | "planned";

export type KittenStatus = "available" | "under-evaluation" | "reserved" | "home";

export type Kitten = {
  slug: string;
  name: string;
  sex: "male" | "female";
  colour: string;
  pattern: string;
  status: KittenStatus;
  temperament: string;
  note: string;
  photos?: Photo[];
};

export type Litter = {
  id: string;
  name: string;
  breed: BreedSlug;
  born: string;
  status: LitterStatus;
  sireSlug: string;
  damSlug: string;
  goHomeFrom: string;
  story: string;
  photos?: Photo[];
  kittens: Kitten[];
  reviewIds: string[];
};

export type ReviewFormat = "photo" | "video";

export type ReviewStatus = "published" | "pending";

export type ReviewMedia = { url: string; type: "image" | "video" };

export type Review = {
  id: string;
  family: string;
  city: string;
  region: string;
  kittenName: string;
  breed: BreedSlug;
  format: ReviewFormat;
  quote: string;
  submitted: string;
  status: ReviewStatus;
  litterId: string | null;
  video: { provider: string; title: string } | null;
  media?: ReviewMedia | null;
};

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; title: string; text: string; tone?: "note" | "warning" }
  | { type: "table"; head: string[]; rows: string[][] };

export type ArticleSection = {
  id: string;
  title: string;
  blocks: ArticleBlock[];
};

export type Article = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  breed: BreedSlug;
  summary: string;
  readTime: string;
  published: string;
  updated: string;
  author: string;
  vetReviewed: boolean;
  takeaways: string[];
  sections: ArticleSection[];
  /** Storage URL for the guide's cover, when the breeder uploaded one. */
  coverImage?: string | null;
};

export type PlannedGuide = {
  title: string;
  category: string;
  summary: string;
  readTime: string;
};
