import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
  // "/" est toujours en français, "/en" toujours en anglais.
  localeDetection: false,
  // Pas de cookie posé par next-intl à chaque visite : le seul cookie de langue est celui du bouton fr/en
  // (un an). Sinon, arriver par un lien /en suffirait à envoyer la visite suivante de « / » vers /en.
  localeCookie: false,
});
