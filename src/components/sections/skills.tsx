import { TagList } from "../ui/tag";

const skills = [
    { category: "Langages", items: ["HTML", "CSS", "Sass", "JavaScript", "TypeScript", "Twig", "Python"] },
    { category: "Frameworks et librairies", items: ["React", "Vue.js", "Tailwind", "GSAP", "Node.js", "Express.js", "Symfony"] },
    { category: "Accessibilité", items: ["RGAA", "axe", "WAVE", "HeadingsMap", "WCAG Color Contrast Checker"] },
    { category: "DevOps", items: ["Docker", "Docker Compose", "Jenkins", "GitHub Actions"] },
    { category: "Données", items: ["Supabase", "MongoDB"] },
    { category: "Outils", items: ["GitHub", "Figma", "Jira", "Notion", "Trello", "Joomla"] },
];

export default function Skills() {
    return (
        <section id="competences" aria-labelledby="competences-titre" className="w-full bg-neutral-50 px-base pt-base pb-double_base">
            <h2 id="competences-titre" className="h1 uppercase text-blue-800">Compétences</h2>
            <div className="skills-list mt-base">
                {skills.map(({ category, items }) => (
                    <div key={category} className="skills-row">
                        <h3 className="p-highlight text-neutral-900">{category}</h3>
                        <TagList label={category} items={items} tone="blue-800" />
                    </div>
                ))}
            </div>
        </section>
    );
}
