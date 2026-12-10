import { useTranslations } from "next-intl";
import FormulaireContact from "@/components/FormulaireContact";
import { plein, contour } from "@/components/boutons";

export const WHATSAPP = "https://wa.me/212663093386";
export const EMAIL = "mailto:yazidbennouna5@gmail.com";
// Profils publics : des références sur le travail (Hero, pieds de page).
export const profils = [
  ["GitHub", "https://github.com/Yazid0000"],
  ["LinkedIn", "https://www.linkedin.com/in/yazid-bennouna-09918a441/"],
] as const;

// Email d'abord : c'est le canal habituel d'un recruteur. WhatsApp reste à côté, pour aller vite.
// GitHub et LinkedIn (profils, ci-dessus) sont des références, pas des moyens de contact : ils vont dans le Hero
// et les pieds de page, pas dans cette section.
export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <section
      id="contact"
      className="px-6 py-24 flex flex-col items-center justify-center text-center"
    >
      <h2 className="text-4xl md:text-6xl font-bold mb-6">{t("titre")}</h2>
      <p className="text-xl opacity-70 mb-10">{t("sousTitre")}</p>

      <div className="flex flex-wrap justify-center gap-4">
        <a
          href={EMAIL}
          className={`${plein} px-6 py-3`}
        >
          {t("email")}
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className={`${contour} px-6 py-3`}
        >
          {t("whatsapp")}
        </a>
      </div>

      <p className="text-sm opacity-60 mt-14 mb-8">{t("ou")}</p>

      <FormulaireContact />
    </section>
  );
}
