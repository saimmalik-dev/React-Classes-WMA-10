import React, { useContext } from 'react'
import { NavLink } from 'react-router'
import { ProductContext } from '../context/ProductContext'

function Navbar() {
    const { cart } = useContext(ProductContext)
    console.log("cart", cart);
    console.log("cart", cart);

    return (
        <div className='flex justify-between items-center bg-gray-600 px-4 py-2 text-white rounded-b-lg'>
            <div>
                <h1 className=''>
                    Shopping Cart.
                </h1>
            </div>

            <div className='flex'>
                <ul className='flex gap-2'>
                    <li>
                        <NavLink to={"/"}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/about"}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/product"}>
                            Product
                        </NavLink>
                    </li>
                </ul>

            </div>

            <div className='flex items-center gap-4'>
                <div>
                    Cart Item: {cart?.length}
                    {/* ?. optional chaining */}
                </div>

                <button className='bg-white text-gray-600 px-4 py-2 rounded-sm'>
                    Goto Cart
                </button>
            </div>

        </div>
    )
}

export default Navbar