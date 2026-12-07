import type { ReactNode } from "react";

interface ProjectData {
    slug: string;
    title: string;
    image: string;
    imageAlt?: string;
    description: ReactNode;
    frameworks: string[];
    tools?: string[];
    liveUrl?: string;
    repoUrl?: string;
    inProgress?: boolean;
    facts?: { label: string; value: string }[];
    sections: { title: string; content: ReactNode | null }[];
}

export type Project = ProjectData & { number: string };

const caseStudy = (content: Partial<Record<"projet" | "role" | "choix" | "accessibilite" | "bilan", ReactNode>> = {}) => [
    { title: "Le projet", content: content.projet ?? null },
    { title: "Mon rôle", content: content.role ?? null },
    { title: "Choix techniques", content: content.choix ?? null },
    ...(content.accessibilite === false ? [] : [{ title: "Accessibilité", content: content.accessibilite ?? null }]),
    { title: "Ce que j’en retiens", content: content.bilan ?? null },
];

type DesignKey = "projet" | "role" | "recherche" | "design" | "choix" | "accessibilite";
type Section = { title: string; content: ReactNode | null };
const designStudy = (content: Partial<Record<DesignKey, ReactNode>> = {}): Section[] => [
    { title: "Le projet", content: content.projet ?? null },
    ...(content.role ? [{ title: "Mon rôle", content: content.role }] : []),
    ...(content.recherche ? [{ title: "Recherche", content: content.recherche }] : []),
    { title: "Design", content: content.design ?? null },
    ...(content.choix ? [{ title: "Choix techniques", content: content.choix }] : []),
    { title: "Accessibilité", content: content.accessibilite ?? null },
];

