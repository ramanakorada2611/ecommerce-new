import { Link } from 'react-router'
import './NotFound.css'
import { Header } from '../../components/Header'
export function NotFound({cart}){
    return (
       <>
       <Header cart={cart}/>
        <div className="page-not-found">
          <h1 style={{color:"rgb(8, 79, 45)"}}>Page not found</h1>
        </div>
       </>
    )
}