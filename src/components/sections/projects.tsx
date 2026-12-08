import { useEffect, useRef } from "react";
import gsap from "gsap";
import CardProject from "../ui/card-projects";
import { projects } from "../../data/projects";
import { HORIZONTAL_PROJECTS, scrollToTarget } from "../../hooks/gsap";

export default function Projects() {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const track = trackRef.current;
        if (!wrapper || !track) return;

        const mm = gsap.matchMedia();
        mm.add(HORIZONTAL_PROJECTS, () => {
            const distance = () => track.scrollWidth - window.innerWidth;
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top top",
                    end: () => `+=${distance()}`,
                    scrub: true,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });
            tl.to(track, { x: () => -distance(), ease: "none" });

            const handleFocusIn = (e: FocusEvent) => {
                const card = (e.target as Element).closest<HTMLElement>("[data-project-card]");
                const st = tl.scrollTrigger;
                if (!card || !st) return;
                const offset = card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
                const progress = gsap.utils.clamp(0, 1, offset / distance());
                requestAnimationFrame(() => scrollToTarget(st.start + progress * (st.end - st.start), false));
            };
            track.addEventListener("focusin", handleFocusIn);

            return () => {
                track.removeEventListener("focusin", handleFocusIn);
            };
        });

        return () => mm.revert();
    }, []);

    return (
        <section id="projets" aria-labelledby="projets-titre" className="bg-blue-900 overflow-hidden">
            <div ref={wrapperRef} className="projects-wrapper relative">
                <h2 id="projets-titre" className="projects-title h1 uppercase text-blue-400 bg-blue-900">
                    Projets
                </h2>

                <ul ref={trackRef} className="projects-track">
                    {projects.map((project) => (
                        <CardProject key={project.slug} project={project} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
