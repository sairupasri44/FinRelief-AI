import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { analyze } from '../api/api'
import { FiDollarSign, FiBriefcase, FiActivity, FiTrendingUp, FiShield } from 'react-icons/fi'
import '../styles/global.css'
import '../styles/dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const username = localStorage.getItem('username')
  const userId = localStorage.getItem('user_id')

  const [form, setForm] = useState({
    income: '',
    debt: '',
    expenses: '',
    emi: '',
    overdue_months: ''
  })
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    if (!userId) {
      navigate('/login')
      return
    }

    const storedHistory = localStorage.getItem('analysisHistory')
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory))
      } catch {
        setHistory([])
      }
    }
  }, [navigate, userId])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function saveAnalysisToHistory(data) {
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      income: Number(form.income),
      debt: Number(form.debt),
      score: data.financial_score,
      settlement: data.settlement_percentage,
      advice: data.suggestion
    }

    const updated = [entry, ...history].slice(0, 6)
    setHistory(updated)
    localStorage.setItem('analysisHistory', JSON.stringify(updated))
  }

  async function handleAnalyze(e) {
    e.preventDefault()
    setError('')
    setResult(null)
    setAnalyzing(true)

    try {
      const data = await analyze({
        income: form.income,
        debt: form.debt,
        expenses: form.expenses,
        emi: form.emi,
        overdue_months: form.overdue_months
      })
      setResult(data)
      saveAnalysisToHistory(data)
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    } catch (err) {
      setError(err.message)
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome back, {username || 'User'}</h1>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="glass-card hero-card">
        <div>
          <p className="eyebrow">AI Powered Financial Recovery</p>
          <h2>Monitor your debt health with clarity and confidence.</h2>
          <p className="hero-text">
            Review your monthly cash flow, predict settlement outcomes, draft negotiation letters,
            and understand your rights in one elegant workspace.
          </p>
        </div>
        <div className="hero-badge">{result ? result.health : 'Ready to assess'}</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon green"><FiDollarSign /></div>
          <div>
            <p className="stat-card-title">Monthly Income</p>
            <h3 className="stat-card-value">₹{Number(form.income || 0).toLocaleString('en-IN')}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon amber"><FiBriefcase /></div>
          <div>
            <p className="stat-card-title">Monthly Expenses</p>
            <h3 className="stat-card-value">₹{Number(form.expenses || 0).toLocaleString('en-IN')}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon blue"><FiActivity /></div>
          <div>
            <p className="stat-card-title">Monthly EMI</p>
            <h3 className="stat-card-value">₹{Number(form.emi || 0).toLocaleString('en-IN')}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon purple"><FiTrendingUp /></div>
          <div>
            <p className="stat-card-title">Total Debt</p>
            <h3 className="stat-card-value">₹{Number(form.debt || 0).toLocaleString('en-IN')}</h3>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="glass-card">
          <h3>Analysis Form</h3>
          <form onSubmit={handleAnalyze}>
            <div className="form-row">
              <div className="form-group"><label>Monthly Income (₹)</label><input type="number" name="income" value={form.income} onChange={handleChange} required /></div>
              <div className="form-group"><label>Total Debt (₹)</label><input type="number" name="debt" value={form.debt} onChange={handleChange} required /></div>
              <div className="form-group"><label>Monthly Expenses (₹)</label><input type="number" name="expenses" value={form.expenses} onChange={handleChange} required /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Monthly EMI (₹)</label><input type="number" name="emi" value={form.emi} onChange={handleChange} required /></div>
              <div className="form-group"><label>Overdue Months</label><input type="number" name="overdue_months" value={form.overdue_months} onChange={handleChange} required /></div>
            </div>
            <button className="btn btn-success" type="submit" disabled={analyzing}>{analyzing ? 'Analyzing...' : 'Analyze My Finances'}</button>
          </form>
        </div>

        <div className="glass-card">
          <h3>Quick Insight</h3>
          {result ? (
            <div className="quick-insight">
              <div className="quick-item"><span>Disposable Income</span><strong>₹{result.disposable_income?.toLocaleString('en-IN')}</strong></div>
              <div className="quick-item"><span>Financial Score</span><strong>{result.financial_score}/100</strong></div>
              <div className="quick-item"><span>Debt Ratio</span><strong>{result.debt_ratio}%</strong></div>
              <div className="quick-item"><span>Expense Ratio</span><strong>{result.expense_ratio}%</strong></div>
              <div className="quick-item"><span>Settlement Probability</span><strong>{result.settlement_probability}</strong></div>
            </div>
          ) : <p className="empty-state">Submit your details to view your recovery insight.</p>}
        </div>
      </div>

      {result && (
        <div className="glass-card" id="results">
          <h3>Latest Analysis</h3>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-card-icon green"><FiDollarSign /></div><div><p className="stat-card-title">Disposable Income</p><h3 className="stat-card-value">₹{result.disposable_income?.toLocaleString('en-IN')}</h3></div></div>
            <div className="stat-card"><div className="stat-card-icon purple"><FiShield /></div><div><p className="stat-card-title">Financial Score</p><h3 className="stat-card-value">{result.financial_score}/100</h3></div></div>
            <div className="stat-card"><div className="stat-card-icon amber"><FiTrendingUp /></div><div><p className="stat-card-title">Debt Ratio</p><h3 className="stat-card-value">{result.debt_ratio}%</h3></div></div>
            <div className="stat-card"><div className="stat-card-icon blue"><FiActivity /></div><div><p className="stat-card-title">Settlement %</p><h3 className="stat-card-value">{result.settlement_percentage}%</h3></div></div>
          </div>
        </div>
      )}

      <div className="glass-card">
        <h3>Recent History</h3>
        {history.length === 0 ? <p className="empty-state">No history yet.</p> : <ul className="history-list">{history.map(item => <li key={item.id} className="history-item"><div><strong>{item.date}</strong><p>Score {item.score}</p></div><div className="history-meta"><span>Settlement {item.settlement}%</span><span>{item.advice?.slice(0, 45) || 'N/A'}</span></div></li>)}</ul>}
      </div>
    </div>
  )
}

export default Dashboard