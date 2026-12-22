import { use, ViewTransition } from "react";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { projets, cheminEtude } from "@/data/projets";
import { cheminLangue } from "@/i18n/site";
import { Apparition, Element } from "@/components/Apparition";
import LangueToggle from "@/components/LangueToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { Fleche, Sortie } from "@/components/Icones";
import { Lecteur } from "@/components/Video";
import { profils } from "@/components/Contact";
import { plein, contour } from "@/components/boutons";
import VagueOuverture from "@/components/VagueOuverture";

type Params = { locale: string; projet: string };
type Point = { titre: string; texte: string };

// Seuls les projets marqués `etude` ont une page : tout autre lien donne une 404.
export const dynamicParams = false;

const etudes = projets.filter((p) => p.etude);

export function generateStaticParams() {
  return etudes.map((p) => ({ projet: p.cle }));
}

const trouver = (cle: string) => etudes.find((p) => p.cle === cle);

export async function generateMetadata(
  { params }: { params: Promise<Params> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale, projet: cle } = await params;
  const projet = trouver(cle);
  if (!projet) return {};
  const t = await getTranslations({ locale, namespace: "Etudes" });
  const p = await getTranslations({ locale, namespace: "Projets" });
  const title = t("metaTitre", { projet: projet.titre });
  const description = p(`descriptions.${projet.cle}`);
  // Définir openGraph ici remplace celui du layout : on reprend son image pour garder un aperçu de lien complet.
  const { openGraph, twitter } = await parent;

  return {
    title,
    description,
    alternates: {
      canonical: cheminEtude(locale, cle),
      languages: { fr: cheminEtude("fr", cle), en: cheminEtude("en", cle) },
    },
    openGraph: {
      type: "article",
      url: cheminEtude(locale, cle),
      siteName: "Yazid",
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: openGraph?.images,
    },
    twitter: { card: "summary_large_image", title, description, images: twitter?.images },
  };
}

// Une section de l'étude : le titre à gauche, la liste à droite (l'une sous l'autre sur mobile).
function Bloc({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <Element className="grid md:grid-cols-[1fr_2fr] gap-4 md:gap-10 py-12 border-t border-current/20">
      <h2 className="text-2xl md:text-3xl font-bold">{titre}</h2>
      <div className="min-w-0">{children}</div>
    </Element>
  );
}

function Points({ points }: { points: Point[] }) {
  return (
    <ul className="grid gap-8">
      {points.map((pt) => (
        <li key={pt.titre}>
          <h3 className="text-xl font-semibold mb-1">{pt.titre}</h3>
          <p className="text-lg opacity-80 max-w-[60ch]">{pt.texte}</p>
        </li>
      ))}
    </ul>
  );
}

