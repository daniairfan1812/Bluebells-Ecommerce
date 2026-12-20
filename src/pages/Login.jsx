
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    alert('Login functionality will be connected later!')
  }

  return (
    <section className="account-page">
      <div className="account-box">
        <h1>Welcome Back</h1>
        <p>Login to your Bluebells account</p>

        <form onSubmit={handleLogin}>
          <div className="account-form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="account-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="account-switch">
          Don't have an account? <Link to="/signup">Create Account</Link>
        </p>

        <Link to="/products" className="back-link">
          ← Continue Shopping
        </Link>
      </div>
    </section>
  )
}

export default Login
