
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { products } from '../products'
import { useCart } from '../context/CartContext'

function ProductDetail() {
  const { id } = useParams()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  const { addToCart } = useCart()

  if (!product) {
    return <h2>Product not found</h2>
  }

  const handleAddToCart = () => {
    addToCart(product)
    toast.success('Added to cart! 🛒')
  }

  return (
    <section className="product-detail">
      <img src={product.image} alt={product.name} />

      <div className="detail-info">
        <Link to="/products">← Back to Collection</Link>

        <h1>{product.name}</h1>

        <h3>
          {product.price > 0
            ? `Rs. ${product.price.toLocaleString('en-PK')}`
            : 'Price coming soon'}
        </h3>

        <p>
          Discover your favourite fragrance with Bluebells.
        </p>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.price === 0}
        >
          Add to Cart
        </button>
      </div>
    </section>
  )
}

export default ProductDetail
