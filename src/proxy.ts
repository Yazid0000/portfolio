import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Langue retenue (cookie posé par le bouton fr/en) : une adresse sans préfixe renvoie vers /en.
// Sans cookie (robots, première visite), « / » reste en français.
export default function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (req.cookies.get("NEXT_LOCALE")?.value === "en" && pathname !== "/en" && !pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }
  return intl(req);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
