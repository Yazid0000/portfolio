// Liste des projets de la section Réalisations (le premier est mis en avant, en grand).
// Les projets les plus complets (interface, serveur et base de données) passent en premier : un recruteur
// qui ne regarde que la première carte doit voir du full-stack.
// Seulement les projets terminés, chacun avec sa capture (format 2:1, dans public/projets/).
// Pour ajouter un projet : une ligne ici, et sa description dans messages/fr.json et en.json (Projets.descriptions).
// La grille gagne une carte toute seule.
export type Couche = "interface" | "serveur" | "donnees";

export type Projet = {
  cle: "riad" | "solde" | "nourargan" | "kopilot" | "portfolio"; // clé de la description dans messages (Projets.descriptions)
  titre: string;
  type: "ecommerce" | "app" | "vitrine" | "landing" | "creatif";
  couches: Couche[]; // parties construites, affichées sous la description (pas de promesse au-delà du code)
  stack: string;
  lien?: string; // site en ligne ; absent pour un projet sans site (le bouton « Voir le code » passe alors en premier)
  image: string;
  video?: string; // présentation d'une minute : <nom>.mp4 et son aperçu <nom>.jpg, dans public/videos/
  code?: string; // lien vers le code source, seulement si le repo est public
  demo?: true; // projet de démonstration (pas de client réel) : affiché honnêtement comme tel
  etude?: true; // a une étude de cas (/realisations/<cle>), texte dans messages (Etudes.cas.<cle>)
};

// Chemin d'une étude de cas pour une langue ("/realisations/riad" en français, "/en/realisations/riad" en anglais).
export const cheminEtude = (locale: string, cle: string) => `${locale === "fr" ? "" : `/${locale}`}/realisations/${cle}`;

export const projets: Projet[] = [
  {
    cle: "nourargan",
    etude: true,
    titre: "Nour Argan",
    demo: true,
    type: "app",
    couches: ["interface", "serveur", "donnees"],
    stack: "Next.js · Postgres · Better Auth",
    lien: "https://nour-argan-back-office.vercel.app/",
    code: "https://github.com/Yazid0000/nour-argan-back-office",
    image: "/projets/nour-argan.jpg",
    video: "nour-argan",
  },  {
    cle: "kopilot",
    etude: true,
    titre: "Kopilot",
    demo: true,
    type: "app",
    couches: ["interface", "serveur", "donnees"],
    stack: "PHP · MySQL · PDO",
    code: "https://github.com/Yazid0000/syndic_app",
    image: "/projets/kopilot.jpg",
    video: "kopilot",
  },  {
    cle: "riad",
    etude: true,
    titre: "Riad Dar Selma",
    demo: true,
    type: "vitrine",
    couches: ["interface"],
    stack: "Next.js · Tailwind",
    lien: "https://riad-dar-selma.vercel.app/",
    code: "https://github.com/Yazid0000/riad-dar-selma",
    image: "/projets/riad-dar-selma.jpg",
    video: "riad-dar-selma",
  },  {
    cle: "solde",
    etude: true,
    titre: "Soldé",
    demo: true,
    type: "landing",
    couches: ["interface"],
    stack: "Next.js · Motion",
    lien: "https://sold-five.vercel.app/",
    code: "https://github.com/Yazid0000/Sold-",
    image: "/projets/solde.jpg",
    video: "solde",
  },  {
    cle: "portfolio",
    titre: "cePortfolio",
    type: "creatif",
    couches: ["interface", "serveur"],
    stack: "Next.js · Canvas",
    lien: "https://yazid-bennouna.vercel.app/",
    code: "https://github.com/Yazid0000/portfolio",
    image: "/projets/portfolio-clair.jpg",
    video: "portfolio",
  },];
