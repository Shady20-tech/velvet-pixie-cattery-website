/**
 * Environment access layer.
 *
 * Phase 1 ships configuration stubs only — no Supabase or Resend client is
 * instantiated yet. Phase 4 replaces these helpers with real clients.
 * Values live in `.env.local` (see `.env.example`).
 */

export const publicEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.velvetpixiecattery.com",
} as const;

export const serverEnv = {
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  resendFromAdoptions: process.env.RESEND_FROM_ADOPTIONS ?? "Velvet Pixie <adoptions@velvetpixiecattery.com>",
  resendFromHealth: process.env.RESEND_FROM_HEALTH ?? "Velvet Pixie Health <health@velvetpixiecattery.com>",
  resendFromHello: process.env.RESEND_FROM_HELLO ?? "Velvet Pixie <hello@velvetpixiecattery.com>",
  adminNotifyEmail: process.env.ADMIN_NOTIFY_EMAIL ?? "adoptions@velvetpixiecattery.com",
} as const;

export function isSupabaseConfigured(): boolean {
  return Boolean(publicEnv.supabaseUrl && publicEnv.supabaseAnonKey);
}
