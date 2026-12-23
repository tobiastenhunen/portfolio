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
    return (
        <ImageText horizontal className={mirrored ? "mirrored": ""}>
            <img src={imageUrl} />
            <div className={
                `vertical-text-container appear-animation appear-stay ${mirrored ? "appear-right" : ""}`
                }>
                <h3>{title}</h3>
                {children}
                <a href={href} target="_blank"><button className="image-text-view-button">Bekijk &#8599;</button></a>
            </div>
        </ImageText>
    )

}