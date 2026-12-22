"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { contour } from "@/components/boutons";
import { Lecture } from "@/components/Icones";

// Lecteur du navigateur (clavier, plein écran et volume déjà gérés). Rien n'est téléchargé avant la lecture,
// sauf l'image d'aperçu. Les sous-titres sont incrustés dans la vidéo.
export function Lecteur({ video, titre, auto = false }: { video: string; titre: string; auto?: boolean }) {
  const t = useTranslations("Projets");
  return (
    <video
      src={`/videos/${video}.mp4`}
      poster={`/videos/${video}.jpg`}
      width={1920}
      height={1080}
      controls
      playsInline
      autoPlay={auto}
      preload="none"
      aria-label={t("videoTitre", { projet: titre })}
      className="block w-full h-auto aspect-video bg-black"
    />
  );
}

// « Voir la vidéo » : ouvre la vidéo en grand, par-dessus la page. Échap, le bouton ou un clic à côté la ferment.
export function BoutonVideo({ video, titre }: { video: string; titre: string }) {
  const t = useTranslations("Projets");
  const ref = useRef<HTMLDialogElement>(null);
  const [ouvert, setOuvert] = useState(false);
  // Le son s'arrête tout de suite, sans attendre que React retire la vidéo.
  const couper = () => ref.current?.querySelector("video")?.pause();
  const fermer = () => {
    couper();
    ref.current?.close();
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setOuvert(true);
          ref.current?.showModal();
        }}
        className="min-h-11 inline-flex items-center gap-1.5 underline decoration-current/30 underline-offset-4 hover:decoration-current transition-colors"
      >
        {t("video")} <Lecture />
      </button>

      <dialog
        ref={ref}
        aria-label={t("videoTitre", { projet: titre })}
        onCancel={couper}
        onClose={() => setOuvert(false)}
        onClick={(e) => e.target === e.currentTarget && fermer()}
        // Largeur limitée aussi par la hauteur de l'écran : la vidéo et le bouton restent visibles en paysage.
        className="m-auto w-[min(92vw,72rem,calc((100dvh-8rem)*16/9))] max-w-none bg-transparent text-white backdrop:bg-black/95"
      >
        <div className="flex items-center justify-between gap-4 pb-3">
          <p className="font-semibold">{titre}</p>
          <button type="button" onClick={fermer} className={`${contour} min-h-11 px-5 hover:bg-white hover:text-black`}>
            {t("fermer")}
          </button>
        </div>
        {/* Monté seulement à l'ouverture : fermer la fenêtre arrête la vidéo et le son. */}
        <div className="overflow-hidden rounded-xl border border-white/15">{ouvert && <Lecteur video={video} titre={titre} auto />}</div>
      </dialog>
    </>
  );
}
