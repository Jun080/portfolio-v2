import { usePageTitle } from "../hooks/use-page";
import About from "../components/sections/about";
import Projects from "../components/sections/projects";
import Experiences from "../components/sections/experiences";
import Formations from "../components/sections/formations";
import Skills from "../components/sections/skills";
import Contact from "../components/sections/contact";

export default function Home() {
    usePageTitle("Morgane Dassonville - Développeuse front-end");
    return (
        <>
            <About />
            <Projects />
            <Experiences />
            <Formations />
            <Skills />
            <Contact />
        </>
    );
}
