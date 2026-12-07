import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import ScrollTrigger from "gsap/ScrollTrigger";
import { focusTarget, scrollToTarget } from "./gsap";

export function usePageTitle(title: string) {
    useEffect(() => {
        document.title = title;
    }, [title]);
}

export function useRouteChange() {
    const { pathname, hash } = useLocation();
    const previousPath = useRef<string | null>(null);

    useEffect(() => {
        const pageChanged = previousPath.current !== null && previousPath.current !== pathname;
        previousPath.current = pathname;

        const frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            const anchor = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
            if (anchor) {
                focusTarget(anchor);
                requestAnimationFrame(() => scrollToTarget(anchor, false));
            } else if (pageChanged) {
                scrollToTarget(0, false);
                const heading = document.querySelector<HTMLElement>("main h1");
                if (heading) focusTarget(heading);
            }
        });
        return () => cancelAnimationFrame(frame);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);
}
