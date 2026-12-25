import { z } from "zod";

export const reviewSchema = z.object({
  name: z.string().trim().min(2, "Please give the name we should publish.").max(120),
  email: z.email("A working email address is required so we can verify the adoption."),
  city: z.string().trim().min(2, "City is published alongside your name.").max(80),
  state: z.string().trim().min(2, "Two-letter state, please.").max(2),
  kitten: z.string().trim().min(1, "Which kitten did you adopt?").max(80),
  format: z.enum(["photo", "video", "none"]).default("none"),
  quote: z
    .string()
    .trim()
    .min(40, "A few sentences, please — at least 40 characters.")
    .max(3000),
  consent: z.boolean().refine((value) => value === true, {
    message: "We need permission to publish with your name, city and kitten's name.",
  }),
  website: z.string().max(500).optional(),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
