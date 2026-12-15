import { NextResponse, type NextRequest } from "next/server";
import { getItemsCached } from "@/lib/admin/store";

const INITIATIVE_PATH = /^\/initiatives\/([^/]+)\/?$/;

/**
 * Keeps the public initiative detail pages honest: because slugs can be added
 * or removed from /admin at runtime, the page streams behind a Suspense shell
 * and cannot set a real 404 status by itself. Checking the slug here (before
 * streaming starts) returns an actual 404 for missing initiatives.
 */
export async function proxy(request: NextRequest) {
  const match = INITIATIVE_PATH.exec(request.nextUrl.pathname);
  if (!match) return NextResponse.next();

  let slug: string;
  try {
    slug = decodeURIComponent(match[1]);
  } catch {
    return notFound(request);
  }

  // Memoised: this runs on every initiative page request, and the store may be
  // a network hop (Upstash REST) rather than a local file read.
  const initiatives = await getItemsCached<{ slug: string }>("initiatives");
  if (!initiatives.some((item) => item.slug === slug)) {
    return notFound(request);
  }

  return NextResponse.next();
}

function notFound(request: NextRequest) {
  return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}

export const config = {
  matcher: "/initiatives/:slug",
};
