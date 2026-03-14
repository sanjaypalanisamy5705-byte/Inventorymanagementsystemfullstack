import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">▦</span>
        <span className="brand-name">InventoryMS</span>
      </div>
      <nav className="navbar-links">
        <NavLink to="/dashboard" label="Dashboard" active={location.pathname === '/dashboard'} />
        <NavLink to="/products"  label="Products"  active={location.pathname.startsWith('/products')} />
        <NavLink to="/reports"   label="Reports"   active={location.pathname === '/reports'} />
      </nav>
      <div className="navbar-user">
        <span className="user-badge">{user?.role}</span>
        <span className="user-name">{user?.name}</span>
        <button onClick={logout} className="btn-logout">Sign out</button>
      </div>
    </header>
  );
}

function NavLink({ to, label, active }) {
  return (
    <Link to={to} className={`nav-link ${active ? 'active' : ''}`}>{label}</Link>
  );
}
