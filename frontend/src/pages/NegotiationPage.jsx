import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function NegotiationPage() {
  const location = useLocation();
  const result = location.state?.result;
  const [letter, setLetter] = useState('');
  const [loading, setLoading] = useState(false);

  const generateLetter = async () => {
    setLoading(true);
    try {
      const response = await fetch('/negotiation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          income: Number(result?.income || 0),
          debt: Number(result?.debt || 0),
          expenses: Number(result?.expenses || 0),
          emi: Number(result?.emi || 0),
          overdue_months: Number(result?.overdue_months || 0)
        })
      });
      const data = await response.json();
      setLetter(data.letter || 'Unable to generate a letter right now.');
    } catch {
      setLetter('Unable to generate a letter right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Negotiation email</p>
          <h1>Create a polished outreach letter</h1>
        </div>
        <button className="btn btn-primary" onClick={generateLetter} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Negotiation Letter'}
        </button>
      </div>

      <div className="glass-card">
        <h3>Draft Letter</h3>
        <pre className="letter-box">{letter || 'Click the button to generate your negotiation letter.'}</pre>
        {letter && (
          <button className="btn btn-success" onClick={() => navigator.clipboard.writeText(letter)}>
            Copy Letter
          </button>
        )}
      </div>
    </div>
  );
}
