import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CardProject from "../ui/card-projects";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const wrapper = wrapperRef.current;
        const scrollContainer = scrollContainerRef.current;

        if (!section || !wrapper || !scrollContainer) return;

        const timer = setTimeout(() => {
            const scrollWidth = scrollContainer.offsetWidth - window.innerWidth;        

            const tl = gsap.to(scrollContainer, {
                x: -scrollWidth,
                ease: "none",
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top top",
                    end: () => `+=${scrollWidth}`,
                    scrub: 1.5,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    markers: false,
                },
            });

            return () => {
                tl.scrollTrigger?.kill();
                tl.kill();
            };
        }, 100);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    return (
        <section ref={sectionRef} id="projets" className="bg-blue-900 overflow-hidden">
            <div ref={wrapperRef} className="relative h-screen overflow-x-clip">
                <h2 
                    className="h1 text-blue-400 h-screen fixed text-end z-20 bg-blue-900 pr-half" 
                    style={{ writingMode: 'sideways-lr' }}
                >
                    PROJETS
                </h2>
                
                <div 
                    ref={scrollContainerRef}
                    className="inline-flex items-center h-screen gap-xxl px-double_base"
                    >
                    <CardProject
                        number="01"
                        title="Archipel ACNH"
                        image="/img/projets/archipel-acnh.png"
                        description="<strong>Archipel ACNH</strong> est un espace dédié aux fans d'Animal Crossing qui souhaitent partager leurs expériences insulaires, leurs créations et leurs découvertes sur les villageois, la décoration et la faune du jeu."
                        frameworks={["REACT", "NODE.JS", "EXPRESS.JS", "TAILWIND"]}
                        tools={["MONGODB", "DOCKER"]}
                        linkProjects="https://acnh-blog-1.onrender.com/"
                    />
                    <CardProject
                        number="02"
                        title="PlanIt"
                        image="/img/projets/planit.png"
                        description="<strong>PlanIt</strong> est une application de planification de voyage permettant de construire, organiser et personnaliser son itinéraire en Europe, avec des suggestions intelligentes pour inspirer chaque étape."
                        frameworks={["HTML", "CSS", "JAVASCRIPT"]}
                        linkProjects="https://planit-peach-sigma.vercel.app/"
                    />
                    <CardProject
                        number="03"
                        title="Meetup"
                        image="/img/projets/meetup.png"
                        description="<strong>Meetup</strong> est un plateforme de gestion et d’organisation d’événements communautaires permettant de créer, planifier et coordonner facilement des rencontres et activités, dans une interface simple et collaborative."
                        frameworks={["JAVASCRIPT", "CSS"]}
                        tools={["SUPABASE"]}
                        linkProjects="https://pec2-psi.vercel.app/"
                    />
                    <CardProject
                        number="04"
                        title="AmongUs"
                        image="/img/projets/amongus.png"
                        description="<strong>AmongUs</strong> est un jeu RPG où vous incarnez un membre de l'équipage d'un vaisseau spatial. Identifiez et éliminez les imposteurs tout en accomplissant des quêtes pour découvrir de nouveaux indices."
                        frameworks={["HTML", "CSS", "JAVASCRIPT"]}
                        linkProjects="https://jun080.github.io/AmongUs/menu.html"
                    />
                </div>
            </div>
        </section>
    );
}