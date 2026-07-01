// Register.jsx
// Sends username, email, password, income, expenses to FastAPI /register
// On success redirects to Login page

import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register } from '../api/api'
import '../styles/global.css'
import '../styles/auth.css'

function Register() {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    username:         '',
    email:            '',
    password:         '',
    monthly_income:   '',
    monthly_expenses: ''
  })

  const [error,   setError]   = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    // Timeout safety — stop spinner after 10 seconds
    const timeout = setTimeout(() => {
      setLoading(false)
      setError('Request timed out. Make sure backend is running on http://127.0.0.1:8000')
    }, 10000)

    try {
      const data = await register({
        username:         form.username,
        email:            form.email,
        password:         form.password,
        monthly_income:   form.monthly_income,
        monthly_expenses: form.monthly_expenses
      })

      clearTimeout(timeout)
      setSuccess(`Account created for ${data.username}! Redirecting to login...`)
      setTimeout(() => navigate('/login'), 1500)

    } catch (err) {
      clearTimeout(timeout)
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
          <p>Create your account</p>
        </div>

        {error   && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="username"
              placeholder="John Doe"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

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
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Monthly Income (₹)</label>
              <input
                type="number"
                name="monthly_income"
                placeholder="50000"
                value={form.monthly_income}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Monthly Expenses (₹)</label>
              <input
                type="number"
                name="monthly_expenses"
                placeholder="20000"
                value={form.monthly_expenses}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading && <span className="spinner"></span>}
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <hr className="divider" />

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="link">Sign in here</Link>
        </p>

      </div>
    </div>
  )
}

export default Register
