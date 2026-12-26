"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { EMAIL_PATTERN } from "@/lib/auth/forms";
import type { AuthState } from "@/lib/auth/state";
import { publicEnv } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";

export async function resendConfirmationAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", field: "email", message: "That email address does not look right." };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return { status: "error", message: "Accounts are not connected yet." };
  }

  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: `${publicEnv.siteUrl}/auth/confirm?next=${encodeURIComponent("/account")}`,
    },
  });

  if (error) return { status: "error", message: error.message };
  return { status: "sent", message: email };
}

export async function signOutAction(): Promise<void> {
  const supabase = await createServerSupabase();
  await supabase?.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
