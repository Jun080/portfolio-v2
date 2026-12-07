import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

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
    const [open, setOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setOpen(false);
            buttonRef.current?.focus();
        };
        let lastScrollY = window.scrollY;
        const onScroll = () => {
            if (window.scrollY > lastScrollY) setOpen(false);
            lastScrollY = window.scrollY;
        };
        const desktop = window.matchMedia("(min-width: 1024px)");
        const onChange = () => desktop.matches && setOpen(false);
        document.addEventListener("keydown", onKeyDown);
        window.addEventListener("scroll", onScroll, { passive: true });
        desktop.addEventListener("change", onChange);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("scroll", onScroll);
            desktop.removeEventListener("change", onChange);
        };
    }, [open]);

    const close = () => setOpen(false);

    return (
        <header className="w-full bg-neutral-100 header-visible">
            <nav aria-label="Navigation principale" className="flex flex-col items-end lg:block px-base py-lg md:py-xxxl">
                <button
                    ref={buttonRef}
                    type="button"
                    className="menu-toggle inline-flex lg:hidden"
                    aria-expanded={open}
                    aria-controls="menu-principal"
                    onClick={() => setOpen((o) => !o)}
                >
                    {open ? <X aria-hidden focusable={false} size={28} /> : <Menu aria-hidden focusable={false} size={28} />}
                    <span className="p-highlight uppercase">Menu</span>
                </button>
                <ul
                    id="menu-principal"
                    className={`${open ? "flex" : "hidden"} lg:flex flex-col items-end text-right lg:text-left lg:flex-row lg:flex-wrap lg:items-center gap-xl lg:gap-x-xxxl lg:gap-y-sm mt-xl lg:mt-0 text-neutral-900`}
                >
                    {links.map(({ href, label }) => (
                        <li key={href}>
                            {onHome ? (
                                <a className="nav-link p-highlight uppercase text-neutral-900" href={href} onClick={close}>
                                    {label}
                                </a>
                            ) : (
                                <Link className="nav-link p-highlight uppercase text-neutral-900" to={`/${href}`} onClick={close}>
                                    {label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
