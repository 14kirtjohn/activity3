import { Link } from 'react-router-dom'
import './Nav.css'

function Nav() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="logo">Price Checker</h1>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/pricechecker">Price Checker</Link>
          </li>
          <li>
            <Link to="/apipractice">API Practice</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Nav
