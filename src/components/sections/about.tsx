import Button from "../ui/button";

export default function About({
}) {
    return (
        <section id="apropos" className="w-full bg-neutral-50 p-base pt-double_base">
            <div className="flex flex-col gap-md">
                <h1 className="text-blue-800">Morgane Dassonville</h1>
                <h2 className="text-neutral-900 w-full flex justify-end">développeuse front-end</h2>
                <div className="p-texte text-neutral-700">
                    <Button color="blue-800" arrow="right" onClick={() => window.location.hash = "#contact"}>me contacter</Button>
                    <p>Je développe des interfaces web <strong>modernes</strong>, accessibles et soignées.</p>
                    <p>Ce que j’aime le plus ? Donner vie aux maquettes, transformer des idées en <strong>expériences interactives</strong> et créer des sites qui ne sont pas juste “fonctionnels”, mais agréables à utiliser.</p>
                    <p>Après plusieurs années en alternance, j’ai envie d’aller plus loin&nbsp;: <strong>explorer la création interactive</strong>, <strong>jouer avec les animations</strong>, <strong>expérimenter</strong>... et évoluer vers le métier de <strong>creative developer</strong>.</p>
                </div>
            </div>
        </section>
    );
}