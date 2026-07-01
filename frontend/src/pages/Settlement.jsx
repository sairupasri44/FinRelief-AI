import React from 'react';
import { useLocation } from 'react-router-dom';

export default function Settlement() {
  const location = useLocation();
  const result = location.state?.result;

  const probability = result?.settlement_probability || 'Pending';
  const percentage = result?.settlement_percentage || 0;
  const advice = result?.suggestion?.split('\n').find(Boolean) || 'Complete your analysis to receive tailored advice.';

  const tone = probability === 'High Probability' ? 'success' : probability === 'Medium Probability' ? 'warning' : 'danger';

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Settlement predictor</p>
          <h1>Estimate your negotiation strength</h1>
        </div>
      </div>

      <div className="stats-grid">
        <div className={`glass-card status-card ${tone}`}>
          <h3>Settlement Probability</h3>
          <p className="metric-large">{probability}</p>
        </div>
        <div className={`glass-card status-card ${tone}`}>
          <h3>Estimated Settlement %</h3>
          <p className="metric-large">{percentage}%</p>
        </div>
        <div className={`glass-card status-card ${tone}`}>
          <h3>Recommendation</h3>
          <p className="metric-large">{result?.settlement_message || 'Run the analyzer first.'}</p>
        </div>
      </div>

      <div className="glass-card">
        <h3>AI Financial Advice</h3>
        <p>{advice}</p>
      </div>
    </div>
  );
}
