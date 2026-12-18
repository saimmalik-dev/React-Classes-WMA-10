import React, { useEffect, useState } from 'react'
import Card from '../components/Card';

function Product() {
    const [products, setProducts] = useState([])


    useEffect(() => {
        fetch("https://fake.jsonmockapi.com/products?length=10", {
            "method": "GET",
            "headers": {
                "Content-Type": "application/json"
            }
        })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then(data => {
                console.log(data)
                setProducts(data)
            })
            .catch(error => console.error(error));
    }, [])

    return (
        <div>
            <h1>
                Product
            </h1>
            <div className='flex flex-wrap  border border-red-500 gap-4 '>
                {
                    products.length > 0 ? products.map((product) => {
                        return <Card product={product} />
                    }) : "Loadding..."
                }
            </div>


        </div>
    )
}

export default Product