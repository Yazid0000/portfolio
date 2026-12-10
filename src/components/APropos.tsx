import Image from "next/image";
import { useTranslations } from "next-intl";

export default function APropos() {
  const t = useTranslations("APropos");
  const paragraphes = t.raw("paragraphes") as string[];

  // Pas de liste de compétences ici : « Ce que j'apporte » (section Services) est la seule source.

  return (
    <section id="apropos" className="px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold mb-12">{t("titre")}</h2>

      <div className="grid sm:grid-cols-[10rem_1fr] gap-8 items-center">
        <Image
          src="/yazid.jpg"
          alt={t("photo")}
          width={320}
          height={320}
          sizes="160px"
          className="w-40 aspect-square object-cover rounded-xl border border-current/15"
        />
        <div className="space-y-4 text-lg opacity-80">
          {paragraphes.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
