import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { isSupabaseConfigured, publicEnv } from "@/lib/env";

/**
 * Two jobs: keep the Supabase auth cookie fresh, and bounce signed-out
 * visitors away from /admin before the page renders.
 *
 * The redirect is optimistic only — the admin layout re-checks the session and
 * the staff row on every request. Proxy cannot be the authorisation boundary.
 */
export async function proxy(request: NextRequest) {
  if (!isSupabaseConfigured()) return NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient(publicEnv.supabaseUrl, publicEnv.supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/admin") && !data.user) {
    const url = request.nextUrl.clone();
    url.pathname = "/account/sign-in";
    url.search = "";
    // The old /admin/login address lands in the desk once signed in.
    url.searchParams.set("next", pathname === "/admin/login" ? "/admin" : `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|brand|images|documents|favicon.ico|icon.png|apple-icon.png|opengraph-image).*)",
  ],
};
