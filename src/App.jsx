
import './App.css'
import { Checkout } from './pages/Checkout/Checkout'
import { HomePage } from './pages/Home/HomePage'
import {Route,Routes} from "react-router"
import { Orders } from './pages/Orders/Order'
import { Tracking } from './pages/Tracking/Tracking'
import { NotFound } from './pages/NotFound/NotFound'

function App(){
  return (
    <>
     <Routes>
       {/* <Route path='/' element={ <HomePage />}></Route> */}
       <Route index element = { <HomePage />}></Route>
       <Route path='/checkout' element = {<Checkout/>}></Route>
       <Route path='/orders' element ={ <Orders/>} ></Route>
       <Route path="/tracking" element ={<Tracking/>}></Route>
       <Route path='*' element = {<NotFound/>}></Route>
     </Routes>
    
    </>
  )
}

export default App
