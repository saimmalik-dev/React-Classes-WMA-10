import React, { useEffect, useState } from 'react'
import { useParams, useLocation } from 'react-router';
import { products } from '../data';

function ProductDetailPage() {
  const params = useParams() // fetch the dynamic params (id) from the url
  console.log("Params", params);
  const productId = params['id']
  console.log("productId", productId);


  let location = useLocation();
  console.log("location", location);


  const [product, setProduct] = useState(null)
  const fetchDetails = () => {
    const filteredProduct = products.find((item) => item.id == productId)
    console.log("filteredProduct", filteredProduct);
    setProduct(filteredProduct)
  }

  useEffect(() => {
    fetchDetails()
  }, [])

  return (
    <div>ProductDetailPage
      {product && <div>
        <h1>{product.title}</h1>
        <h4>{product.price}</h4>

      </div>}

    </div>
  )
}

export default ProductDetailPage