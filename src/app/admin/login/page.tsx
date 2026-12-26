import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/** The desk used to have its own door. It now shares the account sign-in page. */
export default function AdminLoginPage() {
  redirect("/account/sign-in?next=/admin");
}
