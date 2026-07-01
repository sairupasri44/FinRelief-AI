import React from 'react';
import { FiActivity, FiTrendingDown, FiDollarSign, FiPieChart } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

export default function FinancialHealth() {
  const location = useLocation();
  const result = location.state?.result;

  const health = result?.health || 'Ready to assess';
  const score = result?.financial_score ?? 0;
  const debtRatio = result?.debt_ratio ?? 0;
  const expenseRatio = result?.expense_ratio ?? 0;
  const surplus = result?.disposable_income ?? 0;
  const emiRatio = result ? (result.emi_ratio ?? 0) : 0;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Financial health</p>
          <h1>Understand your recovery readiness</h1>
        </div>
      </div>

      <div className="stats-grid">
        <div className="glass-card">
          <div className="card-icon green"><FiActivity /></div>
          <h3>Overall Financial Health</h3>
          <p className="metric-large">{health}</p>
          <div className="progress-bar"><span style={{ width: `${score}%` }} /></div>
        </div>
        <div className="glass-card">
          <div className="card-icon amber"><FiTrendingDown /></div>
          <h3>Debt Stress Level</h3>
          <p className="metric-large">{debtRatio > 40 ? 'High' : debtRatio > 20 ? 'Moderate' : 'Low'}</p>
          <div className="progress-bar"><span style={{ width: `${Math.min(debtRatio * 2, 100)}%` }} /></div>
        </div>
        <div className="glass-card">
          <div className="card-icon blue"><FiDollarSign /></div>
          <h3>Monthly Surplus</h3>
          <p className="metric-large">₹{surplus?.toLocaleString('en-IN') || 0}</p>
          <div className="progress-bar"><span style={{ width: `${Math.min(surplus / 10, 100)}%` }} /></div>
        </div>
        <div className="glass-card">
          <div className="card-icon purple"><FiPieChart /></div>
          <h3>EMI-to-Income Ratio</h3>
          <p className="metric-large">{emiRatio}%</p>
          <div className="progress-bar"><span style={{ width: `${Math.min(emiRatio * 2, 100)}%` }} /></div>
        </div>
      </div>

      <div className="content-grid">
        <div className="glass-card">
          <h3>Key Metrics</h3>
          <ul className="bullet-list">
            <li><span>Debt-to-Income Ratio</span><strong>{debtRatio}%</strong></li>
            <li><span>Expense Ratio</span><strong>{expenseRatio}%</strong></li>
            <li><span>Financial Score</span><strong>{score}/100</strong></li>
          </ul>
        </div>
        <div className="glass-card">
          <h3>Improvement Tips</h3>
          <ul className="bullet-list">
            <li>Prioritize high-interest debt repayments.</li>
            <li>Reduce non-essential monthly spending.</li>
            <li>Ask your lender for a flexible restructuring plan.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
