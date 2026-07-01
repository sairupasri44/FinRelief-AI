// Login.jsx
// Sends email and password to FastAPI /login
// On success saves user_id and username to localStorage
// then redirects to Dashboard

import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../api/api'
import '../styles/global.css'
import '../styles/auth.css'

function Login() {

  const navigate = useNavigate()

  const [form,    setForm]    = useState({ email: '', password: '' })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  // Update form state on every keystroke
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Called when user clicks Sign In
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {

      // ── Call login() from api.js ──
      // Sends: { email, password }
      // Returns: { user_id, username, email, message }
      const data = await login({
        email:    form.email,
        password: form.password
      })

      // Save session to localStorage so Dashboard can read it
      localStorage.setItem('user_id',  data.user_id)
      localStorage.setItem('username', data.username)
      localStorage.setItem('email',    data.email)

      // Go to dashboard
      navigate('/dashboard')

    } catch (err) {
      // Show backend error message to the user
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrapper">
      <div className="auth-container">

        <div className="auth-header">
          <div className="auth-logo">💰</div>
          <h1>FinRelief AI</h1>
          <p>Sign in to your account</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading && <span className="spinner"></span>}
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

        </form>

        <hr className="divider" />

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register" className="link">Register here</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
