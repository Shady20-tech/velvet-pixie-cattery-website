import { cache } from "react";

import { createServerSupabase } from "@/lib/supabase/server";

export type Viewer = {
  id: string;
  email: string;
  emailConfirmed: boolean;
  isStaff: boolean;
};

async function loadViewer(): Promise<Viewer | null> {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: staffRow } = await supabase
    .from("staff")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  return {
    id: data.user.id,
    email: data.user.email ?? "",
    emailConfirmed: Boolean(data.user.email_confirmed_at ?? data.user.confirmed_at),
    isStaff: Boolean(staffRow),
  };
}

/**
 * The signed-in user for this request, or null. Cached per render pass so a
 * page can ask twice (layout + form) without hitting GoTrue twice.
 */
export const getViewer = cache(loadViewer);
