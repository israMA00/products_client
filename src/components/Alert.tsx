import type { ReactNode } from "react"

const Alert = ({children}: {children: ReactNode}) => {
    return(
        <>
            <p className="w-full p-2 bg-red-500 text-white font-bold">{children}</p>
        </>
    )
}

export default Alert