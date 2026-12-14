import React, { useContext } from 'react'
import { userContext } from '../context/UserContext';
// import { UserContext } from '../context/UserContext'

function Dashboard() {
    const { user } = useContext(userContext)
    console.log("user ", user);
    if (!user) return <>User is not logged In</>

    return (
        <div>Dashboard

            <h1>Hello {user}!</h1>

        </div>
    )
}

export default Dashboard