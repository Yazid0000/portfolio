"use client";

import { useLayoutEffect } from "react";
import { vague } from "@/components/vague";

// Page d'arrivée sur le site, et vrai dès qu'on en est parti (changement de langue, navigation).
const depart = typeof window === "undefined" ? "" : location.pathname;
let navigue = false;

// Placé dans le contenu d'une page : à chaque arrivée de ce contenu, le texte visible apparaît en vague.
// Le contenu est recréé à chaque changement de langue : la vague part quand le nouveau texte est là, pas avant.
// Pas de vague au chargement du site (le Hero a ses particules), sauf avec `auChargement` (pages réalisation).
export default function VagueOuverture({ auChargement = false }: { auChargement?: boolean }) {
  useLayoutEffect(() => {
    // Compare l'adresse, pas un minuteur : en dev, React relance l'effet un peu plus tard (mode strict).
    if (!navigue && location.pathname === depart) {
      if (!auChargement) return;
    } else navigue = true;
    vague();
  }, [auChargement]);
  return null;
}
