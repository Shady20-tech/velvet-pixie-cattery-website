import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

const agreement = (message: string) =>
  z.boolean().refine((value) => value === true, { message });

export const applicationSchema = z.object({
  applicantName: z.string().trim().min(2, "Please give your full name.").max(120),
  email: z.email("A working email address is required — replies go there."),
  phone: optionalText(40),
  location: z.string().trim().min(2, "City and state help us plan pickup or travel.").max(160),

  homeType: z.enum(["own", "rent", "other"]).optional(),
  landlordApproval: z.boolean().optional(),
  householdMembers: optionalText(600),
  hasOtherPets: z.boolean().default(false),
  otherPetsDetails: optionalText(1200),
  vetReference: optionalText(300),

  breedExperience: optionalText(2500),
  breedPreference: z.enum(["devon-rex", "sphynx", "either"]).default("either"),
  kittenPreference: optionalText(200),
  timeline: z.enum(["asap", "3-6-months", "6-12-months", "flexible"]).optional(),
  breedingRights: z.boolean().default(false),
  referralSource: optionalText(200),
  message: optionalText(4000),

  indoorOnlyAgreement: agreement("Every Velvet Pixie cat lives indoors only."),
  noDeclawAgreement: agreement("Declawing is a deal-breaker and is never allowed."),
  spayNeuterAgreement: agreement("Spay or neuter proof is due at six months."),
  vetExamAgreement: agreement("A vet exam within 72 hours of pickup is required."),
  lifetimeReturnAgreement: agreement("The cat comes back to us, never to a shelter."),

  // Honeypot: real people never see this field.
  // Honeypot: accepted by the schema, rejected by the route when non-empty.
  website: z.string().max(500).optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const flattened = z.flattenError(error);
  const entries = Object.entries(flattened.fieldErrors) as [string, string[] | undefined][];
  return Object.fromEntries(
    entries.filter(([, messages]) => messages?.length).map(([field, messages]) => [field, messages![0]!]),
  );
}
