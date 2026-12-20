
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart()

  return (
    <section className="cart-page">
      <h1>Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>

                <p>
                  Rs. {item.price.toLocaleString('en-PK')}
                </p>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                  disabled={item.quantity === 1}
                >
                  -
                </button>

                <span> {item.quantity} </span>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>
            Total: Rs. {total.toLocaleString('en-PK')}
          </h2>

          <div className="cart-actions">
            <Link to="/products">Continue Shopping</Link>

            <Link to="/checkout">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart
