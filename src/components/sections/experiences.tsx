import { useRef } from "react";
import CardExperience from "../ui/card-experience";
import { useStickyCardsAnimation } from "../../hooks/gsap";

export default function Experiences({
}) {
    const cardWrappers = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
    useStickyCardsAnimation(cardWrappers);
    return (
        <section id="experience" className="w-full bg-neutral-50 relative overflow-hidden">
            <h2 className="h1 text-blue-300 h-fit absolute -top-md -right-md">EXPERIENCES</h2>
            <div className="flex flex-col p-base pb-double_base p-texte text-neutral-700">
                <p>J’ai commencé le développement web avec l’envie de <strong>comprendre</strong> comment les sites que j’utilisais étaient construits. Très vite, je me suis tournée vers le <strong>front-end</strong>, attirée par le fait de pouvoir transformer un design en quelque chose de <strong>réel</strong> et <strong>interactif</strong>.</p>
                <p><strong>Depuis 2022</strong>, j’ai évolué en alternance dans différentes entreprises, ce qui m’a permis de travailler sur des <strong>projets réels</strong>, d’apprendre à <strong>collaborer</strong> avec des équipes produit et design, et de gagner en rigueur.</p>
                <p>Aujourd’hui, je souhaite <strong>continuer à progresser</strong> techniquement tout en développant une approche <strong>plus créative</strong> du code.</p>
            </div>
            <div id="cards-experiences" className="flex flex-col gap-double_base px-base">
                <div ref={cardWrappers[0]} className="card-wrapper">
                    <div className="card">
                        <CardExperience
                            company="COLIZEY"
                            role="Développeuse front-end"
                            date="octobre 2022 / octobre 2023"
                            badge="alternance"
                            colorCard="neutral-500"
                            descriptionLines={[
                                "<strong>Refonte</strong> et/ou <strong>création</strong> de composants et fonctionnalités en suivant les maquettes",
                                "<strong>Maintenance</strong> du site internet, de l’intranet et de l’extranet",
                                "Mise en place de <strong>tracking</strong>",
                            ]}
                            frameworks={["TWIG", "VUE.JS"]}
                            tools={["GITHUB", "JIRA"]}
                        />
                    </div>
                </div>
                <div ref={cardWrappers[1]} className="card-wrapper">
                    <div className="card">
                        <CardExperience
                            company="EXPERT SA"
                            role="Développeuse front-end"
                            date="octobre 2023 / septembre 2025"
                            badge="alternance"
                            colorCard="blue-900"
                            descriptionLines={[
                                "Développement de sites internet <strong>responsive</strong> en suivant les maquettes",
                                "<strong>Étude de faisabilité</strong> des maquettes en amont",
                                "Mise en ligne des sites sur <strong>Hostinger</strong>",
                            ]}
                            frameworks={["HTML", "CSS", "JAVASCRIPT", "JOOMLA"]}
                            tools={["FIGMA", "HOSTINGER", "NOTION"]}
                        />
                    </div>
                </div>
                <div ref={cardWrappers[2]} className="card-wrapper">
                    <div className="card">
                        <CardExperience
                            company="UNI-MÉDIAS"
                            role="Développeuse front-end"
                            date="septembre 2025 - aujourd’hui"
                            badge="alternance"
                            colorCard="neutral-500"
                            descriptionLines={[
                                "<strong>Maintenance</strong> des sites des 9 magazines",
                                "Intégration de <strong>pages web</strong> pour les évènements",
                                "Développement d’<strong>emailing</strong>",
                                "<strong>Amélioration de l’accessibilité</strong> sur tous les sites",
                            ]}
                            frameworks={["TWIG", "VUE.JS", "JAVASCRIPT"]}
                            tools={["GITHUB", "TRELLO", "CODA"]}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}