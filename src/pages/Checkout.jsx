
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Checkout() {
  const { cart, total } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setOrderPlaced(true)
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-page">
        <h1>Your Cart is Empty</h1>
        <Link to="/products">Continue Shopping</Link>
      </section>
    )
  }

  if (orderPlaced) {
    return (
      <section className="checkout-page success-message">
        <h1>Thank You for Your Order!</h1>
        <p>Your order has been placed successfully.</p>
        <Link to="/products">Continue Shopping</Link>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Delivery Information</h2>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="03XXXXXXXXX"
              required
            />
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <textarea
              placeholder="Enter your complete address"
              rows="4"
              required
            />
          </div>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
              </span>
            </div>
          ))}

          <h3>
            Total: Rs. {total.toLocaleString('en-PK')}
          </h3>

          <p>Payment Method: Cash on Delivery</p>
        </div>
      </div>
    </section>
  )
}

export default Checkout