export default function PageEtude({ params }: { params: Promise<Params> }) {
  const { locale, projet: cle } = use(params);
  setRequestLocale(locale);
  const projet = trouver(cle);
  if (!projet) notFound();

  const t = useTranslations("Etudes");
  const p = useTranslations("Projets");
  const cas = `cas.${projet.cle}`;
  const construit = t.raw(`${cas}.construit`) as Point[];
  const choix = t.raw(`${cas}.choix`) as Point[];
  const limites = t.raw(`${cas}.limites`) as string[];
  const suivant = etudes[(etudes.indexOf(projet) + 1) % etudes.length];
  const accueil = cheminLangue(locale);
  const lienTexte = "inline-flex items-center gap-1.5 underline decoration-current/30 underline-offset-4 hover:decoration-current transition-colors";
  const lienPied = "py-3 opacity-70 hover:opacity-100 transition-opacity";

  return (
    <>
      <main id="contenu" tabIndex={-1} className="bg-white text-black dark:bg-black dark:text-white transition-colors outline-none">
        <VagueOuverture auChargement />
        <header className="px-6 pt-6 flex items-center gap-6">
          <Link href={`${accueil}#projets`} className="inline-flex items-center gap-2 py-2 text-sm opacity-70 hover:opacity-100 transition-opacity">
            <Fleche sens="gauche" className="w-4 h-4" />
            {t("retour")}
          </Link>
          <div className="ml-auto flex gap-2">
            <LangueToggle chemin={`/realisations/${projet.cle}`} />
            <ThemeToggle />
          </div>
        </header>

        <section className="px-6 pt-16 pb-12 max-w-6xl mx-auto">
          <p className="text-sm opacity-60 mb-4">
            {p(`types.${projet.type}`)}
            {projet.demo && <span className="ml-2 rounded-full border border-current/30 px-2 py-0.5 text-xs">{p("demo")}</span>}
          </p>
          <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-none tracking-tight [overflow-wrap:break-word] min-w-0">
            {projet.titre}
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl opacity-80 mt-6">{p(`descriptions.${projet.cle}`)}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6">
            {projet.lien && (
              <a href={projet.lien} target="_blank" rel="noopener noreferrer" className={lienTexte}>
                {p("site")} <Sortie />
              </a>
            )}
            {projet.code && (
              <a href={projet.code} target="_blank" rel="noopener noreferrer" className={lienTexte}>
                {p("code")} <Sortie />
              </a>
            )}
            <span className="font-mono text-xs opacity-60">{projet.stack}</span>
          </div>

          <ViewTransition name={`capture-${projet.cle}`} share={{ langue: "none", default: "morph" }} default="none">
            <div className={`relative ${projet.video ? "aspect-video" : "aspect-2/1"} mt-12 overflow-hidden rounded-xl border border-current/15 bg-current/5`}>
              {projet.video ? (
                <Lecteur video={projet.video} titre={projet.titre} />
              ) : (
                <Image src={projet.image} alt="" fill preload sizes="(min-width: 1152px) 1104px, 92vw" className="object-cover object-top-left" />
              )}
            </div>
          </ViewTransition>
        </section>

        <Apparition decalage={0.1}>
          <div className="px-6 pb-12 max-w-6xl mx-auto">
            <Bloc titre={t("depart")}>
              <p className="text-lg md:text-xl opacity-80 max-w-[60ch]">{t(`${cas}.depart`)}</p>
            </Bloc>
            <Bloc titre={t("construit")}>
              <Points points={construit} />
            </Bloc>
            <Bloc titre={t("choix")}>
              <Points points={choix} />
            </Bloc>
            <Bloc titre={t("limites")}>
              <ul className="grid gap-3 list-disc pl-5 marker:opacity-40">
                {limites.map((l) => (
                  <li key={l} className="text-lg opacity-80 max-w-[60ch]">
                    {l}
                  </li>
                ))}
              </ul>
            </Bloc>
          </div>
        </Apparition>

        <section className="px-6 py-24 border-t border-current/20">
          <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{t("appelTitre")}</h2>
              <p className="text-xl opacity-70 mb-8">{t("appelTexte")}</p>
              <Link href={`${accueil}#contact`} className={`${plein} px-6 py-3`}>
                {t("appelBouton")}
              </Link>
            </div>
            <Link
              href={cheminEtude(locale, suivant.cle)}
              className={`${contour} justify-self-start md:justify-self-end px-6 py-4 gap-3`}
            >
              <span className="opacity-60 text-sm">{t("suivant")}</span>
              <span className="font-semibold">{suivant.titre}</span>
              <Fleche sens="droite" className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-current/20">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm">
          <p className="opacity-70">© {new Date().getFullYear()} Yazid Bennouna</p>
          <nav aria-label={t("plan")} className="flex flex-wrap gap-x-6 gap-y-1">
            <Link href={`${accueil}#projets`} className={lienPied}>
              {t("retour")}
            </Link>
            {profils.map(([nom, url]) => (
              <a key={nom} href={url} target="_blank" rel="noopener noreferrer" className={lienPied}>
                {nom}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
