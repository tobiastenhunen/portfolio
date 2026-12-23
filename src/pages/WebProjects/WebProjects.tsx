import Banner from "../../components/Banner/Banner";
import "./WebProjects.css"

import dawShowcase from "../../assets/project-showcases/daw.webp"
import natureShowcase from "../../assets/project-showcases/nature.webp"
import bauhausShowcase from "../../assets/project-showcases/bauhaus.webp"
import ProjectShowcase from "../../components/ProjectShowcase/ProjectShowcase";

export default function WebProjects() {
    return (
        <>
            <Banner text="Mijn Websites" />
            <section className="web-projects-container">
                <ProjectShowcase
                    title="Mini Browser DAW"
                    imageUrl={dawShowcase}
                    mirrored={false}
                    href="https://daw.tobiastenhunen.com/"
                >
                    <p>Een simpele 'digital audio workstation' gemaakt voor snelle schetsen.</p>
                    <p>Neem snel je muzikale ideeën op, en exporteer ze.</p>
                </ProjectShowcase>
                <ProjectShowcase
                    title="Natuur"
                    imageUrl={natureShowcase}
                    mirrored={true}
                    href="https://nature.tobiastenhunen.com/"
                >
                    <p>Een website over natuur, gemaakt als schoolopdracht.</p>
                    <p>Ik heb hier nieuwe dingen geprobeert, zoals een hero met een video als achtergrond.</p>
                    <p>
                        Ook heeft de site onderaan een Javascript effect die de bubbels laat bewegen
                        en ze van de borders af laat kaatsen.
                    </p>
                </ProjectShowcase>
                <ProjectShowcase
                    title="Bauhaus"
                    imageUrl={bauhausShowcase}
                    href="https://bauhaus.tobiastenhunen.com"
                >
                    <p>Een site met een parallax effect.</p>
                </ProjectShowcase>
            </section>
        </>
    )
}