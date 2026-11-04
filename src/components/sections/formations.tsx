import CardFormation from "../ui/card-formation";
export default function Formations({
}) {
    return (
        <section id="formation" className="w-full bg-blue-200 relative overflow-hidden p-base">
            <h2 className="h1 text-blue-400 h-fit">FORMATION</h2>
            <div className="flex flex-col p-texte text-neutral-700 mt-0">
                <p>Mes études m’ont permis de poser des <strong>bases solides</strong> et d’explorer <strong>différentes facettes</strong> du développement web.</p>
                <p>J’y ai appris à <strong>structurer un projet</strong>, à comprendre ce qui se passe derrière une interface et à coder de manière <strong>plus propre</strong> et <strong>réfléchie</strong>.</p>
                <p>Au fil des années, j’ai gagné en <strong>maturité technique</strong>. Je suis passée des fondamentaux du web à des sujets <strong>plus avancés</strong>, avec une <strong>meilleure compréhension</strong> du métier de <strong>développeur front-end</strong>.</p>
            </div>
            <div id="cards-formation" className="flex flex-col gap-double_base px-base">
            </div>
        </section>
    );
}