/**
 * Where a signed-in account lands. Staff belong in the desk; everyone else
 * returns to the page that sent them to sign in. Keeping this in one place
 * stops the staff bounce from looping through /admin.
 */
export function landingFor(isStaff: boolean, next: string): string {
  if (isStaff) return next.startsWith("/admin") ? next : "/admin";
  return next.startsWith("/admin") ? "/account" : next;
}
