// api.js — FinRelief AI
// Uses relative URLs — Vite proxy forwards to http://127.0.0.1:8000

// ── Register ──
export async function register(data) {
  const res = await fetch('/register', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username:         data.username,
      email:            data.email,
      password:         data.password,
      monthly_income:   parseFloat(data.monthly_income),
      monthly_expenses: parseFloat(data.monthly_expenses)
    })
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.detail || 'Registration failed.')
  return json
}

// ── Login ──
export async function login(data) {
  const res = await fetch('/login', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email:    data.email,
      password: data.password
    })
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.detail || 'Login failed.')
  return json
}

// ── Analyze ──
export async function analyze(data) {
  const res = await fetch('/analyze', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      income:         parseFloat(data.income),
      debt:           parseFloat(data.debt),
      expenses:       parseFloat(data.expenses),
      emi:            parseFloat(data.emi),
      overdue_months: parseInt(data.overdue_months)
    })
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.detail || 'Analysis failed.')
  return json
}
