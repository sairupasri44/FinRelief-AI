import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import FinancialHealth from './pages/FinancialHealth.jsx'
import Settlement from './pages/Settlement.jsx'
import NegotiationPage from './pages/NegotiationPage.jsx'
import Rights from './pages/Rights.jsx'
import HistoryPage from './pages/HistoryPage.jsx'
import MainLayout from './layouts/MainLayout.jsx'

function ProtectedRoute({ children }) {
  const userId = localStorage.getItem('user_id')
  return userId ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/financial-health" element={<FinancialHealth />} />
          <Route path="/settlement" element={<Settlement />} />
          <Route path="/negotiation" element={<NegotiationPage />} />
          <Route path="/rights" element={<Rights />} />
          <Route path="/history" element={<HistoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
