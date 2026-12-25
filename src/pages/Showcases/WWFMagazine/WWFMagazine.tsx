import "./WWFMagazine.css"
import { useState } from "react"

import spread1 from "../../../assets/project-showcases/magazine/spread.webp"
import spread2 from "../../../assets/project-showcases/magazine/spread2.webp"
import spread3 from "../../../assets/project-showcases/magazine/spread3.webp"
import spread4 from "../../../assets/project-showcases/magazine/spread4.webp"
import spread5 from "../../../assets/project-showcases/magazine/spread5.webp"

const spreads = [
    spread1,
    spread2,
    spread3,
    spread4,
    spread5,
]

export default function WWFMagazine() {
    const [imageIndex, setImageIndex] = useState(0)

    return <article className="magazine-container">
        <img src={spreads[imageIndex]}></img>
        <div className="slide-arrows">
            <button
                className="arrow"
                disabled={imageIndex === 0}
                onClick={() => setImageIndex(imageIndex - 1)}
            />
            <button 
                className="arrow"
                disabled={imageIndex === spreads.length - 1}
                onClick={() => setImageIndex(imageIndex + 1)}
            />
        </div>
    </article>
}