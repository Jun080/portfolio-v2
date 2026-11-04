import { useEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./button";

type CardColor = "neutral-500" | "blue-900" | "neutral-900" | "blue-800";

interface CardExperienceProps {
    company: string;
    role: string;
    date: string;
    badge: string;
    descriptionLines: string[];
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
    tools,
    colorCard = "neutral-500",
    className = "",
}: CardExperienceProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardTextRef = useRef<HTMLDivElement>(null);

    return (
        <div className={`flex flex-col ${className}`}>
            <h3 className={`experience-title -mb-xxxl uppercase text-${colorCard}`}>{company}</h3>
            <div
                ref={containerRef}
                className="relative rounded-lg overflow-hidden"
            >
                <div
                    ref={cardTextRef}
                    className={`bg-${colorCard} flex flex-col p-base gap-lg`}
                >
                    <div className="flex flex-col gap-lg">
                        <div className="flex items-center justify-between">
                            <p className="h3 text-blue-100">{role}</p>
                                <Button color={colorCard === "neutral-500" ? "blue-800" : "neutral-100"} arrow="none" as="p">{badge}</Button>
                        </div>
                        <p className="p-highlight text-blue-100">{date}</p>
                    </div>
                    <ul className="text-neutral-100 flex flex-col gap-xl mt-base mb-xxxl">
                        {descriptionLines.map((line, index) => (
                            <li key={`line-${index}`} dangerouslySetInnerHTML={{ __html: line }}></li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap gap-sm">
                        {frameworks.map((framework, index) => (
                            <Button
                                key={`framework-${index}`}
                                color="neutral-100"
                                as="p"
                            >
                                {framework}
                            </Button>
                        ))}
                        {tools && tools.map((tool, index) => (
                            <Button
                                key={`tool-${index}`}
                                color={colorCard === "neutral-500" ? "blue-800" : "neutral-900"}
                                as="p"
                            >
                                {tool}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}