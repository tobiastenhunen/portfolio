import Banner from "../../components/Banner/Banner";
import ProjectTile from "../../components/ProjectTile/ProjectTile";
import "./WebProjects.css"

// Project images
import bakkieBewust from "../../assets/project-showcases/bakkie-bewust.webp"
import bauhaus from "../../assets/project-showcases/bauhaus.webp"
import nature from "../../assets/project-showcases/nature.webp"
import ImageText from "../../components/ImageText/ImageText";

import dawShowcase from "../../assets/project-showcases/daw.webp"
import natureShowcase from "../../assets/project-showcases/nature.webp"
import { Link } from "react-router-dom";

export default function WebProjects() {
    return (
        <>
            <Banner text="Mijn Websites" />
            <section className="web-projects-container">
                <ImageText horizontal={true}>
                    <img src={dawShowcase} />
                    <div className="vertical-text-container">
                        <h3>Mini Browser DAW</h3>
                        <p>Een simpele 'digital audio workstation' gemaakt voor snelle schetsen.</p>
                        <p>Neem snel je muzikale ideeën op, en exporteer ze.</p>
                        <a href="https://daw.tobiastenhunen.com/" target="_blank"><button className="image-text-view-button">Bekijk &#8599;</button></a>
                    </div>
                </ImageText>
                <ImageText horizontal={true}>
                    <div className="vertical-text-container">
                        <h3>Natuur</h3>
                        <p>Een website over natuur, gemaakt als schoolopdracht.</p>
                        <p>Ik heb hier nieuwe dingen geprobeert, zoals een hero met een video als achtergrond.</p>
                        <p>
                            Ook heeft de site onderaan een Javascript effect die de bubbels laat bewegen
                            en ze van de borders af laat kaatsen.
                        </p>
                        <a href="https://nature.tobiastenhunen.com/" target="_blank"><button className="image-text-view-button">Bekijk &#8599;</button></a>
                    </div>
                    <img src={natureShowcase} />
                </ImageText>
            </section>
        </>
    )
}