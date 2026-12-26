export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Only same-origin paths, never a protocol-relative or absolute URL. */
export function safeNext(value: unknown, fallback = "/account"): string {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

export const AUTH_ERRORS: Record<string, string> = {
  email: "That email address does not look right.",
  password: "Passwords are at least six characters.",
  "password-weak": "Use at least eight characters.",
  credentials: "That email and password do not match an account.",
  unconfirmed: "Please confirm your email first — the link is in your inbox.",
  unconfigured: "Accounts are not connected yet. Add the Supabase keys to enable them.",
  other: "That did not work. Try again in a moment.",
};

export function messageForError(code: string | undefined): string | undefined {
  return code ? (AUTH_ERRORS[code] ?? AUTH_ERRORS.other) : undefined;
}
