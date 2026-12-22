# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Le site s'adresse aux entreprises qui recrutent : recruteurs, responsables techniques et équipes, au Maroc et à l'international, surtout francophones et anglophones. Yazid envoie le portfolio avec ses candidatures (stage, alternance ou poste de développeur full-stack).

Leur tâche sur le site : juger en quelques minutes si Yazid sait construire une application web complète (en regardant ses réalisations, leurs études de cas et ce qu'il apporte), puis le contacter.

**Pages de candidature.** Quand Yazid postule à un poste (développeur full-stack), son CV contient un lien vers une page écrite pour cette entreprise : `/pour/<slug>` (liste dans `src/data/candidatures.ts`). Cette page s'adresse à l'équipe par son nom, montre sa photo, ce qu'il apporte, ses projets (les plus techniques d'abord) et un contact direct, email en premier. Elle n'est ni indexée ni dans le plan du site, et ne montre que des projets et des compétences : ni formation, ni expérience, ni chiffres. Le reste du site parle au même public, sans s'adresser à une entreprise en particulier.

## Product Purpose

Portfolio de Yazid Bennouna, développeur full-stack basé au Maroc. Il présente ce qu'il apporte (interface, serveur et données, mise en production), ses réalisations et sa façon de travailler, et sert à obtenir des entretiens.

Le succès se mesure en prises de contact : formulaire, email ou WhatsApp.

Le site est lui-même une démonstration : sa qualité (rapidité, finition, interactions) fait partie de la preuve de savoir-faire.

## Positioning

Ce que Yazid met en avant auprès des entreprises (repris des pages de candidature et du site, décidé avec lui en décembre 2026) :

- **Full-stack, de bout en bout** : il construit des applications web complètes, de l'interface à la base de données, aux comptes utilisateurs et à la mise en ligne. Chaque réalisation a une étude de cas qui le montre (point de départ, ce qui est construit, choix techniques, limites).
- **Le soin du détail** : le portfolio lui-même (particules, transitions, terminal caché, thèmes, deux langues) sert de preuve de finition.
- **Bilingue et joignable** : basé au Maroc, travaille en français et en anglais (pas en arabe ni en darija), répond sous 24 h, par email d'abord, ou sur WhatsApp.

## Operating Context

- Les visiteurs arrivent par un lien joint à une candidature (CV, email, LinkedIn), et consultent souvent sur téléphone.
- Le parcours de l'accueil : accroche, ce que j'apporte, réalisations (avec études de cas, liens vers les sites en ligne et le code), façon de travailler, à propos, contact.
- Contact : email en premier, puis WhatsApp, et un formulaire (envoi d'email via Resend). GitHub et LinkedIn sont des références, affichés sous les boutons du Hero et dans les pieds de page.
- Façon de travailler présentée : comprendre le besoin, découper le travail, construire (Git, commits clairs), tester (téléphone, ordinateur, clavier), mettre en ligne.
- La langue choisie avec le bouton fr/en est retenue un an : « / » renvoie alors vers /en.
- Un terminal caché (touche ² ou `) sert de clin d'œil pour les visiteurs techniques.

## Capabilities and Constraints

- **Stack existante** : Next.js (App Router), React, Tailwind CSS, Motion, next-intl. Déployé sur Vercel à https://yazid-bennouna.vercel.app.
- **Langues** : français (langue par défaut, `/`) et anglais (`/en`). Tout nouveau texte doit exister dans les deux langues.
- **Thèmes** : clair et sombre, au choix du visiteur.
- **Titre** : « Développeur full-stack », le même sur l'accueil et les pages de candidature. Plus jamais « freelance ».
- **Compétences affichées** (une seule liste, la section « Ce que j'apporte ») : React, Next.js, TypeScript, Tailwind CSS, PHP, MySQL, Node.js, PostgreSQL, Git, Vercel, Docker, Linux.
- **Réalisations** : seuls les projets terminés, avec capture et lien, sont affichés. Yazid demande lui-même l'ajout de chaque nouveau projet terminé.
- **Disponibilité affichée** (accueil, `Hero.recherche`) : cherche un stage, disponible dès maintenant. À retirer dès qu'un stage est trouvé.
- **À décider** (pas encore donné par Yazid) : un CV en PDF à télécharger.

## Evidence on Hand

- **Réalisations** (captures dans `public/projets/`, données dans `src/data/projets.ts`), toutes avec leur code public sur GitHub :
  - Riad Dar Selma : site vitrine, **projet de démonstration**, étude de cas, https://riad-dar-selma.vercel.app
  - Soldé : page de présentation, **projet de démonstration**, étude de cas, https://sold-five.vercel.app
  - Nour Argan : back-office d'une boutique de cosmétiques (Postgres, rôles), **projet de démonstration**, étude de cas, https://nour-argan-back-office.vercel.app
  - Kopilot : gestion de copropriété en PHP/MySQL, **projet de démonstration**, étude de cas, code seulement (pas de version en ligne)
  - Ce portfolio : site créatif, https://yazid-bennouna.vercel.app
- **Code public** sur GitHub (github.com/Yazid0000).
- **Absences à respecter** :
  - aucun témoignage, client ou employeur : le site ne doit ni en afficher ni en inventer ;
  - aucun prix ni forfait ;
  - aucun chiffre (années d'expérience, nombre de projets livrés, satisfaction), ni formation ou expérience détaillée : ne pas en inventer.

## Product Principles

1. **Le site est la preuve.** Chaque détail (vitesse, finition, interactions) montre la qualité de ce que Yazid apportera à une équipe.
2. **Montrer du réel, jamais du faux.** Seulement de vrais projets, présentés honnêtement comme démonstrations, avec leur code et leurs limites.
3. **Compris en quelques minutes.** Un recruteur, technique ou non, doit voir vite ce que Yazid sait faire et comment le contacter.
4. **Contacter doit être facile partout.** Le chemin vers l'email, le formulaire ou WhatsApp reste court et visible.
5. **Rapide à charger, même sur un téléphone moyen.**

## Accessibility & Inclusion

- Respect du réglage « mouvement réduit » : chaque animation a une version fixe.
- Le vrai texte reste dans le HTML (titres, noms de projets) pour les lecteurs d'écran et le référencement.
- Navigation au clavier possible sur tous les éléments interactifs (bouton de langue, liens des réalisations, formulaire, terminal).
