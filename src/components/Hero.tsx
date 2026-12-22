import { useTranslations } from "next-intl";
import ThemeToggle from "@/components/ThemeToggle";
import LangueToggle from "@/components/LangueToggle";
import Particules from "@/components/Particules";
import { plein, contour } from "@/components/boutons";
import { profils } from "@/components/Contact";
import { Sortie } from "@/components/Icones";

// Sections de la navigation : [ancre, clé de traduction]
export const liens = [
  ["services", "services"],
  ["projets", "realisations"],
  ["methode", "methode"],
  ["contact", "contact"],
] as const;

export default function Hero() {
  const t = useTranslations("Hero");
  const n = useTranslations("Navigation");

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex flex-col items-center justify-center gap-6 px-6 pt-20 pb-6 md:pb-20 text-center overflow-hidden touch-pan-y"
    >
      <div className="absolute inset-0">
        <Particules />
      </div>

      <header className="absolute top-6 inset-x-6 z-20 flex items-center gap-6">
        {/* Sur mobile, la navigation est dans le pied de page : ici, la place va aux réglages. */}
        <nav aria-label={n("menu")} className="hidden md:flex gap-6 text-sm">
          {liens.map(([id, cle]) => (
            <a key={id} href={`#${id}`} className="py-2 opacity-70 hover:opacity-100 transition-opacity">
              {n(cle)}
            </a>
          ))}
        </nav>
        {/* Sur mobile, un seul raccourci : le contact, la question d'un recruteur arrivé par un CV */}
        <a href="#contact" className="md:hidden inline-flex items-center min-h-11 text-sm font-semibold underline decoration-current/30 underline-offset-4">
          {n("contact")}
        </a>
        <div className="ml-auto flex gap-2">
          <LangueToggle />
          <ThemeToggle />
        </div>
      </header>

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Le vrai titre reste dans le HTML (SEO, lecteurs d'écran). Il est transparent :
            ce sont les particules qui le dessinent. En mouvement réduit, il s'affiche normalement. */}
        <h1 className="font-display font-extrabold text-[17vw] md:text-[16vw] leading-none tracking-tight motion-safe:text-transparent">
          {/* Seul « YAZID » est dessiné (Particules lit data-nom) ; le nom complet et le rôle restent pour les lecteurs d'écran */}
          <span data-nom>YAZID</span>
          <span className="sr-only"> Bennouna, {t("role")}</span>
        </h1>
        <p className="text-2xl font-semibold">{t("role")}</p>
        <p className="text-xl max-w-xl opacity-80">{t("accroche")}</p>
        {/* À retirer dès qu'un stage est trouvé */}
        <p className="text-xl font-semibold">{t("recherche")}</p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projets"
            className={`${plein} px-6 py-3`}
          >
            {t("voirProjets")}
          </a>
          <a href="#contact" className={`${contour} px-6 py-3`}>
            {t("contact")}
          </a>
        </div>

        {/* Le code et le parcours, à portée de clic pour un recruteur */}
        <div className="flex gap-6 text-sm">
          {profils.map(([nom, url]) => (
            <a
              key={nom}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-11 opacity-70 hover:opacity-100 transition-opacity"
            >
              {nom} <Sortie />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
