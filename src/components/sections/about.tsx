import { LinkButton } from "../ui/button";

export default function About() {
    return (
        <section id="apropos" aria-labelledby="apropos-titre" className="w-full bg-neutral-50 flex flex-col gap-double_base px-base pt-[max(var(--space-double-base),12rem)] pb-base">
            <h1 id="apropos-titre" className="flex flex-col gap-md">
                <span className="h1 text-blue-800">Morgane Dassonville</span>
                <span className="h2 text-neutral-900 text-right">développeuse <span className="whitespace-nowrap">front-end</span></span>
            </h1>
            <div className="p-texte text-neutral-700">
                <p>Je développe des interfaces web modernes, <strong>accessibles</strong> et soignées.</p>
                <p>Ce que j'aime le plus&nbsp;? Donner vie aux maquettes, transformer des idées en <strong>expériences interactives</strong> et créer des sites qui ne sont pas seulement «&nbsp;fonctionnels&nbsp;», mais agréables à utiliser.</p>
                <p>Après cinq ans en alternance, j'ai envie d'aller plus loin&nbsp;: <strong>explorer la création interactive</strong>, <strong>jouer avec les animations</strong>, <strong>expérimenter</strong> et évoluer vers des <strong>projets plus créatifs</strong>, sans jamais perdre de vue l'accessibilité.</p>
                <LinkButton href="#contact" color="blue-800" arrow="right" className="cta">me contacter</LinkButton>
            </div>
        </section>
    );
}
