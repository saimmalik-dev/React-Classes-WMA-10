import React from 'react'
import { useNavigate } from 'react-router'

function Login() {
    const navigate = useNavigate()

    const gotoAdminPanel = () => {
        navigate("/admin")
    }
    return (
        <div>Login

            <button onClick={gotoAdminPanel}>
                GOTO AdMN PANEL
            </button>
        </div>
    )
}

export default Login