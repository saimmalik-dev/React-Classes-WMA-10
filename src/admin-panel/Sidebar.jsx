import React from 'react'
import { NavLink } from 'react-router'
import "../App.css"
function Sidebar() {
    return (
        <div>

            <ul>
                <li>
                    <NavLink to={"/admin"} end >
                        Dashboard
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/admin/products"} end>
                        Products
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/admin/settings"} end>
                        Settings
                    </NavLink></li>
            </ul>
            <button>
                Logout
            </button>
        </div>
    )
}

export default Sidebar