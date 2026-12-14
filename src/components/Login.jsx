import React, { useContext, useState } from 'react'
import { userContext } from '../context/UserContext'

function Login() {
    const [name, setName] = useState("")
    const { user, setUser } = useContext(userContext)
    console.log("user", user);
    console.log("user", setUser);

    function submit() {
        setUser(name)
    }
    return (
        <div>
            <input type="text" name="" id="" value={name} onChange={(e) => setName(e.target.value)} />
            <button onClick={submit}>Submit</button>
        </div>
    )
}

export default Login