import { Link, useParams } from "react-router";
import { Header } from "../../components/Header";
import './Tracking.css'
import axios from "axios";
import { useEffect, useState } from "react";
import { DateFinder } from "../../utilis/money";
import dayjs from "dayjs";

export function Tracking({ cart }) {
    //  const params =  useParams()
    // console.log("params",params)
    const { orderId, productId } = useParams()
    const [order, setOrders] = useState(null)


    useEffect(() => {
        async function TrackingDataFetch() {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`)
            //    console.log(response.data)
            setOrders(response.data)
        }
        TrackingDataFetch()
    }, [orderId])

    if (!order) {
        return null
    }

    const orderProduct = order.products.find((orderProduct) => {
        return orderProduct.productId === productId;
    });
    // console.log("orderProduct",orderProduct)

    //progress bar
    const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
    // console.log("timePass",timePassedMs)
    // console.log("1",dayjs().valueOf())//exact time in ms

    let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
        // console.log("deliveryPercent",deliveryPercent)
    if (deliveryPercent > 100) {
        deliveryPercent = 100;
    }

    // console.log("Delivery",deliveryPercent)

    //progress label
   
    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent === 100;
    return (
        <>
            <title>Tracking</title>
            <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />
            <Header cart={cart} />
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveryPercent >= 100 ? "Delivered on" : "Arriving on"}
                        {DateFinder(orderProduct.estimatedDeliveryTimeMs)}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity:{orderProduct.quantity}
                    </div>

                    <img className="product-image" src={orderProduct.product.image} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                         <div className={`progress-label ${isShipped && 'current-status'}`}>
                           Shipping
                         </div>
                        <div className={`progress-label ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${deliveryPercent}%` }}></div>
                    </div>
                </div>
            </div>
        </>
    )
}