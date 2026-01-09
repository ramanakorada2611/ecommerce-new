import { FormatMoney } from '../../utilis/money'
import { CartItemDetails } from './CartItemDetails'
import { DeliveryDate } from './DeliveryDate'
import { DeliveryOptions } from './DeliveryOptions'
export function OrderSummary({deliveryOptions,cart,loadCart}) {
    return (
        <>
            <div className="order-summary">


                {deliveryOptions.length > 0 && cart.map((cartItem) => {
                    
                    const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
                        return deliveryOption.id === cartItem.deliveryOptionId
                    })
                    //  console.log("selectedDeliveryOption",selectedDeliveryOption)
                    return (
                        <div key={cartItem.productId} className="cart-item-container">
                            
                            <DeliveryDate selectedDeliveryOption={selectedDeliveryOption}/>

                            <div className="cart-item-details-grid">
                                <CartItemDetails  cartItem={cartItem} loadCart = {loadCart}/>

                                <DeliveryOptions cartItem={cartItem} loadCart = {loadCart} deliveryOptions={deliveryOptions}/>
                            </div>
                        </div>
                    )
                })}

            </div>
        </>
    )
}