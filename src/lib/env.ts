/**
 * Environment access layer.
 *
 * Every integration is optional at runtime: the site must build and render on
 * a laptop with no keys, so the data layer falls back to `src/data` and the
 * forms report that delivery is unavailable instead of pretending to send.
 */

export const publicEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.velvetpixiecattery.com",
} as const;

export const serverEnv = {
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  resendFromAdoptions:
    process.env.RESEND_FROM_ADOPTIONS ?? "Velvet Pixie <adoptions@velvetpixiecattery.com>",
  resendFromHealth:
    process.env.RESEND_FROM_HEALTH ?? "Velvet Pixie Health <health@velvetpixiecattery.com>",
  resendFromHello: process.env.RESEND_FROM_HELLO ?? "Velvet Pixie <hello@velvetpixiecattery.com>",
  adminNotifyEmail: process.env.ADMIN_NOTIFY_EMAIL ?? "adoptions@velvetpixiecattery.com",
  formspreeFormId: process.env.FORMSPREE_FORM_ID ?? "",
  formspreeEnquiryFormId: process.env.FORMSPREE_ENQUIRY_FORM_ID ?? process.env.FORMSPREE_FORM_ID ?? "",
} as const;

export function isSupabaseConfigured(): boolean {
  return Boolean(publicEnv.supabaseUrl && publicEnv.supabaseAnonKey);
}

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(publicEnv.supabaseUrl && serverEnv.supabaseServiceRoleKey);
}

export function isResendConfigured(): boolean {
  return Boolean(serverEnv.resendApiKey);
}

export function isFormspreeConfigured(): boolean {
  return Boolean(serverEnv.formspreeFormId);
}
