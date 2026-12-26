import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AdminNav } from "@/components/admin/admin-nav";
import { signOutAction } from "@/lib/auth/actions";
import { getViewer } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cattery desk",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-20">
      <div className="border border-stone bg-ivory p-8">
        <p className="eyebrow text-gold-ink">Cattery desk</p>
        <h1 className="mt-3 font-display text-[1.7rem] leading-tight text-espresso">{title}</h1>
        <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-espresso-soft">{children}</div>
      </div>
    </div>
  );
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) {
    return (
      <Panel title="Connect Supabase to open the desk">
        <p>
          The dashboard signs staff in through Supabase Auth and stores everything in Postgres. Until
          the keys exist, it has nothing to talk to.
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Create a project and copy the URL, the anon key and the service-role key into{" "}
            <code className="text-espresso">.env.local</code> (or Vercel).
          </li>
          <li>
            Run <code className="text-espresso">supabase/schema.sql</code> in the SQL editor.
          </li>
          <li>Create your login in Authentication → Users.</li>
          <li>
            Add that user to <code className="text-espresso">public.staff</code> — see{" "}
            <code className="text-espresso">supabase/README.md</code>.
          </li>
        </ol>
        <p>
          <Link href="/" className="text-plum underline decoration-champagne underline-offset-4">
            Back to the site
          </Link>
        </p>
      </Panel>
    );
  }

  const viewer = await getViewer();
  if (!viewer) redirect("/account/sign-in?next=/admin");

  if (!viewer.isStaff) {
    return (
      <Panel title="This account is not on the staff list">
        <p>
          You are signed in as <strong className="text-espresso">{viewer.email}</strong>, but that
          account has no row in <code className="text-espresso">public.staff</code>, so the dashboard
          stays closed. Ask the breeder to add it.
        </p>
        <form action={signOutAction}>
          <button
            type="submit"
            className="rounded-[2px] border border-stone-deep px-5 py-2.5 text-[0.75rem] uppercase tracking-[0.16em] text-espresso hover:border-plum hover:text-plum"
          >
            Sign out
          </button>
        </form>
      </Panel>
    );
  }

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-alabaster">
      <header className="sticky top-0 z-40 border-b border-espresso/20 bg-espresso text-ivory">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="font-display text-[1.05rem] tracking-[0.02em]">Velvet Pixie</span>
            <span className="border border-champagne/50 px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.2em] text-champagne-light">
              Desk
            </span>
          </Link>
          <AdminNav />
          <div className="ml-auto flex items-center gap-4 text-[0.6875rem] uppercase tracking-[0.14em]">
            <Link href="/" className="text-ivory/70 hover:text-ivory">
              View site
            </Link>
            <span className="hidden text-ivory/60 sm:inline">{viewer.email}</span>
            <form action={signOutAction}>
              <button type="submit" className="text-ivory/70 hover:text-ivory">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">{children}</div>
      </main>

      <footer className="border-t border-stone px-4 py-4 text-center text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted">
        {siteConfig.name} · staff only · every photo is watermarked on upload
      </footer>
    </div>
  );
}
