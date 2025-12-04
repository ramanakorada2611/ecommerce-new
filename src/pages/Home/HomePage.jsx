import { Header } from '../../components/Header'
import './HomePage.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { ProductsGrid } from './ProductsGrid'
export function HomePage({cart}) {
    const [products,setProducts] = useState([])
    // const [cart,setCart] = useState([]) //lift up state so all component can access cart items into app.js
    useEffect(()=>{
        axios.get('/api/products').then((response)=>{
        //   console.log(response.data)
           setProducts(response.data)
        })

        // axios.get('/api/cart-items').then((response)=>{
        //     // console.log(response.data)
        //     setCart(response.data)
        // })
    },[])
    //    fetch('http://localhost:3000/api/products').then((response)=>{
    //      return response.json()
    //    }).then((data)=>{
    //      console.log(data)
    //    })


  
    return (
        <>
         <title>Ecommerce Project</title>
         <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
         <Header cart = {cart}/>

            <div className="home-page">
                <ProductsGrid products={products}/>
            </div>
        </>
    )
}