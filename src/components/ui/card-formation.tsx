import { ArrowRight } from "lucide-react";
import Tag, { TagList } from "./tag";

export type FormationTheme = "blue" | "navy" | "indigo";

export interface Formation {
    diploma: string;
    detail?: string;
    school: string;
    start: number;
    end: number;
    current?: boolean;
    theme: FormationTheme;
    courses: React.ReactNode[];
    frameworks: string[];
    tools?: string[];
}

const themes: Record<FormationTheme, { card: string; tools: "neutral-900" | "blue-800"; badge: "neutral-900" | "neutral-100" }> = {
    blue: { card: "bg-blue-800 text-neutral-50", tools: "neutral-900", badge: "neutral-900" },
    navy: { card: "bg-neutral-900 text-neutral-50", tools: "blue-800", badge: "neutral-100" },
    indigo: { card: "bg-blue-700 text-neutral-50", tools: "neutral-900", badge: "neutral-900" },
};

export default function CardFormation({ diploma, detail, school, start, end, current, theme, courses, frameworks, tools = [] }: Formation) {
    const t = themes[theme];
    return (
        <li className={`formation-item ${current ? "is-current" : ""}`}>
            <article className={`formation-card rounded-lg ${t.card}`}>
                <div className="flex flex-wrap items-center justify-between gap-md">
                    <p className="formation-years p-highlight">
                        <span aria-hidden="true" className="inline-flex items-center gap-sm">
                            {start}
                            <ArrowRight size="1em" focusable={false} />
                            {end}
                        </span>
                        <span className="sr-only">De {start} à {end}</span>
                    </p>
                    {current && <Tag tone={t.badge}>en cours</Tag>}
                </div>

                <h3 className="formation-title">
                    <span className="h2 block">{school}</span>
                    <span className="sr-only">, </span>
                    <span className="formation-diploma">{diploma}</span>
                    {detail && <><span className="sr-only">, </span><span className="formation-detail p block">{detail}</span></>}
                </h3>

                <ul aria-label="Enseignements" className="formation-courses p">
                    {courses.map((course, i) => (
                        <li key={i}>{course}</li>
                    ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-sm">
                    <TagList label="Technologies" items={frameworks} tone="neutral-100" />
                    <TagList label="Outils" items={tools} tone={t.tools} />
                </div>
            </article>
        </li>
    );
}
