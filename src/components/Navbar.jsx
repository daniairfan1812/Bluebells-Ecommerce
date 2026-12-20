
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cart } = useCart()

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <>
      <div className="announcement">KHUSHAMDEED</div>

      <header className="navbar">
        <h1>
          <Link to="/">Bluebells</Link>
        </h1>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/products">Catalog</Link>
          <a href="/#about">About us</a>
          <a href="/#contact">Contact Us</a>
        </nav>

        <div className="nav-icons">
          <span>⌕</span>
          <Link to="/login">♙</Link>
          <span>♡</span>
          <Link to="/cart">🛒 Cart ({cartCount})</Link>
        </div>
      </header>
    </>
  )
}

export default Navbar
