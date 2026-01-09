import './Header.css'
import {Link, NavLink, useNavigate, useSearchParams} from 'react-router'
import CartIcon from '../assets/images/cart-icon.png';
import SearchIcon from '../assets/images/search-icon.png';
// import logoWhite from "../assets/images/logo-white.png"
// import logoMobileWhite from "../assets/images/mobile-logo-white.png"
import logo1 from "../assets/images/logo1.png"
import { useState } from 'react';
export function Header({cart}) {
    let totalItems = 0 ;
    cart.forEach((item)=>{
        totalItems+= item.quantity
    })
    
    // const [search,setSearch] = useState("")
    const [searchParams] = useSearchParams()
    const searchText = searchParams.get('search')
    const [search,setSearch] = useState(searchText || "")
    const navigate = useNavigate()
    function searchInput(event){
    //  console.log(event.target.value)
     setSearch(event.target.value)
    }
    function searchProducts(){
        navigate(`/?search=${search}`)
        setSearch("")
    }
    function searchKey(event){
        // console.log(event.key)
        if(event.key ==="Enter"){
          navigate(`/?search=${search}`)
          setSearch("")
        }else if(event.key =="Escape"){
          navigate(`/`)
        }
        
    }
    return (
        <>
            <div className="header">
                <div className="left-section">
                    <NavLink to="/" className="header-link">
                        <img className="logo"
                            src={logo1}/>
                        <img className="mobile-logo"
                            src={logo1}/>
                    </NavLink>
                </div>

                <div className="middle-section">
                    <input className="search-bar" type="text" placeholder="Search" value={search} onChange={searchInput} onKeyDown={searchKey}/>

                    <button className="search-button" onClick={searchProducts}>
                        <img className="search-icon" src={SearchIcon} />
                    </button>
                </div>

                <div className="right-section">
                    <NavLink className="orders-link header-link" to="/orders">

                        <span className="orders-text">Orders</span>
                    </NavLink>

                    <NavLink className="cart-link header-link" to="/checkout">
                        <img className="cart-icon" src={CartIcon} />
                        <div className="cart-quantity">{totalItems}</div>
                        <div className="cart-text">Cart</div>
                    </NavLink>
                </div>
            </div>
        </>
    )
}