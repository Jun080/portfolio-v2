import { useEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./button";

interface CardFormationProps {
    number: string;
    title: string;
    image: string;
    description: string;
    frameworks: string[];
    tools?: string[];
    linkProjects: string;
}

export default function CardFormation({
    number,
    title,
    image,
    description,
    frameworks,
    tools,
    linkProjects,
}: CardFormationProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardTextRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const cardText = cardTextRef.current;

        if (!container || !cardText) return;

        const TL = gsap.timeline({ paused: true });

        TL.to(cardText, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
        });

        const handleMouseEnter = () => TL.play();
        const handleMouseLeave = () => TL.reverse();

        container.addEventListener("mouseenter", handleMouseEnter);
        container.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            container.removeEventListener("mouseenter", handleMouseEnter);
            container.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <div className="flex flex-col gap-xxl flex-shrink-0 w-[940px]">
            <h3 className="text-neutral-100 h2">
                <span className="p">{number}.</span> {title}
            </h3>

            <div
                ref={containerRef}
                className="relative aspect-video rounded-lg overflow-hidden cursor-pointer"
            >
                <a href={linkProjects} target="_blank" rel="noopener noreferrer">
                    <div
                        ref={cardTextRef}
                        className="absolute top-0 left-0 w-full h-full bg-blue-200 flex flex-col justify-between p-base opacity-0"
                    >
                        <p 
                            className="text-blue-900"
                            dangerouslySetInnerHTML={{ __html: description }}
                        />

                        <div className="flex flex-wrap gap-sm">
                            {frameworks.map((framework, index) => (
                                <Button
                                    key={`framework-${index}`}
                                    color="blue-800"
                                    as="p"
                                >
                                    {framework}
                                </Button>
                            ))}
                            {tools && tools.map((tool, index) => (
                                <Button
                                    key={`tool-${index}`}
                                    color="neutral-900"
                                    as="p"
                                >
                                    {tool}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                </a>
            </div>
        </div>
    );
}