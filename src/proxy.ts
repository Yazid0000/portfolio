import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Langue retenue (cookie posé par le bouton fr/en) : une adresse sans préfixe renvoie vers /en.
// Sans cookie (robots, première visite), « / » reste en français.
// Seulement à l'arrivée sur le site (page entière) : les requêtes de navigation de Next, préchargements
// compris, passent telles quelles. Sinon le lien « fr », préchargé quand le cookie vaut encore « en »,
// serait mis en cache redirigé vers /en et le bouton ne changerait plus de langue.
// Sec-Fetch-Dest vient du navigateur : « empty » pour ces requêtes (l'en-tête `rsc` n'arrive pas jusqu'ici).
export default function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const arrivee = req.headers.get("sec-fetch-dest") !== "empty";
  if (arrivee && req.cookies.get("NEXT_LOCALE")?.value === "en" && pathname !== "/en" && !pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }
  return intl(req);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
