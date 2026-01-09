import { Header } from '../../components/Header'
import './HomePage.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { ProductsGrid } from './ProductsGrid'
import {useSearchParams}  from "react-router"
export function HomePage({cart,loadCart}) {

     //search 
    const [searchParams] = useSearchParams()
    const search = searchParams.get('search')
    // console.log(search)
   
    const [products,setProducts] = useState([])
    // const [cart,setCart] = useState([]) //lift up state so all component can access cart items into app.js
    useEffect(()=>{
        const homeData = async()=>{
           const urlPath =  search ?  `/api/products?search=${search}` : '/api/products' ;
           const response =  await  axios.get(urlPath)
           setProducts(response.data)
           }
        
           homeData()
        // axios.get('/api/cart-items').then((response)=>{
        //     // console.log(response.data)
        //     setCart(response.data)
        // })
    },[search])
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
                <ProductsGrid products={products} loadCart={loadCart}/>
            </div>
        </>
    )
}