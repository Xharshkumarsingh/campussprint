import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Pricing = () => {
  return (
    <div className="animate-fade-in container py-section">
      <h1 className="text-center mb-4">Simple, Transparent Pricing</h1>
      
      <div className="grid md:grid-cols-2 gap-6" style={{ marginTop: '3rem', maxWidth: '900px', margin: '3rem auto' }}>
        <div className="glass" style={{ padding: '2.5rem' }}>
          <h3>A La Carte</h3>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>Pay only for what you need.</p>
          <div style={{ margin: '2rem 0' }}>
            <span style={{ fontSize: '3rem', fontWeight: 'bold' }}>$29+</span>
            <span style={{ color: 'var(--text-secondary)' }}> /service</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> Access to all services</li>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> Standard delivery times</li>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--text-secondary)" /> Email support</li>
          </ul>
          <Link to="/services" className="btn btn-secondary" style={{ width: '100%' }}>Browse Services</Link>
        </div>

        <div className="glass" style={{ padding: '2.5rem', border: '1px solid var(--accent-blue)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--accent-blue)', padding: '4px 16px', borderBottomLeftRadius: '16px', borderTopRightRadius: '16px', fontSize: '0.85rem', fontWeight: 'bold' }}>POPULAR</div>
          <h3>Founder Pass</h3>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>All-inclusive package for serious founders.</p>
          <div style={{ margin: '2rem 0' }}>
            <span style={{ fontSize: '3rem', fontWeight: 'bold' }}>$199</span>
            <span style={{ color: 'var(--text-secondary)' }}> /semester</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> Unlimited Resume Reviews</li>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> 1 Pitch Deck Design</li>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> Monthly Mentorship Call</li>
            <li className="flex items-center gap-4 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> Priority 24h delivery</li>
          </ul>
          <Link to="/register" className="btn btn-primary" style={{ width: '100%' }}>Get Founder Pass</Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
