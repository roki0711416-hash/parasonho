import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "./app/lib/i18n/config";

function isComingSoon(): boolean {
  const explicit = process.env.COMING_SOON;
  if (explicit === "true") return true;
  return false;
}

function pathnameHasLocale(pathname: string): boolean {
  const segment = pathname.split("/")[1];
  return segment ? isLocale(segment) : false;
}

function withHostHeaders(response: NextResponse, request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0] ?? "";
  if (host.endsWith(".vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isComingSoon()) {
    const localeSegment = pathname.split("/")[1];
    const basePath = isLocale(localeSegment) ? pathname.replace(`/${localeSegment}`, "") || "/" : pathname;

    if (basePath === "/coming-soon" || basePath.startsWith("/google")) {
      return withHostHeaders(NextResponse.next(), request);
    }

    const url = request.nextUrl.clone();
    if (isLocale(localeSegment)) {
      url.pathname = `/${localeSegment}/coming-soon`;
    } else {
      url.pathname = `/${defaultLocale}/coming-soon`;
    }
    return withHostHeaders(NextResponse.rewrite(url), request);
  }

  if (!pathnameHasLocale(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
    return withHostHeaders(NextResponse.redirect(url), request);
  }

  return withHostHeaders(NextResponse.next(), request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|images/|parasonho-logo|api/|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|pdf|txt|xml|json|html|woff|woff2|ttf)$).*)",
  ],
};
