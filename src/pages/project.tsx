import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { usePageTitle } from "../hooks/use-page";
import { MOTION_OK } from "../hooks/gsap";
import { projectPath, projects, type Project } from "../data/projects";
import { LinkButton } from "../components/ui/button";
import Tag, { TagList } from "../components/ui/tag";
import NotFound from "./not-found";

const slugify = (text: string) =>
    text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const TOC_OFFSET = 140;

export default function ProjectPage() {
    const { slug } = useParams();
    const index = projects.findIndex((p) => p.slug === slug);
    const project = projects[index];

    usePageTitle(project ? `${project.title} - Projets - Morgane Dassonville` : "Page introuvable - Morgane Dassonville");
    if (!project) return <NotFound />;

    return <ProjectContent key={project.slug} project={project} previous={projects[index - 1]} next={projects[index + 1]} />;
}

function useTableOfContents(ids: string[]) {
    const asideRef = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLDivElement>(null);
    const [activeId, setActiveId] = useState(ids[0]);

    useEffect(() => {
        const aside = asideRef.current;
        const body = bodyRef.current;
        if (!aside || !body) return;

        const mm = gsap.matchMedia();

        mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
            ScrollTrigger.create({
                trigger: aside,
                start: `top ${TOC_OFFSET}px`,
                endTrigger: body,
                end: () => `bottom ${TOC_OFFSET + aside.offsetHeight}px`,
                pin: true,
                pinSpacing: false,
            });
        });

        mm.add("(min-width: 0px)", () => {
            const update = () => {
                const threshold = TOC_OFFSET + 110;
                const atEnd = body.getBoundingClientRect().bottom <= window.innerHeight + 1;
                let current = ids[0];
                for (const id of ids) {
                    const section = document.getElementById(id);
                    if (section && section.getBoundingClientRect().top <= threshold) current = id;
                }
                setActiveId(atEnd ? ids[ids.length - 1] : current);
            };
            ScrollTrigger.create({ trigger: body, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: update });
        });

        return () => mm.revert();
    }, [ids]);

    return { asideRef, bodyRef, activeId };
}

function ProjectContent({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
    const { number, title, image, imageAlt, description, frameworks, tools = [], liveUrl, repoUrl, inProgress, facts = [], sections } = project;
    const ids = useMemo(() => sections.map((section) => slugify(section.title)), [sections]);
    const { asideRef, bodyRef, activeId } = useTableOfContents(ids);

    return (
        <article aria-labelledby="projet-titre">
            <div className="project-hero bg-blue-900 text-neutral-100 flex flex-col gap-base px-base pt-[max(var(--space-double-base),12rem)] pb-base">
                <nav aria-label="Fil d'Ariane">
                    <ol className="breadcrumb">
                        <li><Link to="/">Accueil</Link></li>
                        <li><Link to="/#projets">Projets</Link></li>
                        <li><span aria-current="page">{title}</span></li>
                    </ol>
                </nav>

                <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-lg">
                        <p className="p-highlight text-blue-100">Projet {number}</p>
                        {inProgress && <Tag tone="neutral-100">En cours</Tag>}
                    </div>
                    <h1 id="projet-titre" className="project-title text-neutral-50">{title}</h1>
                </div>

                <div className="project-hero-grid">
                    <div className="flex flex-col gap-xxl">
                        <p className="text-neutral-100 max-w-[60ch]">{description}</p>
                        <div className="flex flex-wrap gap-lg">
                            {liveUrl && (
                                <LinkButton href={liveUrl} target="_blank" rel="noopener noreferrer" color="neutral-50" size="lg" arrow="right">
                                    Voir le site<span className="sr-only"> {title} (nouvel onglet)</span>
                                </LinkButton>
                            )}
                            {repoUrl && (
                                <LinkButton href={repoUrl} target="_blank" rel="noopener noreferrer" color="outline-light" size="lg" arrow="right">
                                    Voir le code<span className="sr-only"> de {title} sur GitHub (nouvel onglet)</span>
                                </LinkButton>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-xl">
                        {facts.length > 0 && (
                            <dl className="project-facts">
                                {facts.map(({ label, value }) => (
                                    <div key={label} className="flex flex-col gap-xs">
                                        <dt className="button-text uppercase text-blue-100">{label}</dt>
                                        <dd className="p-highlight text-neutral-50">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                        <div className="flex flex-wrap gap-sm">
                            <TagList label="Technologies" items={frameworks} tone="neutral-100" />
                            <TagList label="Outils" items={tools} tone="neutral-900" />
                        </div>
                    </div>
                </div>

                <img
                    src={image}
                    alt={imageAlt ?? `Capture d'écran de la page d'accueil de ${title}`}
                    width={1410}
                    height={725}
                    className="w-full h-auto rounded-lg"
                />
            </div>

            <div ref={bodyRef} className="project-body px-base py-base">
                <div ref={asideRef} className="project-aside">
                    <nav aria-labelledby="sommaire-titre" className="flex flex-col gap-lg">
                        <h2 id="sommaire-titre" className="p-highlight text-neutral-900">Sommaire</h2>
                        <ol className="project-toc">
                            {sections.map((section, i) => (
                                <li key={ids[i]}>
                                    <a href={`#${ids[i]}`} aria-current={activeId === ids[i] ? "true" : undefined}>
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </div>

                <div className="flex flex-col gap-base text-neutral-700">
                    {sections.map(({ title: sectionTitle, content }, i) => (
                        <section key={ids[i]} id={ids[i]} aria-labelledby={`${ids[i]}-titre`} className="project-section">
                            <h2 id={`${ids[i]}-titre`} className="text-blue-800">{sectionTitle}</h2>
                            {content ?? <p className="project-todo">À rédiger.</p>}
                        </section>
                    ))}
                </div>
            </div>

            <nav aria-label="Autres projets" className="project-pager px-base pb-double_base">
                {previous ? (
                    <Link to={projectPath(previous.slug)} className="pager-link">
                        <span className="pager-label p text-neutral-700"><ArrowLeft aria-hidden focusable={false} size="1.1em" />Projet précédent</span>
                        <span className="h3 text-blue-800">{previous.title}</span>
                    </Link>
                ) : <span />}
                <LinkButton href="/#projets" color="neutral-900" size="lg">Tous les projets</LinkButton>
                {next ? (
                    <Link to={projectPath(next.slug)} className="pager-link pager-link--next">
                        <span className="pager-label p text-neutral-700">Projet suivant<ArrowRight aria-hidden focusable={false} size="1.1em" /></span>
                        <span className="h3 text-blue-800">{next.title}</span>
                    </Link>
                ) : <span />}
            </nav>
        </article>
    );
}
