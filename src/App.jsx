
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'

import ProductCard from './components/ProductCard'
import Navbar from './components/Navbar'

import Catalog from './pages/catalog'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Admin from './pages/Admin'

import { products } from './products'
import { CartProvider } from './context/CartContext'

function Home() {
  return (
    <>
      <Navbar />

      <main className="hero">
        <p>Discover Your Signature Scent</p>
        <h2>BlueBells</h2>
        <h3>LITTLE BLOOM OF SELF LOVE</h3>

        <Link to="/products" className="shop-button">
          Shop All
        </Link>
      </main>

      <section className="products-section">
        <h2>Products</h2>
        <p>Discover your favourite fragrances.</p>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="view-all">
          <Link to="/products">View All Products</Link>
        </div>
      </section>

      <section id="about" className="info-section">
        <h2>About Bluebells</h2>
        <p>
          Little bloom of self love. Discover our scented candles,
          reed diffusers and room sprays.
        </p>
      </section>

      <section id="contact" className="info-section">
        <h2>Contact Us</h2>
        <p>Email: bluebellsstore@gmail.com</p>
        <p>Instagram: @bluebells</p>
        <p>WhatsApp: 03006001291</p>
      </section>

      <footer className="footer">
        © 2026 Bluebells. All rights reserved.
      </footer>
    </>
  )
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2500,
            style: {
              background: '#5b4a7a',
              color: '#fff',
              borderRadius: '10px',
              padding: '14px 18px',
            },
            success: {
              iconTheme: {
                primary: '#fff',
                secondary: '#5b4a7a',
              },
            },
          }}
        />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<><Navbar /><Catalog /></>}
          />

          <Route
            path="/product/:id"
            element={<><Navbar /><ProductDetail /></>}
          />

          <Route
            path="/cart"
            element={<><Navbar /><Cart /></>}
          />

          <Route
            path="/checkout"
            element={<><Navbar /><Checkout /></>}
          />

          <Route
            path="/login"
            element={<><Navbar /><Login /></>}
          />

          <Route
            path="/signup"
            element={<><Navbar /><Signup /></>}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
