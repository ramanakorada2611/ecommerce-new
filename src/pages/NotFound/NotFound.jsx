import { Link } from 'react-router'
import './NotFound.css'
export function NotFound(){
    return (
        <div className="page-not-found">
          <h1 >Page Not Found ⛔</h1>
          <div>
            <Link to="/">
            <button >Go Back ⬅</button>
          </Link>
          </div>
        </div>
    )
}