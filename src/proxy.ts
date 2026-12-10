import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Langue retenue (cookie posé par le seul bouton fr/en, voir routing.ts) : « / » renvoie vers /en.
// Sans cookie (robots, première visite), « / » reste en français. Les autres adresses ne sont jamais
// redirigées : un lien partagé vers une page française s'ouvre en français.
// Seulement pour une page entière demandée par le navigateur (Sec-Fetch-Dest: document) : les requêtes
// de navigation de Next, préchargements compris, passent telles quelles. Sinon le lien « fr », préchargé
// quand le cookie vaut encore « en », serait mis en cache redirigé vers /en et le bouton ne marcherait plus.
// (L'en-tête `rsc` de Next n'arrive pas jusqu'ici ; un navigateur sans Sec-Fetch-Dest n'est jamais redirigé.)
export default function proxy(req: NextRequest) {
  const page = req.headers.get("sec-fetch-dest") === "document";
  if (page && req.nextUrl.pathname === "/" && req.cookies.get("NEXT_LOCALE")?.value === "en") {
    return NextResponse.redirect(new URL("/en", req.url));
  }
  return intl(req);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
