import React, { useEffect } from 'react'
import { useNavigate } from 'react-router';

function ProtectedRoute({ children }) { //dashbpard


    const navigate = useNavigate()
    useEffect(() => {
        const isLogin = JSON.parse(localStorage.getItem("isLogin")) // true, false
        console.log("isLogin", isLogin);

        if (isLogin == false) {
            return navigate("/login")
        }

    }, [])


    return (
        children //dashboard
    )
}

export default ProtectedRoute