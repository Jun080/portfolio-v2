import CardFormation, { type Formation } from "../ui/card-formation";

const formations: Formation[] = [
    {
        diploma: "Bachelor Développeur Web",
        detail: "1re et 2e années",
        school: "HETIC",
        start: 2021,
        end: 2023,
        theme: "blue",
        courses: [
            <><strong>Intégration web</strong></>,
            <>Fondamentaux <strong>UX &amp; UI</strong></>,
            <>Frameworks <strong>front-end</strong></>,
            <><strong>Back-end / BDD</strong></>,
            <><strong>Programmation</strong></>,
            <>Projets en <strong>gestion agile</strong></>,
        ],
        frameworks: ["HTML", "CSS", "JavaScript", "Python", "PHP", "SQL"],
        tools: ["Git", "Docker", "Figma"],
    },
    {
        diploma: "Bachelor Développeur Web",
        detail: "2e et 3e années, diplômée",
        school: "EEMI",
        start: 2023,
        end: 2025,
        theme: "navy",
        courses: [
            <><strong>Modélisation</strong> de projets web</>,
            <>Frameworks <strong>front-end</strong></>,
            <>Frameworks <strong>back-end</strong></>,
            <>Projets <strong>Workshop</strong></>,
            <><strong>Déploiement web</strong></>,
            <>Introduction à l'<strong>accessibilité</strong></>,
        ],
        frameworks: ["React", "PHP", "Symfony", "Laravel", "Swift", "Kotlin"],
        tools: ["Supabase"],
    },
    {
        diploma: "Mastère Lead Developer Front End",
        school: "ECV",
        start: 2025,
        end: 2027,
        current: true,
        theme: "indigo",
        courses: [
            <><strong>Design</strong> d'interface et logiciel</>,
            <>Frameworks <strong>front-end</strong></>,
            <>Frameworks <strong>back-end</strong></>,
            <><strong>Méthodes UX</strong></>,
            <><strong>IA no-code</strong></>,
            <><strong>DevOps</strong></>,
        ],
        frameworks: ["TypeScript", "Node.js"],
        tools: ["MongoDB", "Docker", "Figma"],
    },
];

export default function Formations() {
    return (
        <section id="formation" aria-labelledby="formation-titre" className="w-full bg-blue-200 relative overflow-hidden flex flex-col gap-base px-base pt-base pb-double_base">
            <h2 id="formation-titre" className="h1 uppercase text-blue-700">Formation</h2>
            <div className="p-texte text-neutral-700">
                <p>Mes études m'ont permis de poser des <strong>bases solides</strong> et d'explorer différentes facettes du développement web.</p>
                <p>J'y ai appris à <strong>structurer un projet</strong>, à comprendre ce qui se passe derrière une interface et à coder de manière plus propre et réfléchie.</p>
                <p>Aujourd'hui en mastère <strong>Lead Developer Front End</strong> à l'ECV, je passe des fondamentaux du web à des sujets plus avancés, avec une meilleure compréhension du métier de développeuse front-end.</p>
            </div>
            <ol className="formation-grid">
                {formations.map((formation) => (
                    <CardFormation key={`${formation.school}-${formation.start}`} {...formation} />
                ))}
            </ol>
        </section>
    );
}
