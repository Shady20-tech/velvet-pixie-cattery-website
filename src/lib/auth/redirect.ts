import { NextResponse } from "next/server";

/**
 * 303 with a relative Location. Behind the sandbox proxy `request.url` is the
 * internal origin, so an absolute redirect would send the browser to localhost.
 */
export function seeOther(location: string) {
  return new NextResponse(null, { status: 303, headers: { location } });
}
