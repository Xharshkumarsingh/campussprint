import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none', color: 'white' }}>
          <Zap size={28} color="#0052FF" />
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>CampusSprint</span>
        </Link>
        <div className="nav-links">
          <Link to="/services" className="nav-link">Services</Link>
          <Link to="/pricing" className="nav-link">Pricing</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 16px' }}>Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
