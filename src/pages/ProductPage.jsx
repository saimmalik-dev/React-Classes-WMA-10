import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data';


function ProductPage() {


    const [loading, setloading] = useState(true)

    setTimeout(() => {
        setloading(false)
    }, 5000);

    return (
        <div>
            <h1>
                This is Products Page
            </h1>

            {/* here is the jsx */}
            {
                // here i can write js
                loading ? "Loading...." : // conditional rendering
                    products.map((item, index) => {
                        return (
                            <ProductCard product={item} /> // product -> prop name, item -> prop value
                        )
                    })
            }

        </div>
    )
}

export default ProductPage