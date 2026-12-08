import type { MetadataRoute } from "next";
import { siteUrl, cheminLangue } from "@/i18n/site";
import { projets, cheminEtude } from "@/data/projets";

// Généré automatiquement à l'adresse /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string) => new URL(cheminLangue(locale), siteUrl).toString();
  const urlEtude = (locale: string, cle: string) => new URL(cheminEtude(locale, cle), siteUrl).toString();

  const accueil: MetadataRoute.Sitemap = ["fr", "en"].map((locale) => ({
    url: url(locale),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "fr" ? 1 : 0.9,
    alternates: { languages: { fr: url("fr"), en: url("en") } },
  }));

  // Les études de cas, dans les deux langues
  const etudes: MetadataRoute.Sitemap = projets
    .filter((p) => p.etude)
    .flatMap((p) =>
      ["fr", "en"].map((locale) => ({
        url: urlEtude(locale, p.cle),
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages: { fr: urlEtude("fr", p.cle), en: urlEtude("en", p.cle) } },
      })),
    );

  return [...accueil, ...etudes];
}
