import { z } from "zod";

import { fieldErrors } from "./application";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please give your name.").max(120),
  email: z.email("A working email address is required."),
  topic: z.enum(["general", "kitten", "health", "press", "existing-adopter"]).default("general"),
  deliveryPreference: z.enum(["pickup", "flight-nanny", "unsure"]).optional(),
  message: z.string().trim().min(10, "Tell us a little more — ten characters at least.").max(4000),
  // Honeypot: accepted by the schema, rejected by the route when non-empty.
  website: z.string().max(500).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export { fieldErrors };
