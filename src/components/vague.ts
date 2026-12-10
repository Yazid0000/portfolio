// Fait réapparaître le texte visible de <main> un élément après l'autre, dans l'ordre de lecture.
// Utilisé au changement de langue et à l'ouverture d'une étude de cas.
const textes = "h1,h2,h3,h4,p,li,a,button,figcaption,dt,dd,label";
// Vitesse régulière au milieu : le bord avance à un rythme de lecture, sans tout dévoiler d'un coup.
const balayage = "cubic-bezier(0.45,0,0.55,1)";

export function vague() {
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
  // Un texte après l'autre ; la vague entière tient en 1,5 s.
  const pas = Math.min(120, 1500 / visibles.length);
  visibles.forEach(({ el }, i) => {
    // Deux déclencheurs dans le même rendu (langue + ouverture) : une seule vague.
    for (const a of el.getAnimations()) if (a.id === "vague") a.cancel();
    // Masque trois fois plus large que le texte, opaque à gauche : en glissant, il dévoile
    // le texte de gauche à droite, avec un bord flou. Retiré à la fin de l'animation.
    // Bord entre 40 % et 60 % : il traverse le texte de 10 % à 90 % de l'animation (avec
    // 45-55 % et un départ rapide, la traversée durait 0,14 s, invisible).
    const masque = { maskImage: "linear-gradient(90deg, #000 40%, transparent 60%)", maskSize: "300% 100%" };
    el.animate(
      [
        { ...masque, maskPosition: "100% 0", filter: "blur(4px)" },
        { ...masque, maskPosition: "0% 0", filter: "blur(0)" },
      ],
      { id: "vague", duration: 1100, delay: i * pas, easing: balayage, fill: "backwards" },
    );
  });
}
