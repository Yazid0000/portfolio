"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import { cheminLangue } from "@/i18n/site";
import { vague } from "@/components/vague";

const langues = ["fr", "en"] as const;

const anim = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

// Navigation côté client (pas de rechargement) : /fr et /en partagent le même layout racine.
// La pastille glisse tout de suite au clic, pendant que la nouvelle langue se charge.
// `chemin` (facultatif) : la page à garder en changeant de langue, sans le préfixe de langue (ex. "/pour/acme").
export default function LangueToggle({ chemin }: { chemin?: string }) {
  const locale = useLocale();
  const [choisie, setChoisie] = useState(locale);
  // Retour arrière du navigateur : la pastille suit la langue réelle.
  const [precedente, setPrecedente] = useState(locale);
  if (locale !== precedente) {
    setPrecedente(locale);
    setChoisie(locale);
  }

  // Au changement de langue, le nouveau texte apparaît de haut en bas, de gauche à droite.
  // Avant le premier affichage (layout effect) : pas d'éclair du texte avant l'animation.
  const premier = useRef(true);
  useLayoutEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    vague();
  }, [locale]);

  return (
    <div data-langue className="relative grid grid-cols-2 rounded-full border border-current text-sm overflow-hidden">
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-1/2 bg-black dark:bg-white transition-transform ${anim} ${
          choisie === "en" ? "translate-x-full" : "translate-x-0"
        }`}
      />
      {langues.map((code) => (
        <Link
          key={code}
          href={chemin ? `${code === "fr" ? "" : `/${code}`}${chemin}` : cheminLangue(code)}
          hrefLang={code}
          scroll={false}
          // Pas de transition de page au changement de langue : seule la vague de texte joue.
          transitionTypes={["langue"]}
          onClick={() => {
            setChoisie(code);
            // Retenue un an : en revenant sur « / », le proxy renvoie vers cette langue.
            document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`;
          }}
          aria-current={code === locale ? "true" : undefined}
          className={`relative flex items-center justify-center px-3 py-2 pointer-coarse:min-h-11 transition-[color,opacity] ${anim} ${
            code === choisie ? "text-white dark:text-black" : "opacity-60"
          }`}
        >
          {code}
        </Link>
      ))}
    </div>
  );
}
