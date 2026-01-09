import { Fragment, useState } from "react";
import { FormatMoney } from "../../utilis/money";
import axios from "axios";

export function CartItemDetails({cartItem,loadCart}) {
    const deleteCartItem = async()=>{
        await axios.delete(`/api/cart-items/${cartItem.productId}`)
        await loadCart()
    }
    //update quantity
    const [isUpdating,setIsUpdating] = useState(false)
    const updateQuantity = async()=>{
        if(isUpdating){
             await axios.put(`/api/cart-items/${cartItem.productId}`,{
                quantity:Number(quantity)
            })
            await loadCart()
            setIsUpdating(false)
        }else{
            setIsUpdating(true)
        }
    }

    const keyUpdate = async(event)=>{
        // console.log(event.key)
        if(event.key === "Enter"){
            updateQuantity()
        }else if(event.key ==="Escape"){
            setIsUpdating(false)
            setQuantity(cartItem.quantity)
        }
    }

   

    const [quantity,setQuantity] = useState(cartItem.quantity)

    const updateInput= (event)=>{
        // console.log(event.target.value)
        setQuantity(event.target.value)
    }

   
    
    return (
        <Fragment>
            <img className="product-image"
                src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    {FormatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity: 
                        { isUpdating ?
                          <input value={quantity} onChange={updateInput} type="text" className="textbox" onKeyDown={keyUpdate}/> :
                          <span className="quantity-label">{cartItem.quantity}</span> 
                        }
                    </span>
                    <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                        Delete
                    </span>
                </div>
            </div>
        </Fragment>
    )
}