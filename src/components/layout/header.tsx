import { Link, useLocation } from "react-router";
import darkModeIcon from "../../assets/dark-mode.svg";
import Button from "../ui/button";

const links = [
    { href: "#apropos", label: "À propos" },
    { href: "#projets", label: "Projets" },
    { href: "#experience", label: "Expériences" },
    { href: "#formation", label: "Formation" },
    { href: "#competences", label: "Compétences" },
    { href: "#contact", label: "Contact" },
];

export default function Header() {
    const onHome = useLocation().pathname === "/";
    const handleLanguageChange = () => {
        // Logique pour changer la langue
    };

    const handleDarkMode = () => {
        // Logique pour activer/désactiver le mode sombre
    };

    return (
        <header className="w-full bg-neutral-100 header-visible">
            <div className="flex flex-wrap h-full items-center justify-between gap-lg px-base py-lg md:py-xxxl">
                <nav aria-label="Navigation principale">
                    <ul className="flex flex-wrap items-center gap-x-xl gap-y-sm md:gap-x-xxxl text-neutral-900">
                        {links.map(({ href, label }) => (
                            <li key={href}>
                                {onHome ? (
                                    <a className="nav-link p-highlight uppercase text-neutral-900" href={href}>
                                        {label}
                                    </a>
                                ) : (
                                    <Link className="nav-link p-highlight uppercase text-neutral-900" to={`/${href}`}>
                                        {label}
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="flex items-center gap-xxl">
                    <Button color="text" typo="p-highlight" lang="en" onClick={handleLanguageChange}>
                        EN<span className="sr-only"> – English version</span>
                    </Button>
                    <Button color="text" aria-label="Activer le mode sombre" onClick={handleDarkMode}>
                        <img alt="" className="h-5 w-5" src={darkModeIcon} />
                    </Button>
                </div>
            </div>
        </header>
    );
}