const projectList: ProjectData[] = [
    {
        slug: "makeup-planner",
        title: "Makeup Planner",
        image: "/img/projets/makeup-planner.png",
        imageAlt: "Capture d’écran du tableau de bord de Makeup Planner : contenus à poster aujourd’hui et planning de la semaine",
        description: <><strong>Makeup Planner</strong> est une application installable sur téléphone pour planifier mes contenus maquillage&nbsp;: calendrier de publication, pipeline de production, rappels par notification et statistiques Instagram et TikTok.</>,
        frameworks: ["React", "TypeScript"],
        tools: ["Supabase", "PWA", "GitHub Actions"],
        repoUrl: "https://github.com/Jun080/makeup-planner",
        facts: [
            { label: "Année", value: "2026" },
            { label: "Cadre", value: "Projet personnel" },
            { label: "Mon rôle", value: "Conception complète, développement assisté par IA" },
            { label: "Accès", value: "Application privée (connexion requise)" },
        ],
        sections: caseStudy({
            projet: (
                <>
                    <p>
                        Un outil que j’utilise au quotidien pour organiser mes <strong>contenus maquillage</strong> sur Instagram et TikTok&nbsp;:
                        chaque look réalisé contient plusieurs publications (tuto, photo, vidéo), chacune avec sa date et son étape.
                    </p>
                    <ul className="project-list">
                        <li><strong>Accueil</strong>&nbsp;: ce qui est à faire aujourd’hui, les dates limites proches, la semaine à venir et les retards.</li>
                        <li><strong>Calendrier</strong>&nbsp;: vue semaine ou mois, avec les publications, les tournages et les stories prévues.</li>
                        <li><strong>Pipeline</strong>&nbsp;: chaque publication passe par À faire, Réalisé, Montage, Prêt puis Publié.</li>
                        <li><strong>Produits, idées et recherche</strong>&nbsp;: une base de produits, une banque d’idées et une recherche par couleur, marque ou type.</li>
                        <li><strong>Statistiques</strong>&nbsp;: deux jours après un post, l’appli demande les chiffres et compare réseaux, formats et thèmes.</li>
                    </ul>
                </>
            ),
            choix: (
                <ul className="project-list">
                    <li><strong>React et TypeScript</strong>, avec Vite.</li>
                    <li><strong>PWA</strong>&nbsp;: installable sur l’écran d’accueil du téléphone, avec des notifications push.</li>
                    <li><strong>Supabase</strong>&nbsp;: base de données, authentification, et règles de sécurité (RLS) pour que personne d’autre ne voie les données.</li>
                    <li><strong>Edge Functions</strong>&nbsp;: rappels envoyés chaque matin et chaque soir via une tâche planifiée, et ajout d’idées depuis un raccourci iPhone.</li>
                    <li><strong>GitHub Actions</strong>&nbsp;: déploiement automatique sur GitHub Pages.</li>
                </ul>
            ),
            role: (
                <>
                    <p>
                        J’ai conçu Makeup Planner <strong>pour mon propre usage</strong>&nbsp;: j’ai tout pensé à partir de mes besoins,
                        des fonctionnalités au parcours dans l’application.
                    </p>
                    <p>
                        C’est aussi le premier projet que j’ai développé en <strong lang="en">vibe coding</strong>&nbsp;: je décrivais
                        ce que je voulais à une IA, qui écrivait le code. J’ai volontairement choisi des langages et des outils que je
                        connaissais déjà (React, TypeScript, Supabase), pour comprendre ce qui était produit.
                    </p>
                </>
            ),
            accessibilite: (
                <>
                    <p>
                        Pendant le développement, j’ai seulement demandé à l’IA de faire très attention à l’accessibilité. Tout semblait correct, mais un <strong>audit complet du code</strong> a montré des problèmes bloquants&nbsp;:
                    </p>
                    <ul className="project-list">
                        <li>les cartes (posts, makeups, produits) ne s’ouvraient qu’au doigt, <strong>pas au clavier</strong>&nbsp;;</li>
                        <li>les fenêtres qui s’ouvrent en bas de l’écran laissaient le focus partir dans la page derrière, sans fermeture avec Échap&nbsp;;</li>
                        <li>treize champs n’avaient qu’un texte indicatif, <strong>sans étiquette</strong>&nbsp;;</li>
                        <li>les textes gris et le rose n’atteignaient pas le contraste minimum de 4,5:1.</li>
                    </ul>
                    <p>J’ai ensuite fait corriger l’application point par point&nbsp;:</p>
                    <ul className="project-list">
                        <li><strong>Lisibilité</strong>&nbsp;: contrastes d’au moins 4,5:1 partout, y compris en mode sombre, et contours des champs bien visibles.</li>
                        <li>
                            <strong>Clavier</strong>&nbsp;: focus visible, cartes utilisables au clavier, fenêtres qui gardent le focus, se ferment
                            avec Échap et le rendent au bouton de départ, ajout de photo et sélection de contenus possibles sans la souris.
                        </li>
                        <li>
                            <strong>Lecteurs d’écran</strong>&nbsp;: tous les champs ont un nom, les jours du calendrier sont annoncés en entier,
                            les boutons à deux positions disent s’ils sont activés, et les erreurs sont lues automatiquement.
                        </li>
                        <li>
                            <strong>Confort</strong>&nbsp;: lien d’évitement, zones tactiles d’au moins 44&nbsp;px et respect de la réduction
                            des animations du téléphone.
                        </li>
                    </ul>
                </>
            ),
            bilan: (
                <p>
                    Le <span lang="en">vibe coding</span> m’a permis d’avancer très vite sur un outil dont j’avais besoin. Mais il ne
                    remplace pas les connaissances&nbsp;: c’est parce que je connaissais déjà React, TypeScript et Supabase que je pouvais
                    relire le code, repérer ce qui n’allait pas et guider l’IA. Même chose pour l’accessibilité&nbsp;: demander d’y faire
                    attention ne suffit pas. Sans audit, l’application aurait gardé des écrans impossibles à utiliser au clavier.
                </p>
            ),
        }),
    },
    {
        slug: "archipel-acnh",
        title: "Archipel ACNH",
        image: "/img/projets/archipel-acnh.png",
        description: <><strong>Archipel ACNH</strong> est un espace dédié aux fans d'Animal Crossing qui souhaitent partager leurs expériences insulaires, leurs créations et leurs découvertes sur les villageois, la décoration et la faune du jeu.</>,
        frameworks: ["React", "Node.js", "Express.js", "Tailwind"],
        tools: ["MongoDB", "Docker"],
        liveUrl: "https://acnh-blog-1.onrender.com/",
        repoUrl: "https://github.com/Jun080/acnh-blog",
        facts: [
            { label: "Année", value: "2025" },
            { label: "Type", value: "Application full-stack (front + API)" },
            { label: "Mon rôle", value: "Projet individuel : idée, design et développement" },
        ],
        sections: caseStudy({
            projet: (
                <p>
                    Archipel ACNH est un <strong>blog communautaire</strong> autour d’<span lang="en">Animal Crossing: New Horizons</span>.
                    Les fans y partagent leurs découvertes, leurs astuces et leurs trouvailles&nbsp;: villageois, décoration, faune du jeu.
                </p>
            ),
            choix: (
                <>
                    <p>Le projet est découpé en deux applications&nbsp;: un <strong>front React</strong> et une <strong>API Node.js</strong>.</p>
                    <ul className="project-list">
                        <li><strong>Front</strong>&nbsp;: React 18, React Router pour la navigation, Tailwind CSS pour le style.</li>
                        <li><strong>API</strong>&nbsp;: Node.js et Express.js, données stockées dans MongoDB via Mongoose.</li>
                        <li><strong>Authentification</strong>&nbsp;: jetons JWT.</li>
                        <li><strong>Images</strong>&nbsp;: upload géré avec Multer.</li>
                        <li><strong>Environnement</strong>&nbsp;: base MongoDB lancée en local avec Docker Compose.</li>
                    </ul>
                </>
            ),
            role: (
                <>
                    <p>Projet individuel&nbsp;: j’ai tout réalisé, de l’idée à la mise en ligne.</p>
                    <ul className="project-list">
                        <li><strong>Idée</strong> et concept du blog.</li>
                        <li><strong>Design</strong> de l’interface, inspirée de l’univers du jeu.</li>
                        <li><strong>Développement</strong> du front React et de l’API Node.js, puis mise en ligne sur Render.</li>
                    </ul>
                </>
            ),
            accessibilite: (
                <p>
                    L’accessibilité n’était pas un objectif du projet. En auditant la page d’accueil avec l’outil <strong>axe</strong>,
                    la base est correcte&nbsp;: la langue est déclarée, la page est structurée en zones (en-tête, navigation, contenu
                    principal, pied de page) et le focus clavier reste visible. Deux points sont relevés&nbsp;: le titre «&nbsp;Dernières
                    trouvailles&nbsp;», vert sur bleu clair, n’a qu’un contraste de 2,93:1 pour un minimum de 4,5:1, et la page contient
                    deux zones d’en-tête au lieu d’une.
                </p>
            ),
            bilan: (
                <>
                    <p>
                        Archipel ACNH m’a fait sortir du front-end&nbsp;: concevoir une <strong>API</strong> avec Express, structurer
                        les données dans MongoDB, sécuriser les comptes avec des jetons <strong>JWT</strong> et gérer l’envoi d’images.
                    </p>
                    <p>
                        Séparer le projet en deux applications, un front et une API, m’a appris à penser les échanges entre les deux&nbsp;:
                        ce que le front demande, ce que l’API renvoie, et comment gérer les erreurs. <strong>Docker</strong> m’a aussi
                        permis de lancer la base de données en local en une commande, sans rien installer à la main.
                    </p>
                </>
            ),
        }),
    },
    {
        slug: "planit",
        title: "PlanIt",
        image: "/img/projets/planit.png",
        description: <><strong>PlanIt</strong> est une application de planification de voyage permettant de construire, organiser et personnaliser son itinéraire en Europe, avec des suggestions intelligentes pour inspirer chaque étape.</>,
        frameworks: ["HTML", "CSS", "JavaScript"],
        tools: ["Wikidata", "Puter AI"],
        liveUrl: "https://planit-peach-sigma.vercel.app/",
        repoUrl: "https://github.com/Jun080/PlanIt",
        facts: [
            { label: "Année", value: "2025" },
            { label: "Cadre", value: "Projet d’école, mastère à l’ECV" },
            { label: "Mon rôle", value: "Projet individuel : idée, design et développement" },
        ],
        sections: caseStudy({
            projet: (
                <>
                    <p>
                        PlanIt permet de <strong>créer, visualiser et personnaliser</strong> son itinéraire de voyage en Europe,
                        de façon simple et interactive. Le parcours se fait en trois étapes&nbsp;:
                    </p>
                    <ol className="project-list project-list--numbered">
                        <li><strong>Accueil</strong>&nbsp;: inspiration et accès rapide à la création d’itinéraire.</li>
                        <li><strong>Choisir</strong>&nbsp;: parcourir les destinations, les filtrer (historique, vie nocturne, bord de rivière) et les ajouter en un clic.</li>
                        <li><strong>Itinéraire</strong>&nbsp;: visualiser son parcours dans un slider, retirer des étapes, poser ses questions à une IA pour enrichir le voyage.</li>
                    </ol>
                </>
            ),
            choix: (
                <ul className="project-list">
                    <li><strong>Sans framework</strong>&nbsp;: HTML, CSS et JavaScript, avec un découpage en composants JavaScript.</li>
                    <li><strong>localStorage</strong>&nbsp;: les choix sont conservés, même après la fermeture du navigateur.</li>
                    <li><strong>API Wikidata</strong>&nbsp;: enrichit les données des villes.</li>
                    <li><strong>API Puter AI</strong>&nbsp;: suggestions d’activités et réponses personnalisées.</li>
                </ul>
            ),
            role: (
                <>
                    <p>Projet individuel&nbsp;: j’ai tout réalisé, de l’idée à la mise en ligne.</p>
                    <ul className="project-list">
                        <li><strong>Idée</strong> et concept de l’application.</li>
                        <li><strong>Design</strong>&nbsp;: interface (UI) et parcours en trois étapes (UX).</li>
                        <li><strong>Développement</strong> et mise en ligne sur Vercel.</li>
                    </ul>
                </>
            ),
            accessibilite: (
                <p>
                    L’accessibilité n’était pas un objectif du projet. En auditant la page d’accueil avec l’outil <strong>axe</strong>,
                    la base reste pourtant saine&nbsp;: la langue de la page est déclarée, les titres sont structurés et le focus clavier
                    reste visible. Le seul point relevé est l’absence de zone principale (main) pour regrouper le contenu.
                </p>
            ),
            bilan: (
                <>
                    <p>
                        Mener PlanIt seule, de l’idée à la mise en ligne, m’a fait passer par toutes les étapes d’un projet&nbsp;: imaginer
                        le concept, concevoir le parcours, puis le développer.
                    </p>
                    <p>
                        Construire l’application <strong>sans framework</strong>, avec mes propres composants JavaScript et le localStorage,
                        m’a fait comprendre ce que des outils comme React prennent en charge&nbsp;: l’état de l’application, la mise à jour
                        de l’interface, la réutilisation des composants. Brancher deux <strong>API externes</strong> (Wikidata et Puter AI)
                        m’a aussi appris à gérer des données qui arrivent de façon asynchrone et des réponses pas toujours prévisibles.
                    </p>
                </>
            ),
        }),
    },
    {
        slug: "meetup",
        title: "Meetup",
        image: "/img/projets/meetup.png",
        description: <><strong>Meetup</strong> est une plateforme de gestion et d’organisation d’événements communautaires permettant de créer, planifier et coordonner facilement des rencontres et activités, dans une interface simple et collaborative.</>,
        frameworks: ["JavaScript", "CSS"],
        tools: ["Supabase", "Figma"],
        repoUrl: "https://github.com/Jun080/PEC-meeting",
        facts: [
            { label: "Année", value: "2025" },
            { label: "Équipe", value: "4 personnes" },
            { label: "Mon rôle", value: "Design et développement front-end" },
            { label: "Accès", value: "Site hors ligne (base de données archivée)" },
        ],
        sections: caseStudy({
            projet: (
                <p>
                    Meetup est une plateforme de <strong>gestion et d’organisation d’événements communautaires</strong>&nbsp;:
                    créer, planifier et coordonner des rencontres et des activités. Projet réalisé à quatre.
                </p>
            ),
            role: (
                <ul className="project-list">
                    <li>
                        <strong>Design complet</strong> de la plateforme sur Figma&nbsp;: choix des couleurs, interface (UI) et parcours
                        utilisateur (UX).
                    </li>
                    <li><strong>Développement front-end</strong>, avec le reste de l’équipe.</li>
                </ul>
            ),
            choix: (
                <ul className="project-list">
                    <li><strong>JavaScript natif</strong>&nbsp;: une application front-end sans framework.</li>
                    <li><strong>Supabase</strong>&nbsp;: base de données et services back-end.</li>
                    <li><strong>Figma</strong>&nbsp;: maquettes réalisées en amont du développement.</li>
                </ul>
            ),
            accessibilite: false,
            bilan: (
                <>
                    <p>
                        À l’époque, l’accessibilité ne faisait pas partie du projet. En auditant la page d’accueil avec l’outil
                        <strong>axe</strong>, je relève par exemple des <strong>images sans alternative textuelle</strong> et un message
                        d’erreur écrit en blanc sur fond bleu clair, avec un contraste de 1,68:1 pour un minimum de 4,5:1.
                    </p>
                    <p>
                        Ce sont exactement les erreurs que j’ai appris à corriger chez Uni-Médias. Aujourd’hui, je les prends en compte
                        <strong> dès la maquette</strong>, comme sur Calyune et le site de l’École d’Aïkido Tadashi Abe.
                    </p>
                </>
            ),
        }),
    },

    {
        slug: "calyune",
        title: "Calyune",
        image: "/img/projets/calyune.png",
        imageAlt: "Quatre écrans de la maquette mobile de Calyune : accueil avec la santé de l’animal et les rappels du jour, carnet de santé, évaluation « Pirouette ne va pas bien ? » et résultat « Vous pouvez la surveiller à la maison »",
        description: <><strong>Calyune</strong> est le carnet de santé de votre chat ou de votre chien, qui vous aide aussi à savoir <strong>quand appeler le vétérinaire</strong>.</>,
        frameworks: [],
        tools: ["Figma"],
        inProgress: true,
        facts: [
            { label: "Années", value: "2025 – 2027" },
            { label: "Cadre", value: "Projet fil rouge du mastère, ECV" },
            { label: "Questionnaire", value: "54 réponses" },
            { label: "Statut", value: "En conception (maquettes)" },
        ],
        sections: designStudy({
            projet: (
                <>
                    <p>
                        Aujourd’hui, la santé de nos animaux tient dans un <strong>carnet papier</strong>. Et quand on s’inquiète, on cherche
                        sur internet sans savoir à qui faire confiance. Calyune réunit ces deux moments&nbsp;:
                    </p>
                    <ul className="project-list">
                        <li>
                            <strong>Le temps calme</strong>&nbsp;: un carnet de santé qui remplace le papier, des rappels pour les vaccins,
                            vermifuges et visites, et de la prévention sur les dangers du quotidien. C’est ce qui fait ouvrir l’application régulièrement.
                        </li>
                        <li>
                            <strong>Le moment d’inquiétude</strong>&nbsp;: «&nbsp;Est-ce que c’est grave&nbsp;? Faut-il appeler&nbsp;?&nbsp;»
                            Quelques questions suffisent pour savoir s’il faut consulter maintenant, dans les 24&nbsp;heures, ou simplement surveiller,
                            à partir de <strong>règles validées par des vétérinaires</strong>, sans intelligence artificielle.
                        </li>
                    </ul>
                    <p>Calyune ne remplace pas le vétérinaire&nbsp;: elle aide à aller le voir <strong>au bon moment</strong>.</p>
                </>
            ),
            recherche: (
                <>
                    <p>
                        Le projet est parti d’un rapport de recherche&nbsp;: veille et benchmark des applications existantes, analyse du marché
                        (SWOT, PESTEL, Porter, TAM / SAM / SOM), personas, parcours utilisateur, story mapping, puis user stories avec leurs critères d’acceptation.
                    </p>
                    <p>
                        Calyune devait alors être une application de <strong>bien-être au quotidien</strong>&nbsp;: eau, repas, routines, guide d’arrivée.
                        Un <strong>questionnaire auprès de 54 propriétaires</strong> de chiens et de chats a changé cette direction&nbsp;:
                    </p>
                    <ul className="project-list">
                        <li>Le <strong>carnet de santé avec rappels</strong> arrive en tête (59&nbsp;%), et <strong>82&nbsp;%</strong> des répondants tiennent encore un carnet papier.</li>
                        <li>L’<strong>aide face aux symptômes</strong> est deuxième (46&nbsp;%)&nbsp;: le vétérinaire est la référence pour 92&nbsp;%, mais 46&nbsp;% cherchent d’abord sur un moteur de recherche et 59&nbsp;% n’y trouvent qu’en partie leur réponse.</li>
                        <li>La <strong>prévention</strong> monte à 35&nbsp;%, portée par des témoignages comme celui d’un chat qui bave après avoir mangé une coccinelle&nbsp;: «&nbsp;j’ai paniqué&nbsp;».</li>
                        <li>Le <strong>suivi du quotidien</strong> reste loin derrière&nbsp;: repas (22&nbsp;%), routines (19&nbsp;%), communauté (14&nbsp;%), vidéos (5&nbsp;%).</li>
                        <li>Les personnes prêtes à payer l’abonnement (4,99&nbsp;€ par mois) choisissent d’abord la <strong>prévention</strong> et l’<strong>aide aux symptômes</strong>, avant le carnet.</li>
                    </ul>
                    <p>
                        Conclusion&nbsp;: le carnet attire, mais ce qui a le plus de valeur, c’est l’aide <strong>quand on s’inquiète</strong>.
                        Calyune est devenue une application de <strong>santé et de sérénité</strong>, et les fonctions de suivi du quotidien sont passées au second plan.
                    </p>
                </>
            ),
            design: (
                <>
                    <h3 className="p-highlight text-neutral-900">De la V1 à la V2&nbsp;: suivre ce que veulent les utilisateurs</h3>
                    <p>
                        La première version des maquettes couvrait tout le quotidien de l’animal&nbsp;: repas, eau, routines, checklist d’arrivée,
                        conseils comportementaux. Après le questionnaire, la <strong>V2</strong> recentre l’application sur la santé&nbsp;:
                        l’accueil, le carnet de santé et le parcours d’inquiétude passent au premier plan.
                    </p>
                    <ul className="project-list">
                        <li>
                            Sur l’accueil, le bouton <strong>«&nbsp;Pirouette ne va pas bien&nbsp;?&nbsp;»</strong> est placé juste sous l’état de santé
                            de l’animal, avant les rappels&nbsp;: c’est le moment où l’application a le plus de valeur.
                        </li>
                        <li>
                            Le carnet de santé garde une place pour le <strong>carnet papier</strong>&nbsp;: on peut y ajouter les pages photographiées,
                            pour que les 82&nbsp;% de propriétaires qui l’utilisent encore n’aient pas à tout ressaisir.
                        </li>
                        <li>La barre de navigation suit ces priorités&nbsp;: accueil, soins, «&nbsp;ça ne va pas&nbsp;», prévention et profil.</li>
                    </ul>

                    <h3 className="p-highlight text-neutral-900">Rassurer quelqu’un d’inquiet</h3>
                    <p>Le parcours «&nbsp;ça ne va pas&nbsp;» est pensé pour une personne stressée, qui veut une réponse vite&nbsp;:</p>
                    <ul className="project-list">
                        <li>
                            Les <strong>signes d’urgence d’abord</strong>&nbsp;: avant toute question, un encadré liste les situations où il ne faut pas
                            attendre, avec un bouton «&nbsp;Appeler mon vétérinaire&nbsp;».
                        </li>
                        <li><strong>Une question par écran</strong>, avec des réponses à toucher plutôt qu’à écrire.</li>
                        <li>
                            <strong>Trois niveaux de résultat</strong>&nbsp;: à surveiller, consulter sous 24&nbsp;h, urgence. Chaque résultat dit clairement
                            quoi faire et quand appeler le vétérinaire.
                        </li>
                        <li>
                            Un résultat <strong>expliqué</strong>&nbsp;: «&nbsp;Pourquoi ce conseil&nbsp;» et «&nbsp;Ce que nous avons pris en compte&nbsp;»
                            reprennent les réponses données, pour qu’on comprenne d’où vient l’avis et qu’on puisse lui faire confiance.
                        </li>
                        <li>Un <strong>suivi</strong>&nbsp;: l’application propose de redemander des nouvelles de l’animal 12&nbsp;heures plus tard.</li>
                    </ul>

                    <h3 className="p-highlight text-neutral-900">Une identité calme et cohérente</h3>
                    <p>
                        Un <strong>design system</strong> réunit les couleurs, la typographie, les icônes et les composants réutilisables
                        (cartes de rappel, boutons, encadrés d’alerte). Le bleu marine porte les textes et les en-têtes, les fonds restent clairs
                        et doux, et l’orange est réservé aux actions principales et à l’onglet actif.
                    </p>
                </>
            ),
            accessibilite: (
                <>
                    <p>
                        Calyune s’adresse à tous les propriétaires d’animaux, et elle sert surtout dans les moments d’inquiétude, quand on lit vite
                        et qu’on est moins concentré. J’ai donc conçu l’interface pour qu’elle reste <strong>lisible et compréhensible par tous</strong>&nbsp;:
                    </p>
                    <ul className="project-list">
                        <li>
                            <strong>Des contrastes élevés</strong>&nbsp;: le bleu marine des textes atteint 9:1 sur blanc et reste au-dessus de 5,5:1 sur
                            toutes les couleurs de fond de la charte, bien au-delà du minimum de 4,5:1 demandé par le RGAA.
                        </li>
                        <li>
                            <strong>La police Lexend</strong>, conçue pour <strong>réduire la fatigue visuelle</strong> et faciliter la lecture,
                            et des paragraphes en 16&nbsp;px.
                        </li>
                        <li>
                            <strong>Une information jamais portée par la couleur seule</strong>&nbsp;: chaque niveau d’urgence est aussi écrit en toutes lettres
                            («&nbsp;Urgence&nbsp;», «&nbsp;Niveau 1 sur 3&nbsp;») et accompagné d’une icône.
                        </li>
                        <li>
                            <strong>Des textes simples et directs</strong>&nbsp;: des questions courtes, une réponse claire («&nbsp;Vous pouvez la surveiller à la maison&nbsp;»)
                            et l’action à faire juste en dessous.
                        </li>
                    </ul>
                </>
            ),
        }),
    },
    {
        slug: "eata",
        title: "École d’Aïkido Tadashi Abe",
        image: "/img/projets/eata.png",
        imageAlt: "Maquette de la page d’accueil du site de l’École d’Aïkido Tadashi Abe : menu, titre, accroche « Venez ou revenez fouler les tatamis ! » avec un bouton « Venez essayer », photo de deux pratiquants et vidéo de présentation",
        description: <>Refonte complète du site de l’<strong>École d’Aïkido Tadashi Abe</strong> pour donner envie de rejoindre ses trois clubs&nbsp;: design, textes et photos, avec une mise en ligne prévue en janvier.</>,
        frameworks: [],
        tools: ["Figma", "WordPress"],
        inProgress: true,
        facts: [
            { label: "Année", value: "2026" },
            { label: "Cadre", value: "Refonte du site de mon école d’aïkido" },
            { label: "Statut", value: "Maquettes en cours de validation" },
            { label: "Mise en ligne", value: "Prévue en janvier 2027" },
        ],
        sections: designStudy({
            projet: (
                <>
                    <p>
                        L’École d’Aïkido Tadashi Abe réunit trois clubs, à Bessancourt, Ermont et Ezanville-Écouen. Son{" "}
                        <a href="https://www.cfabw.fr/" target="_blank" rel="noopener noreferrer">
                            site actuel<span className="sr-only"> (nouvel onglet)</span>
                        </a>{" "}
                        est entièrement repensé&nbsp;: nouveau design, nouveaux textes et nouvelles photos.
                    </p>
                    <p>
                        L’objectif de la refonte&nbsp;: <strong>donner envie de nous rejoindre</strong>, et permettre de trouver facilement le club
                        le plus proche, ses horaires et les stages à venir.
                    </p>
                </>
            ),
            role: (
                <>
                    <p>
                        On m’a laissé <strong>carte blanche</strong> sur tout le projet&nbsp;: design, textes et photos. Je pratique moi-même
                        l’aïkido au club de Bessancourt, ce qui m’aide à savoir ce qu’un débutant a besoin de lire pour se lancer.
                    </p>
                    <ul className="project-list">
                        <li><strong>Design</strong> de toutes les pages, en version ordinateur et mobile.</li>
                        <li><strong>Rédaction</strong> des textes du site.</li>
                        <li>
                            <strong>Photos</strong>&nbsp;: prises avec l’aide de l’un de mes professeurs pendant les cours de Bessancourt,
                            les stages et les interclubs, pour illustrer le site avec de vrais pratiquants.
                        </li>
                        <li><strong>Conseil</strong> sur l’hébergement et la réservation du nom de domaine.</li>
                    </ul>
                </>
            ),
            design: (
                <>
                    <h3 className="p-highlight text-neutral-900">Valider la direction avant de tout dessiner</h3>
                    <p>
                        J’ai d’abord conçu une première version de la page d’accueil pour faire valider les couleurs et l’allure générale du site.
                        Elle reprenait les couleurs du logo (noir, blanc et orange), déclinées chacune en <strong>dix nuances</strong>.
                        Le bureau a souhaité d’autres couleurs&nbsp;: j’ai proposé une V2 en <strong>jaune et bleu</strong>, qui a été retenue.
                    </p>
                    <figure className="project-compare">
                        <div className="project-compare-grid">
                            <figure>
                                <img
                                    src="/img/projets/eata-v1.jpg"
                                    alt="Page d’accueil V1 : en-tête brun très foncé avec texte blanc et accents orange, puis section « C’est quoi l’aïkido ? » sur fond crème orangé"
                                    width={900}
                                    height={1000}
                                    loading="lazy"
                                />
                                <figcaption className="p-highlight">V1&nbsp;: couleurs du logo (noir, blanc, orange)</figcaption>
                            </figure>
                            <figure>
                                <img
                                    src="/img/projets/eata-v2.jpg"
                                    alt="Page d’accueil V2 : en-tête bleu marine avec texte blanc et accents jaunes, puis section « C’est quoi l’aïkido ? » sur fond crème jaune"
                                    width={900}
                                    height={1000}
                                    loading="lazy"
                                />
                                <figcaption className="p-highlight">V2&nbsp;: jaune et bleu, version retenue</figcaption>
                            </figure>
                        </div>
                    </figure>
                    <h3 className="p-highlight text-neutral-900">Avancer page par page, avec l’accord de tous</h3>
                    <p>
                        Chaque page terminée, en version ordinateur et mobile, est partagée sur le groupe de l’école. Si personne ne s’y oppose,
                        je passe à la suivante. Cette validation au fil de l’eau évite de tout reprendre à la fin.
                    </p>
                    <ul className="project-list">
                        <li>Pages conçues&nbsp;: accueil, nos clubs et une page par club, l’aïkido, notre école, stages.</li>
                        <li>Une bibliothèque d’<strong>icônes et de composants</strong> pour garder des pages cohérentes.</li>
                    </ul>
                </>
            ),
            choix: (
                <ul className="project-list">
                    <li>
                        <strong>WordPress plutôt que Jimdo</strong>&nbsp;: le site actuel est sur Jimdo. J’ai proposé WordPress pour que les membres
                        de l’école puissent mettre le site à jour plus simplement, et pour réduire les coûts.
                    </li>
                    <li>
                        <strong>Nom de domaine</strong>&nbsp;: conseils pour réserver le nom de domaine du nouveau site.
                    </li>
                </ul>
            ),
            accessibilite: (
                <p>
                    Pour les couleurs, j’ai visé un contraste <strong>AAA</strong> (7:1) pour tous les textes, et au minimum <strong>AA</strong>
                    (4,5:1) quand le AAA n’était vraiment pas possible.
                </p>
            ),
        }),
    },
];

export const projects: Project[] = projectList.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
}));

export const projectPath = (slug: string) => `/projets/${slug}`;
