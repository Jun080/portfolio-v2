export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-neutral-100 px-base py-xl border-t border-neutral-500">
            <div className="flex flex-wrap items-center justify-between gap-lg">
                <p className="button-text">© {new Date().getFullYear()} Morgane Dassonville</p>
                <a className="button-text underline text-neutral-50 inline-flex items-center min-h-[44px]" href="#contenu">
                    Retour en haut de page
                </a>
            </div>
        </footer>
    );
}
