import Tag, { TagList } from "./tag";

type CardColor = "neutral-500" | "blue-900" | "neutral-900" | "blue-800";

interface CardExperienceProps {
    company: string;
    role: string;
    date: string;
    badge: string;
    descriptionLines: React.ReactNode[];
    frameworks: string[];
    tools?: string[];
    colorCard?: CardColor;
    className?: string;
}

export default function CardExperience({
    company,
    role,
    date,
    badge,
    descriptionLines,
    frameworks,
    tools = [],
    colorCard = "neutral-500",
    className = "",
}: CardExperienceProps) {
    const isLight = colorCard === "neutral-500";

    return (
        <article className={`flex flex-col ${className}`}>
            <h3 className={`experience-title uppercase text-${colorCard}`}>{company}</h3>
            <div className="relative rounded-lg overflow-hidden">
                <div className={`bg-${colorCard} flex flex-col p-base gap-base`}>
                    <div className="flex flex-col gap-lg">
                        <div className="flex flex-wrap items-center justify-between gap-md">
                            <p className="h3 text-blue-100">{role}</p>
                            <Tag tone={isLight ? "blue-800" : "neutral-100"}>{badge}</Tag>
                        </div>
                        <p className="p-highlight text-blue-100">{date}</p>
                    </div>
                    <div className="flex flex-col gap-xxxl">
                        <ul className="text-neutral-100 flex flex-col gap-xl">
                            {descriptionLines.map((line, index) => (
                                <li key={`line-${index}`}>{line}</li>
                            ))}
                        </ul>
                        <div className="flex flex-wrap gap-sm">
                            <TagList label="Technologies" items={frameworks} tone="neutral-100" />
                            <TagList label="Outils" items={tools} tone={isLight ? "blue-800" : "neutral-900"} />
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}
