import './Header.css'
import {Link, NavLink} from 'react-router'
import CartIcon from '../assets/images/cart-icon.png';
import SearchIcon from '../assets/images/search-icon.png';
import logoWhite from "../assets/images/logo-white.png"
import logoMobileWhite from "../assets/images/mobile-logo-white.png"
export function Header({cart}) {
    let totalItems = 0 ;
    cart.forEach((item)=>{
        totalItems+= item.quantity
    })
    return (
        <>
            <div className="header">
                <div className="left-section">
                    <NavLink to="/" className="header-link">
                        <img className="logo"
                            src={logoWhite}/>
                        <img className="mobile-logo"
                            src={logoMobileWhite} />
                    </NavLink>
                </div>

                <div className="middle-section">
                    <input className="search-bar" type="text" placeholder="Search" />

                    <button className="search-button">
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