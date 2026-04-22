import React from 'react';

const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', padding: '40px 0', marginTop: '60px' }}>
      <div className="container text-center">
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          © {new Date().getFullYear()} CampusSprint. Empowering student startups.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
