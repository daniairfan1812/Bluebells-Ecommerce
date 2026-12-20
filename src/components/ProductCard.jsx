
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-link"
      >
        <img
          src={product.image}
          alt={product.name}
        />

        <div className="product-info">
          <h3>{product.name}</h3>

          <p className="product-price">
            {product.price > 0
              ? `Rs. ${product.price.toLocaleString('en-PK')}`
              : 'Price coming soon'}
          </p>
        </div>
      </Link>

      <button
        className="add-to-cart-btn"
        onClick={() => {
          addToCart(product)
          alert('Product added to cart!')
        }}
        disabled={product.price === 0}
      >
        Add to Cart
      </button>

    </div>
  )
}

export default ProductCard
