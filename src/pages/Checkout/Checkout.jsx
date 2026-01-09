import { useEffect, useState } from 'react'
import { FormatMoney } from '../../utilis/money'
import './Checkout.css'
import { CheckoutHeader } from './CheckoutHeader'
import axios from 'axios'
import { PaymentSummary } from './PaymentSummary'
import { OrderSummary } from './OrderSummary'



export function Checkout({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([])
    const [paymentSummary, setPaymentSummary] = useState(null)

    async function PaymentsDataFetch() {
        const response = await axios.get('/api/payment-summary')
        setPaymentSummary(response.data)
    }
    useEffect(() => {
        PaymentsDataFetch()
    }, [cart])// when the cart update payment data will refresh

    useEffect(() => {
        async function CheckoutDataFetch() {
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data)
            // or Alternative: Run both in parallel
            // const [deliveryOption,paymentSummary] = await Promise.all([
            //       axios.get('/api/delivery-options?expand=estimatedDeliveryTime'),
            //       axios.get('/api/payment-summary')
            // ])
            // setDeliveryOptions(deliveryOption.data)
            // setPaymentSummary(paymentSummary.data)
        }
        CheckoutDataFetch()
    }, [])

    return (
        <>
            <title>Checkout</title>
            <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />

            <CheckoutHeader  cart={cart}/>
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary deliveryOptions={deliveryOptions} cart={cart} loadCart={loadCart} />

                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
                </div>
            </div>
        </>
    )
}