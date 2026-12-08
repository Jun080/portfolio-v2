import type { RefObject } from "react";
import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollSmoother from "gsap/ScrollSmoother";
import ScrollToPlugin from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const HORIZONTAL_PROJECTS = `${MOTION_OK} and (min-width: 1024px)`;

const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToTarget(target: Element | number, smooth = !prefersReducedMotion()) {
    const smoother = ScrollSmoother.get();
    if (smoother) {
        if (typeof target === "number") {
            smoother.scrollTo(target, smooth);
        } else {
            const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
            smoother.scrollTo(smoother.scrollTop() + target.getBoundingClientRect().top - margin, smooth);
        }
    } else if (typeof target === "number") {
        window.scrollTo({ top: target });
    } else {
        target.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    }
}

export function focusTarget(target: HTMLElement) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
}

// smooth scroll et scroll vers les ancres
export function useScrollSmooth() {
    useLayoutEffect(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            const smoother = ScrollSmoother.create({
                wrapper: "#smooth-wrapper",
                content: "#smooth-content",
                smooth: 1.3,
                effects: true,
            });
            return () => smoother.kill();
        });
        return () => mm.revert();
    }, []);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const anchor = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
            const id = anchor?.getAttribute("href")?.slice(1);
            const target = id ? document.getElementById(id) : null;
            if (!target) return;

            e.preventDefault();

            focusTarget(target);
            requestAnimationFrame(() => scrollToTarget(target));
            history.pushState(null, "", `#${id}`);
        };

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);
}

// animation du header sauf sur la section projets
export function useHeaderVisibility() {
    useEffect(() => {
        const header = document.querySelector("header");
        if (!header) return;

        let lastScrollY = window.scrollY;
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            header.classList.toggle("header-visible", currentScrollY < 10 || currentScrollY < lastScrollY);
            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
}

// stack des cards expériences
export function useStickyCardsAnimation(container: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const mm = gsap.matchMedia();
        mm.add({ motion: MOTION_OK, desktop: "(min-width: 1024px)" }, (context) => {
            const { desktop } = context.conditions as { desktop: boolean };
            if (!(context.conditions as { motion: boolean }).motion) return;
            container.current?.querySelectorAll<HTMLElement>(".card-wrapper").forEach((wrapper) => {
                const card = wrapper.querySelector(".card");
                if (!card) return;
                gsap.timeline({
                    scrollTrigger: {
                        trigger: wrapper,
                        start: desktop ? "top 50px" : "center center",
                        end: desktop ? "center top" : "bottom top",
                        scrub: true,
                    },
                })
                    .set(card, { scale: 1 })
                    .to(card, { scale: 0.6, ease: "none" }, 0.01);
            });
        });
        return () => mm.revert();
    }, [container]);
}
