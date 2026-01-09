
import './App.css'
import { Checkout } from './pages/Checkout/Checkout'
import { HomePage } from './pages/Home/HomePage'
import { Route,Routes} from "react-router"
import { Orders } from './pages/Orders/Order'
import { Tracking } from './pages/Tracking/Tracking'
import { NotFound } from './pages/NotFound/NotFound'
import { useEffect, useState } from 'react'
import axios from 'axios'


window.axios = axios

function App(){
  const [cart,setCart] = useState([]) 

  //cart data to all componets can access
  async function loadCart(){
    const response  = await axios.get('/api/cart-items?expand=product')
    // console.log(response.data)
    setCart(response.data)
  }
  useEffect(()=>{
        //using fetch to call api
        // fetch('/api/cart-items?expand=product').then((response)=>{
        //   return response.json()
        // }).then((data)=>{
        //   // console.log(data)
        //   setCart(data)
        // })
        
         
        //using promise 
        // axios.get('/api/cart-items?expand=product').then((response)=>{
        //     // console.log(response.data)
        //     setCart(response.data)
        // })
        
        //using async and await
      
        loadCart()
  },[])
  return (
    <>
     <Routes>
       {/* <Route path='/' element={ <HomePage />}></Route> */}
       <Route index element = { <HomePage cart= {cart} loadCart = {loadCart} />}></Route>
       <Route path='/checkout' element = {<Checkout cart ={cart} loadCart = {loadCart}/>}></Route>
       <Route path='/orders' element ={ <Orders cart = {cart}  loadCart = {loadCart}/>} ></Route>
       <Route path="/tracking/:orderId/:productId" element ={<Tracking cart={cart}/>}></Route>
       <Route path='*' element = {<NotFound cart={cart}/>}></Route>
     </Routes>
    
    </>
  )
}

export default App
