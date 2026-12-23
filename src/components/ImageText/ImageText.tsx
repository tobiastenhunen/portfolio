import "./ImageText.css"

type Props = {
    horizontal?: boolean,
    className?: string,
    children?: React.ReactNode,
}

export default function ImageText({horizontal = true, className = "", children}: Props) {
    const divClassName: string = horizontal ? "image-text horizontal" : "image-text" 
    return (
            <div className={`${divClassName} ${className}`}>
                {children}
            </div>
    )

}