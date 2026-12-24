import { Link } from "react-router-dom"
import ImageText from "../ImageText/ImageText"
import "./ProjectShowcase.css"

type Props = {
    title: string,
    imageUrl: string,
    href: string,
    mirrored?: boolean
    children?: React.ReactNode,
}

export default function ProjectShowcase({title, imageUrl, href, mirrored = false, children}: Props) {
    const button = href.startsWith("/") ? (
        <Link to={href} target="_blank"><button className="image-text-view-button">Bekijk &#8599;</button></Link>
    ) :
    (
        <a href={href} target="_blank"><button className="image-text-view-button">Bekijk &#8599;</button></a>
    )

    return (
        <ImageText horizontal className={mirrored ? "mirrored": ""}>
            <img className="project-showcase-img" src={imageUrl} />
            <div className={
                `vertical-text-container appear-animation appear-stay ${mirrored ? "appear-right" : ""}`
                }>
                <h3>{title}</h3>
                {children}
                {button}
            </div>
        </ImageText>
    )

}