import Banner from "../../components/Banner/Banner"
import ProjectShowcase from "../../components/ProjectShowcase/ProjectShowcase"
import "./DesignProjects.css"

import magazineShowcase from "../../assets/project-showcases/magazine/mockup.webp"

export default function DesignProjects() {
    return (
        <>
            <Banner text="Mijn Designs"></Banner>
            <ProjectShowcase
                title="WWF Magazine"
                imageUrl={magazineShowcase}
                href="/design/wwf-magazine"
            >
                <p>
                    Een magazine in de stijl van WWF.
                </p>
            </ProjectShowcase>
        </>
    )
}
