import React from 'react';

export default function StatCard({ icon, title, value, accent, subtitle }) {
  return (
    <div className="stat-card">
      <div className="stat-card-icon" style={{ color: accent }}>
        {icon}
      </div>
      <div>
        <p className="stat-card-title">{title}</p>
        <h3 className="stat-card-value">{value}</h3>
        {subtitle && <p className="stat-card-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
