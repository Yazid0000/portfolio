"use client";

import { useLayoutEffect } from "react";
import { vague } from "@/components/vague";

// À l'ouverture de la page, le texte visible apparaît en vague (même effet qu'au changement de langue).
export default function VagueOuverture() {
  useLayoutEffect(vague, []);
  return null;
}
