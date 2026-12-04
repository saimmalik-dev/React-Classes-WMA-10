import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data';
import { useSearchParams, useLocation } from 'react-router';


function ProductPage() {


    const [loading, setloading] = useState(true)
    const [searchParams, setSearchParams] = useSearchParams()


    let location = useLocation();
    console.log("location", location.pathname);

    console.log("searchParams",);
    console.log("searchParams", searchParams.get("id"));
    console.log("searchParams", searchParams.get("name"));

    const [id, setId] = useState(searchParams.get("id") || "")
    const [name, setName] = useState(searchParams.get("name") || "")


    const [filter, setFilter] = useState("")
    const [productss, setProductss] = useState([])
    const fetchDetails = () => {
        if (searchParams.get("id") || searchParams.get("name")) {
            console.log(id, name);

            const filteredProduct = products.filter((item) => item.id == id || item.title == name)
            console.log("filteredProduct", filteredProduct);
            setProductss(filteredProduct)
        } else {
            setProductss(products)
        }
    }

    useEffect(() => {
        fetchDetails()

    }, [filter])


    const AddFilter = () => {
        setFilter({ id, name })
        // query parameter key=value 
        // location.pathname = `/products?id=${id}&name=${name}`
        setSearchParams({ id: id, name: name })
    }


    setTimeout(() => {
        setloading(false)
    }, 2000);

    return (
        <div>
            <h1>
                This is Products Page
            </h1>
            <div>
                <ul>
                    <li>
                        ID : <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Enter Product ID" />
                    </li>
                    <li>
                        Name : <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Product Name" />
                    </li>
                    <li>
                        button : <button onClick={() => AddFilter()}>Search</button>
                    </li>
                </ul>
            </div>
            {/* here is the jsx */}
            {
                // here i can write js
                loading ? "Loading...." : // conditional rendering
                    productss.map((item, index) => {
                        return (
                            <ProductCard product={item} /> // product -> prop name, item -> prop value
                        )
                    })
            }

        </div>
    )
}

export default ProductPage