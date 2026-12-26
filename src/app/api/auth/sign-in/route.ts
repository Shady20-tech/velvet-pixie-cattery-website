import { EMAIL_PATTERN, safeNext } from "@/lib/auth/forms";
import { seeOther } from "@/lib/auth/redirect";
import { landingFor } from "@/lib/auth/routing";
import { createServerSupabase } from "@/lib/supabase/server";

/**
 * Sign-in is a plain form POST, not a Server Action. Actions are addressed by
 * a build-specific id, so a tab left open across a rebuild posts an id the new
 * server does not know and gets a 404. A stable URL cannot go stale.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = safeNext(form.get("next"));

  // Relative Location: behind a proxy request.url is the internal origin, so an
  // absolute redirect would send the browser to localhost.
  const back = (code: string) => seeOther(`/account/sign-in?next=${encodeURIComponent(next)}&error=${code}`);

  if (!EMAIL_PATTERN.test(email)) return back("email");
  if (password.length < 6) return back("password");

  const supabase = await createServerSupabase();
  if (!supabase) return back("unconfigured");

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return back(error.message === "Email not confirmed" ? "unconfirmed" : "credentials");
  }

  const { data: staffRow } = await supabase
    .from("staff")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  return seeOther(landingFor(Boolean(staffRow), next));
}
