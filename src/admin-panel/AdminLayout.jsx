import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from "react-router";


function AdminLayout() {
    return (
        <div className='flex'>
            <div className='flex-1 border border-red-500'>
                <Sidebar />
            </div>

            <div className="ml-4 flex-3 border border-green-500">
                <Outlet />
            </div>
        </div>
    )
}

export default AdminLayout