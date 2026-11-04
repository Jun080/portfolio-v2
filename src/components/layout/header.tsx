import darkModeIcon from "../../assets/dark-mode.svg";
import Button from "../ui/button";

export default function Header() {
    const handleLanguageChange = () => {
        // Logique pour changer la langue
    };

    const handleDarkMode = () => {
        // Logique pour activer/désactiver le mode sombre
    };

    return (
        <header className="w-full bg-neutral-100 header-visible">
            <div className="flex h-full items-center justify-between p-base py-xxxl">
                <nav aria-label="Navigation principale">
                    <ul className="flex items-center gap-xxxl text-neutral-900">
                        <li>
                            <a className="p-highlight text-neutral-900" href="#apropos">
                                A PROPOS
                            </a>
                        </li>
                        <li>
                            <a className="p-highlight text-neutral-900" href="#projets">
                                PROJETS
                            </a>
                        </li>
                        <li>
                            <a className="p-highlight text-neutral-900" href="#experience">
                                EXPERIENCE
                            </a>
                        </li>
                        <li>
                            <a className="p-highlight text-neutral-900" href="#contact">
                                CONTACT
                            </a>
                        </li>
                    </ul>
                </nav>
                <div className="flex items-center gap-xxl">
                    <Button color="text" arrow="none" typo="p-highlight" onClick={handleLanguageChange}>EN</Button>
                    <Button color="text" arrow="none" onClick={handleDarkMode}>
                        <img alt="" className="h-5 w-5" src={darkModeIcon} />
                    </Button>
                </div>
            </div>
        </header>
    );
}