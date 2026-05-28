import "./AnimationWrapper.css"

export default function AnimationWrapper({ children }) {
    return (
        <>
            <div className="fadein">{ children}</div>
        </>
    )
}