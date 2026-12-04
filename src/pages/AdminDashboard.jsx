import React, { useEffect } from 'react'
import Login from './Login'
import { useNavigate } from 'react-router'

function AdminDashboard() {

  // console.log("isLogin");

  const navigate = useNavigate()
  useEffect(() => {
    const isLogin = JSON.parse(localStorage.getItem("isLogin")) // true, false
    console.log("isLogin", isLogin);

    if (isLogin == false) {
      return navigate("/login")
    }

  }, [])



  return (
    <div>AdminDashboard</div>
  )
}

export default AdminDashboard