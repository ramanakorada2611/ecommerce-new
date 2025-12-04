
import './App.css'
import { Checkout } from './pages/Checkout/Checkout'
import { HomePage } from './pages/Home/HomePage'
import { Route,Routes} from "react-router"
import { Orders } from './pages/Orders/Order'
import { Tracking } from './pages/Tracking/Tracking'
import { NotFound } from './pages/NotFound/NotFound'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App(){
  const [cart,setCart] = useState([]) 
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
        async function AppDataFetch(){
          const response  = await axios.get('/api/cart-items?expand=product')
          // console.log(response.data)
          setCart(response.data)
        }
        AppDataFetch()
        
  },[])
  return (
    <>
     <Routes>
       {/* <Route path='/' element={ <HomePage />}></Route> */}
       <Route index element = { <HomePage cart= {cart} />}></Route>
       <Route path='/checkout' element = {<Checkout cart ={cart}/>}></Route>
       <Route path='/orders' element ={ <Orders cart = {cart}/>} ></Route>
       <Route path="/tracking/:orderId/:productId" element ={<Tracking cart={cart}/>}></Route>
       <Route path='*' element = {<NotFound cart={cart}/>}></Route>
     </Routes>
    
    </>
  )
}

export default App
