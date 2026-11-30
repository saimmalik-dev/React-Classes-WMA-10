import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';
import { products } from '../data';

function ProductDetailPage() {
  const params = useParams()
  console.log("Params", params);
  const productId = params['product-id']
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