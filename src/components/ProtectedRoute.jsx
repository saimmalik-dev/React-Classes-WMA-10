import React from 'react'
import Dashboard from '../admin-panel/Dashboard'
import { Navigate } from 'react-router';

// function ProtectedRoute(props) {
function ProtectedRoute({ children }) {
    const isLogin = true
    if (isLogin == false) return <Navigate to={"/"} />
    console.log("children", children);
    const isAdmin = true // if false then redirect to home page
    if (isAdmin == false) return <Navigate to={"/"} />

    return (
        children
        // <div>This is showing from protected route: <Dashboard /></div>
    )
}

export default ProtectedRoute