
import { useState } from 'react'
import { products } from '../products'
import ProductCard from '../components/ProductCard'

function Catalog() {
  const [category, setCategory] = useState('All')

  const categories = [
    'All',
    'Candles',
    'Reed Diffusers',
    'Room Sprays'
  ]

  const filteredProducts = products.filter((product) => {
    return category === 'All' || product.category === category
  })

  return (
    <section className="catalog-page">

      <h1>Our Collection</h1>
      <p>Find your favourite fragrance.</p>

      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? 'active' : ''}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  )
}

export default Catalog
