import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import {
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
  publicEnv,
  serverEnv,
} from "@/lib/env";

const clientOptions = {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
} as const;

let publicClient: SupabaseClient | null = null;
let adminClient: SupabaseClient | null = null;

/** Anonymous, read-only client. RLS decides what it can see. */
export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  publicClient ??= createClient(publicEnv.supabaseUrl, publicEnv.supabaseAnonKey, clientOptions);
  return publicClient;
}

/** Service-role client. Server-only; bypasses RLS, so never import in a component. */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured()) return null;
  adminClient ??= createClient(publicEnv.supabaseUrl, serverEnv.supabaseServiceRoleKey, clientOptions);
  return adminClient;
}
