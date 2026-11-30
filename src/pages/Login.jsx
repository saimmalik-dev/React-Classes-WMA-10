import React from 'react'
import { useNavigate } from 'react-router'

function Login() {

    // hook -> useNavigate
    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault()
        console.log('login')
        navigate('/admin/123123213')
    }

    return (
        <div>
            <form action="">
                <label htmlFor="email">email</label>
                <input type="text" name="" id="" placeholder="Enter your email" />
                <br />
                <label htmlFor="email">password</label>
                <input type="text" name="" id="" placeholder="Enter your password" />   <br />
                <button onClick={handleLogin}>
                    Login
                </button>
            </form>
        </div>
    )
}

export default Login