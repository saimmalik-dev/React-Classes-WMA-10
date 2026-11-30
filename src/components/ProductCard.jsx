import React from 'react'
import Button from './Button';
import { useNavigate } from 'react-router';

// function ProductCard(props) { //directly getting props object
function ProductCard({ product }) { // product -> prop

    const navigate = useNavigate()
    console.log("product", product);
    const addToCart = () => {
        console.log("product");
    }

    return (
        <div>
            <div>
                <img src={product.image} alt="" />
            </div>
            <div>
                {/* <h6>{product.sale}</h6> */}
                <h1>{product.title}</h1>
                <h4>{product.price}</h4>
                <span>
                    {product.description}
                </span>
            </div>
            <div>
                <Button onClick={addToCart} btnText="Add to Cart" />
                <button onClick={() => navigate(`/products/${product.id}`)}>Goto Detail</button>
            </div>

        </div>
    )
}

export default ProductCard