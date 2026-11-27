import { NextRequest, NextResponse } from "next/server";

// Réécrit chaque requête vers /sites/[host]/... : un seul déploiement sert tous les sites.
export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase().split(":")[0];
  const { pathname } = req.nextUrl;
  const appHosts = ["localhost", "127.0.0.1"];
  if (!host || appHosts.includes(host) || host.endsWith(".vercel.app") || pathname.startsWith("/sites/") || pathname.startsWith("/_next")) {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = `/sites/${host}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api|_next|favicon.ico).*)"] };
