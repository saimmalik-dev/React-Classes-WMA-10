import { useState } from "react"
import { userContext } from "./UserContext"

const UserProviderComp = ({ children }) => {
    const [user, setUser] = useState(null)
    // const UserContext = 
    const contextObj = {
        user: user, // yahan pr milygi value
        setUser: setUser // yahan pr milega function, jo value ko update karega
    }
    return <userContext.Provider
        value={contextObj}    >
        {children}
    </userContext.Provider >
}

export default UserProviderComp


// 1. it wraps around all child components and provides them access to the user context.