import { Link } from "react-router";
import Tag, { TagList } from "./tag";
import { projectPath, type Project } from "../../data/projects";

export default function CardProject({ project }: { project: Project }) {
    const { slug, number, title, image, description, frameworks, tools = [], inProgress } = project;
    return (
        <li data-project-card className="project-card relative flex flex-col gap-xxl rounded-lg">
            <h3 className="text-neutral-100 h2">
                <Link className="project-link" to={projectPath(slug)}>
                    <span className="p">{number}.</span> {title}
                    {inProgress && <><span className="sr-only">,</span> <span className="project-badge"><Tag tone="neutral-100">En cours</Tag></span></>}
                </Link>
            </h3>

            <div className="project-media relative rounded-lg overflow-hidden">
                <img
                    src={image}
                    alt=""
                    width={1410}
                    height={725}
                    loading="lazy"
                    className="w-full h-auto aspect-video object-cover"
                />
                <div className="project-details bg-blue-200 flex flex-col justify-between gap-lg">
                    <p className="text-blue-900">{description}</p>
                    <div className="flex flex-wrap gap-sm">
                        <TagList label="Technologies" items={frameworks} tone="blue-800" />
                        <TagList label="Outils" items={tools} tone="neutral-900" />
                    </div>
                </div>
            </div>
        </li>
    );
}
