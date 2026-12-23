import "./ImageText.css"

type Props = {
    horizontal: Boolean,
    children?: React.ReactNode,
}

export default function ImageText({horizontal = true, children}: Props) {
    const divClassName: string = horizontal ? "image-text horizontal" : "image-text" 
    return (
            <div className={divClassName}>
                {children}
            </div>
    )

}