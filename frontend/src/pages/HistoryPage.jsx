import React from 'react';

export default function HistoryPage() {
  const history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">History</p>
          <h1>Track your prior analyses</h1>
        </div>
      </div>

      <div className="glass-card">
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Income</th>
              <th>Debt</th>
              <th>Score</th>
              <th>Settlement %</th>
              <th>AI Advice</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr><td colSpan="6">No history available yet.</td></tr>
            ) : history.map(item => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>₹{item.income?.toLocaleString('en-IN') || 0}</td>
                <td>₹{item.debt?.toLocaleString('en-IN') || 0}</td>
                <td>{item.score}</td>
                <td>{item.settlement}</td>
                <td>{item.advice?.slice(0, 70) || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
