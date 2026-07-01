import React from 'react';
import { FiShield, FiAlertCircle, FiCheckCircle, FiBookOpen } from 'react-icons/fi';

const rights = [
  { title: 'Request Restructuring', text: 'You can request EMI restructuring or a revised repayment schedule.', icon: FiShield },
  { title: 'Ask for Written Terms', text: 'Always ask for a written settlement agreement before making any payment.', icon: FiBookOpen },
  { title: 'Protection from Harassment', text: 'Debt collectors cannot threaten or harass you during recovery.', icon: FiAlertCircle },
  { title: 'Stay Informed', text: 'You have the right to full disclosure of charges, fees, and settlement options.', icon: FiCheckCircle },
];

export default function Rights() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Know your rights</p>
          <h1>Protect yourself while negotiating</h1>
        </div>
      </div>

      <div className="rights-grid">
        {rights.map(({ title, text, icon: Icon }) => (
          <div className="glass-card rights-card" key={title}>
            <div className="card-icon purple"><Icon /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
