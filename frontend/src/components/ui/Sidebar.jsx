import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiBarChart2,
  FiShield,
  FiTrendingUp,
  FiMail,
  FiBookOpen,
  FiClock,
  FiLogOut,
  FiMenu,
} from 'react-icons/fi';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: FiBarChart2 },
  { to: '/financial-health', label: 'Financial Health', icon: FiShield },
  { to: '/settlement', label: 'Settlement Predictor', icon: FiTrendingUp },
  { to: '/negotiation', label: 'Negotiation Email', icon: FiMail },
  { to: '/rights', label: 'Know Your Rights', icon: FiBookOpen },
  { to: '/history', label: 'History', icon: FiClock },
];

export default function Sidebar({ mobileOpen, onToggle }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="sidebar-top">
        <div className="sidebar-brand">
          <div className="brand-icon">💰</div>
          <div>
            <h3>FinRelief AI</h3>
            <p>Debt Recovery Hub</p>
          </div>
        </div>
        <button className="sidebar-toggle" onClick={onToggle}>
          <FiMenu />
        </button>
      </div>

      <nav className="sidebar-nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        <FiLogOut />
        <span>Logout</span>
      </button>
    </aside>
  );
}
