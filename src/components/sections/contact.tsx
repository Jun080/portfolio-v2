import { ArrowUpRight } from "lucide-react";

const EMAIL = "morganedassonville08@gmail.com";

const networks = [
    { label: "GitHub", value: "github.com/Jun080", href: "https://github.com/Jun080" },
    { label: "LinkedIn", value: "Morgane Dassonville", href: "https://www.linkedin.com/in/morgane-dassonville/" },
];

export default function Contact() {
    return (
        <section id="contact" aria-labelledby="contact-titre" className="w-full bg-neutral-900 text-neutral-100 flex flex-col gap-base px-base pt-base pb-double_base">
            <h2 id="contact-titre" className="h1 uppercase text-blue-300">Contact</h2>

            <div className="contact-grid">
                <div className="contact-intro">
                    <p>Je recherche un <strong>poste de développeuse front-end</strong> après mon alternance, à partir de <strong>septembre 2027</strong>.</p>
                    <p>Une offre, un projet ou simplement une question&nbsp;?</p>
                    <p><strong>Écrivez-moi</strong>, je serai ravie d'échanger&nbsp;!</p>
                </div>

                <div className="flex flex-col gap-xxl">
                    <div className="flex flex-col gap-lg">
                        <p className="p-highlight text-blue-300">E-mail</p>
                        <a className="contact-email text-neutral-50" href={`mailto:${EMAIL}`}>
                            {EMAIL.split("@")[0]}@<wbr />{EMAIL.split("@")[1]}
                        </a>
                    </div>

                    {(
                        <ul aria-label="Réseaux" className="contact-networks flex flex-col">
                            {networks.map(({ label, value, href }) => (
                                <li key={label}>
                                    <a className="contact-network" href={href} target="_blank" rel="noopener noreferrer">
                                        <span className="p-highlight text-blue-300">{label}</span>
                                        <span className="contact-network-value text-neutral-50">{value}</span>
                                        <span className="sr-only"> (nouvel onglet)</span>
                                        <ArrowUpRight aria-hidden focusable={false} size={24} className="shrink-0 ml-auto text-blue-300" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
