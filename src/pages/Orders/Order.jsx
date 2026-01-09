import { Header } from '../../components/Header'
import './Orders.css'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderGrid } from './OrderGrid';
export function Orders({ cart,loadCart }) {
    const [orders, setOrders] = useState([])
    useEffect(() => {
        async function OrderDataFetch(){
            const response = await axios.get('/api/orders?expand=products')
            // console.log(response.data)
            setOrders(response.data)
        }
        OrderDataFetch()
    }, [])
    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />
            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrderGrid orders={orders} loadCart ={loadCart}/>
            </div>
        </>
    )
}