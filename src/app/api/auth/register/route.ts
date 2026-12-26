import { EMAIL_PATTERN, safeNext } from "@/lib/auth/forms";
import { seeOther } from "@/lib/auth/redirect";
import { publicEnv } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = safeNext(form.get("next"));

  const back = (code: string) => seeOther(`/account/sign-in?next=${encodeURIComponent(next)}&error=${code}`);

  if (!EMAIL_PATTERN.test(email)) return back("email");
  if (password.length < 8) return back("password-weak");

  const supabase = await createServerSupabase();
  if (!supabase) return back("unconfigured");

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${publicEnv.siteUrl}/auth/confirm?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) return back("other");

  return seeOther(
    `/account/sign-in?next=${encodeURIComponent(next)}&sent=${encodeURIComponent(email)}`,
  );
}
