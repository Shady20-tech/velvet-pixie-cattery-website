"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { AuthState } from "@/lib/auth/state";
import { publicEnv } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function safeNext(value: unknown, fallback: string): string {
  const next = typeof value === "string" ? value : "";
  // Only same-origin paths, never a protocol-relative or absolute URL.
  return next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

export async function signInAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"), "/account");

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", field: "email", message: "That email address does not look right." };
  }
  if (password.length < 6) {
    return { status: "error", field: "password", message: "Passwords are at least six characters." };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      status: "error",
      message: "Sign-in is not connected yet. Add the Supabase keys to enable accounts.",
    };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    const message =
      error.message === "Email not confirmed"
        ? "Please confirm your email first — the link is in your inbox."
        : error.message === "Invalid login credentials"
          ? "That email and password do not match an account."
          : error.message;
    return { status: "error", message };
  }

  revalidatePath("/", "layout");
  redirect(next);
}

export async function registerAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"), "/account");

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", field: "email", message: "That email address does not look right." };
  }
  if (password.length < 8) {
    return { status: "error", field: "password", message: "Use at least eight characters." };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      status: "error",
      message: "Accounts are not connected yet. Add the Supabase keys to enable registration.",
    };
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${publicEnv.siteUrl}/auth/confirm?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) return { status: "error", message: error.message };

  return { status: "sent", message: email };
}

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
