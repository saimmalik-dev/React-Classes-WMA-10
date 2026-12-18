import React, { useContext } from 'react'
import { FaOpencart } from "react-icons/fa6";
import { ProductContext } from '../context/ProductContext';
function Card(props) {
    // console.log();

    const product = props.product

    const { cart, setCart } = useContext(ProductContext)
    console.log("cart", cart);

    const addToCart = (prod) => {
        console.log("prod", prod);

        // const newCart = cart
        // newCart.push(prod)
        // console.log("new cart", newCart);

        setCart(prod)
    }

    return (
        <div className='rounded-lg shadow-md w-[23%] '>
            <div>
                <img src={product.images[0].url} alt="" />
            </div>
            <div className='p-2 flex flex-col justify-between border border-red-500'>

                <div>
                    <h1 className='font-bold truncate'>{product.productName}</h1>
                    <p className='text-[10px]'>{product.description}</p>
                </div>
                <div>
                    <h2>${product.price}</h2>
                </div>

                <div>
                    <button className='flex gap-1 items-center px-4 py-1 border border-gray-600 rounded-md' onClick={() => addToCart(product)}><FaOpencart /> Add to Cart</button>
                </div>
            </div>

        </div>
    )
}

export default Card