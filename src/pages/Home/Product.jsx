import { useState } from "react"
import { FormatMoney } from "../../utilis/money"
import axios from "axios"

export function Product({ loadCart, product }) {
    const [quantity, setQuantity] = useState(1)
    const [itemAdded,setItemAdded] = useState(false)

    const addCart = async () => {
        await axios.post('/api/cart-items', {
            productId: product.id,
            quantity
        })
        await loadCart()

        //added message
        setItemAdded(true) 
        setTimeout(()=>{
         setItemAdded(false)
        },2000)
    }

    
    const selectedQuanity = (event) => {
        // console.log(event.target.value)
        const selectedQuantity = Number(event.target.value)
        setQuantity(selectedQuantity)
    }

    return (
        <div className="product-container">

            <div className="product-image-container">
                <img className="product-image"
                    src={product.image} />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}
            </div>

            <div className="product-rating-container">
                <img className="product-rating-stars"
                    src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                <div className="product-rating-count link-primary">
                    {product.rating.count}
                </div>
            </div>

            <div className="product-price">
                {FormatMoney(product.priceCents)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={selectedQuanity}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart" style={{opacity:itemAdded  ? 1 : 0 }}>
                <img src="images/icons/checkmark.png" />
                Added
            </div>

            <button className="add-to-cart-button button-primary" onClick={addCart}>
                Add to Cart
            </button>
        </div>
    )
}