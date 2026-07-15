import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items)
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="brand">
          YouShop
        </Link>
        <div className="links">
          <NavLink to="/">მთავარი</NavLink>
          <NavLink to="/cart">
            კალათა
            {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
          </NavLink>
          {user ? (
            <>
              <NavLink to="/profile">პროფილი</NavLink>
              <button className="logout-btn" onClick={handleLogout}>
                გამოსვლა
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">შესვლა</NavLink>
              <NavLink to="/register">რეგისტრაცია</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
