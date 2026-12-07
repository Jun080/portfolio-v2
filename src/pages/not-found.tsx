import { usePageTitle } from "../hooks/use-page";
import { LinkButton } from "../components/ui/button";

export default function NotFound() {
    usePageTitle("Page introuvable - Morgane Dassonville");
    return (
        <section aria-labelledby="introuvable-titre" className="px-base pt-[max(var(--space-double-base),12rem)] pb-double_base">
            <h1 id="introuvable-titre" className="text-blue-800">Page introuvable</h1>
            <p className="text-neutral-700 mt-xxl max-w-[60ch]">
                Cette page n’existe pas ou a été déplacée.
            </p>
            <LinkButton href="/" color="blue-800" arrow="right" className="mt-xxl">
                Retour à l’accueil
            </LinkButton>
        </section>
    );
}
