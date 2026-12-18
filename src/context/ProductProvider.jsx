import React, { useState } from 'react'
import { ProductContext } from './ProductContext'

function ProductProvider({ children }) {
    const [cart, setCart] = useState([])

    // const obj = {
    //     cart: cart,
    //     setCart: setCart,
    // }
    const setCartState = (prod) => {
        setCart((prev) => [...prev, prod])
    }

    return (
        <ProductContext.Provider value={{ cart, setCart: setCartState }}>{children}</ProductContext.Provider>
    )
}

export default ProductProvider