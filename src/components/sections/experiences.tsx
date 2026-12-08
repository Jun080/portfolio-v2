import { useRef } from "react";
import CardExperience from "../ui/card-experience";
import { useStickyCardsAnimation } from "../../hooks/gsap";

export default function Experiences() {
    const cardsRef = useRef<HTMLDivElement>(null);
    useStickyCardsAnimation(cardsRef);
    return (
        <section id="experience" aria-labelledby="experience-titre" className="w-full bg-neutral-50 relative overflow-hidden flex flex-col gap-double_base px-base pt-base pb-double_base">
            <div className="flex flex-col gap-base">
                <h2 id="experience-titre" className="h1 uppercase text-blue-600">Expériences</h2>
                <div className="p-texte text-neutral-700">
                    <p>J'ai commencé le développement web avec l'envie de <strong>comprendre</strong> comment les sites que j'utilisais étaient construits. Très vite, je me suis tournée vers le <strong>front-end</strong>, attirée par le fait de pouvoir transformer un design en quelque chose de <strong>réel</strong> et <strong>interactif</strong>.</p>
                    <p><strong>Depuis 2022</strong>, j'ai évolué en alternance dans <strong>trois entreprises</strong>, ce qui m'a permis de travailler sur des <strong>projets réels</strong>, d'apprendre à <strong>collaborer</strong> avec des équipes produit et design, et de gagner en rigueur.</p>
                    <p>Un cours à l'EEMI m'a fait découvrir l'<strong>accessibilité numérique</strong>, et depuis, je veux que mes sites soient utilisables <strong>par tout le monde</strong>. <br></br>Chez Uni-Médias, je l'ai mise en pratique en préparant 9 sites à leur audit <strong>RGAA</strong>.</p>
                </div>
            </div>
            <div ref={cardsRef} id="cards-experiences" className="flex flex-col gap-double_base">
                <div className="card-wrapper">
                    <div className="card">
                        <CardExperience
                            company="Colizey"
                            role="Développeuse front-end"
                            date="octobre 2022 / octobre 2023"
                            badge="alternance"
                            colorCard="neutral-500"
                            descriptionLines={[
                                <><strong>Création et refonte</strong> de composants et fonctionnalités en suivant les maquettes</>,
                                <><strong>Maintenance</strong> du site internet, de l'intranet et de l'extranet</>,
                                <>Mise en place de <strong>tracking</strong></>,
                            ]}
                            frameworks={["Twig", "Vue.js"]}
                            tools={["GitHub", "Jira"]}
                        />
                    </div>
                </div>
                <div className="card-wrapper">
                    <div className="card">
                        <CardExperience
                            company="Expert SA"
                            role="Développeuse front-end"
                            date="octobre 2023 / septembre 2025"
                            badge="alternance"
                            colorCard="blue-900"
                            descriptionLines={[
                                <>Développement de sites internet <strong>responsive</strong> en suivant les maquettes</>,
                                <><strong>Étude de faisabilité</strong> des maquettes en amont</>,
                                <>Mise en ligne des sites sur <strong>Hostinger</strong></>,
                            ]}
                            frameworks={["HTML", "CSS", "JavaScript", "Joomla"]}
                            tools={["Figma", "Hostinger", "Notion"]}
                        />
                    </div>
                </div>
                <div className="card-wrapper">
                    <div className="card">
                        <CardExperience
                            company="Uni-Médias"
                            role="Développeuse front-end"
                            date="septembre 2025 / aujourd'hui"
                            badge="alternance"
                            colorCard="neutral-500"
                            descriptionLines={[
                                <>Mise en conformité <strong>RGAA</strong> des 9 sites avant leur audit d'accessibilité</>,
                                <>Contribution à un taux de conformité de <strong>58,82&nbsp;%</strong> à l'audit, puis <strong>83,33&nbsp;%</strong> au contre-audit</>,
                                <><strong>Maintenance</strong> des sites des 9 magazines</>,
                                <>Intégration de <strong>pages web</strong> pour les évènements</>,
                                <>Développement d'<strong>emailing</strong></>,
                            ]}
                            frameworks={["Twig", "Vue.js", "JavaScript"]}
                            tools={["GitHub", "Trello", "Coda"]}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
