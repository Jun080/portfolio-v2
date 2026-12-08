# Portfolio - Morgane Dassonville

Portfolio de Morgane Dassonville, développeuse front-end en alternance et en mastère Lead Developer Front End à l'ECV.

Le site présente mes projets avec une étude de cas pour chacun, mes expériences, ma formation et mes compétences. Il est conçu pour respecter le **RGAA** (Référentiel général d'amélioration de l'accessibilité).

## Stack

- **React 19** et **TypeScript**, avec **Vite**
- **React Router** pour les pages projet
- **Tailwind CSS** pour le style
- **GSAP** (ScrollTrigger, ScrollSmoother) pour les animations au scroll
- **lucide-react** pour les icônes

## Lancer le projet

Il faut Node.js 20 ou plus récent.

```bash
npm install
npm run dev       # serveur de développement
npm run build     # vérification TypeScript puis build dans dist/
npm run preview   # prévisualiser le build
npm run lint      # ESLint
```

## Structure

```
src/
├── components/
│   ├── layout/     # header (menu burger en mobile) et footer
│   ├── sections/   # sections de la page d'accueil
│   └── ui/         # boutons, tags, cartes
├── data/
│   └── projects.tsx  # contenu des projets et des études de cas
├── hooks/          # animations GSAP et titre de page
├── pages/          # accueil, page projet, page introuvable
└── styles/         # styles globaux et typographie
public/
└── img/projets/    # captures des projets (WebP)
```

Pour ajouter ou modifier un projet, tout se passe dans `src/data/projects.tsx`. Le numéro et la page `/projets/<slug>` sont générés automatiquement à partir de l'ordre de la liste.

## Accessibilité

- Navigation complète au clavier, lien d'évitement et focus toujours visible
- Contrastes d'au moins 4,5:1
- Titres, listes et zones de page structurés pour les lecteurs d'écran
- Liens qui ouvrent un nouvel onglet signalés
- Animations désactivées quand le système demande de réduire les mouvements (`prefers-reduced-motion`)

Le site est vérifié avec axe, WAVE et HeadingsMap.

## Mise en ligne

Le site est déployé sur Vercel, automatiquement à chaque push sur `main`. Chaque PR a aussi son propre lien d'aperçu.

- **Open Graph** : l'adresse du site est définie par la variable `VITE_SITE_URL` dans les réglages du projet Vercel (sans slash final). En local, copier `.env.example` en `.env` si besoin. L'image de partage est `public/og-image.png`.
- **Routes** : `vercel.json` renvoie toutes les URL vers `index.html`, pour que les pages `/projets/...` s'affichent aussi quand on les ouvre directement.
