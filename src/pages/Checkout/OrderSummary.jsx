import dayjs from 'dayjs'
import { FormatMoney } from '../../utilis/money'
import { CartItemDetails } from './CartItemDetails'
import { DeliveryDate } from './DeliveryDate'
export function OrderSummary({deliveryOptions,cart}) {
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
                                <CartItemDetails  cartItem={cartItem}/>

                                <div className="delivery-options">
                                    <div className="delivery-options-title">
                                        Choose a delivery option:
                                    </div>
                                    {deliveryOptions.map((deliveryOption) => {
                                        let priceString = "FREE Shipping"
                                        if (deliveryOption.priceCents > 0) {
                                            priceString = `${FormatMoney(deliveryOption.priceCents)} - Shipping`
                                        }
                                        return (
                                            <div key={deliveryOption.id} className="delivery-option">
                                                <input type="radio"
                                                    checked={deliveryOption.id === cartItem.deliveryOptionId}
                                                    className="delivery-option-input"
                                                    name={`delivery-option-${cartItem.productId}`} />
                                                <div>
                                                    <div className="delivery-option-date">
                                                        {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd MMMM D')}
                                                    </div>
                                                    <div className="delivery-option-price">
                                                        {priceString}
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}

                                </div>
                            </div>
                        </div>
                    )
                })}

            </div>
        </>
    )
}