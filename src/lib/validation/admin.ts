import { z } from "zod";

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const slug = z
  .string()
  .trim()
  .min(2, "A slug of at least two characters.")
  .max(80)
  .regex(slugPattern, "Lowercase letters, numbers and single hyphens only.");

const optional = (max: number) => z.string().trim().max(max).optional().default("");

const dateString = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use a YYYY-MM-DD date.");

const optionalDate = z
  .string()
  .trim()
  .refine((value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value), "Use a YYYY-MM-DD date.")
  .optional()
  .default("");

const photoList = z
  .string()
  .optional()
  .default("[]")
  .transform((value, ctx) => {
    try {
      const parsed: unknown = JSON.parse(value || "[]");
      if (!Array.isArray(parsed)) throw new Error("not an array");
      return parsed.filter((item): item is string => typeof item === "string");
    } catch {
      ctx.addIssue({ code: "custom", message: "Photos could not be read." });
      return [];
    }
  });

export const catSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  callName: z.string().trim().min(2, "The call name is what the site shows.").max(60),
  registeredName: z.string().trim().min(2, "The registered name is required.").max(160),
  slug,
  breed: z.enum(["devon-rex", "sphynx"]),
  role: z.enum(["king", "queen"]),
  birthdate: dateString,
  colour: z.string().trim().min(2, "Colour is required.").max(80),
  pattern: optional(80),
  eyeColour: optional(60),
  weight: optional(20),
  titles: optional(400),
  tica: optional(60),
  cfa: optional(60),
  summary: optional(600),
  personality: optional(1200),
  traits: optional(1200),
  hcmScanDate: optionalDate,
  hcmResult: z.enum(["clear", "pending", "affected"]).default("pending"),
  hcmDetail: optional(400),
  felvStatus: optional(60),
  felvDate: optionalDate,
  healthPdfUrl: z.string().trim().max(600).optional().default(""),
  photos: photoList,
  isFeatured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(100),
});

export const litterSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().trim().min(3, "Give the litter a title.").max(120),
  breed: z.enum(["devon-rex", "sphynx"]),
  birthdate: dateString,
  sireId: z.string().uuid().optional().or(z.literal("")),
  damId: z.string().uuid().optional().or(z.literal("")),
  status: z.enum(["current", "past", "planned"]).default("current"),
  description: optional(1200),
  goHomeFrom: optionalDate,
  photos: photoList,
  sortOrder: z.coerce.number().int().min(0).max(9999).default(100),
});

export const kittenSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  litterId: z.string().uuid("Choose the litter this kitten belongs to."),
  name: z.string().trim().min(1, "Kitten name is required.").max(60),
  slug: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("")
    .refine((value) => value === "" || slugPattern.test(value), "Lowercase letters, numbers and hyphens only."),
  sex: z.enum(["male", "female"]),
  colour: z.string().trim().min(2, "Colour is required.").max(80),
  pattern: optional(80),
  status: z.enum(["available", "under_evaluation", "reserved", "placed"]).default("available"),
  temperament: optional(600),
  notes: optional(800),
  photos: photoList,
});

export const reviewSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  clientName: z.string().trim().min(2, "The name we publish is required.").max(120),
  location: optional(120),
  kittenName: optional(80),
  breed: z.enum(["devon-rex", "sphynx", ""]).optional().default(""),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  content: z.string().trim().min(40, "At least 40 characters, so it is worth reading.").max(3000),
  mediaUrl: z.string().trim().max(600).optional().default(""),
  mediaType: z.enum(["image", "video", ""]).optional().default(""),
  status: z.enum(["pending", "published"]).default("pending"),
});

export const guideSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().trim().min(6, "A guide needs a title.").max(160),
  slug: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("")
    .refine((value) => value === "" || slugPattern.test(value), "Lowercase letters, numbers and hyphens only."),
  breed: z.enum(["devon-rex", "sphynx", ""]).optional().default(""),
  category: optional(80),
  excerpt: optional(400),
  content: z.string().trim().min(80, "Write at least a paragraph.").max(20000),
  coverUrl: z.string().trim().max(600).optional().default(""),
  readTime: optional(40),
  vetReviewed: z.boolean().default(false),
  publish: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(100),
});

export type CatInput = z.infer<typeof catSchema>;
export type LitterInput = z.infer<typeof litterSchema>;
export type KittenInput = z.infer<typeof kittenSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type GuideInput = z.infer<typeof guideSchema>;
