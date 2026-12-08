"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import { cheminLangue } from "@/i18n/site";

const langues = ["fr", "en"] as const;

const ease = "cubic-bezier(0.22,1,0.36,1)";
const anim = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

// Éléments de texte qui réapparaissent en vague quand la langue change.
const textes = "h1,h2,h3,h4,p,li,a,button,figcaption,dt,dd,label";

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
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("contenu");
    if (!main) return;
    const hauteur = innerHeight;
    // ponytail: limité à l'écran visible ; le texte hors écran change sans animation.
    const visibles = [...main.querySelectorAll<HTMLElement>(textes)]
      // Pas le titre du Hero : invisible, et les particules mesurent sa place pour dessiner le nom.
      .filter((el) => !el.parentElement?.closest(textes) && !el.closest("[data-langue]") && !el.matches("#hero h1"))
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.bottom > 0 && r.top < hauteur)
      .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
    // Un texte après l'autre, dans l'ordre de lecture ; la vague entière tient en 1,5 s.
    const pas = Math.min(120, 1500 / visibles.length);
    visibles.forEach(({ el }, i) =>
      el.animate(
        [
          { opacity: 0, filter: "blur(8px)", transform: "translateY(0.4em)" },
          { opacity: 1, filter: "blur(0)", transform: "none" },
        ],
        { duration: 700, delay: i * pas, easing: ease, fill: "backwards" },
      ),
    );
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
          onClick={() => setChoisie(code)}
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
