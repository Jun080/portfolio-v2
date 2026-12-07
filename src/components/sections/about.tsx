import { LinkButton } from "../ui/button";

export default function About() {
    return (
        <section id="apropos" aria-labelledby="apropos-titre" className="w-full bg-neutral-50 px-base pt-[max(var(--space-double-base),12rem)]">
            <div className="flex flex-col gap-md">
                <h1 id="apropos-titre" className="flex flex-col gap-md">
                    <span className="h1 text-blue-800">Morgane Dassonville</span>
                    <span className="h2 text-neutral-900 text-right">développeuse front-end</span>
                </h1>
                <div className="p-texte text-neutral-700">
                    <p>Je développe des interfaces web <strong>modernes</strong>, accessibles et soignées.</p>
                    <p>Ce que j’aime le plus ? Donner vie aux maquettes, transformer des idées en <strong>expériences interactives</strong> et créer des sites qui ne sont pas juste “fonctionnels”, mais agréables à utiliser.</p>
                    <p>Après plusieurs années en alternance, j’ai envie d’aller plus loin&nbsp;: <strong>explorer la création interactive</strong>, <strong>jouer avec les animations</strong>, <strong>expérimenter</strong>... et évoluer vers le métier de <strong lang="en">creative developer</strong>.</p>
                    <LinkButton href="#contact" color="blue-800" arrow="right" className="cta">me contacter</LinkButton>
                </div>
            </div>
        </section>
    );
}
