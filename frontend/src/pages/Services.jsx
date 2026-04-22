import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Presentation, Users } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  
  useEffect(() => {
    setServices([
      { id: 1, title: 'Resume & LinkedIn Review', description: 'Expert review of your resume to land top internships.', price: 29.99, icon: 'file-text' },
      { id: 2, title: 'Startup Pitch Deck', description: 'Professional pitch deck template and feedback.', price: 49.99, icon: 'presentation' },
      { id: 3, title: '1-on-1 Mentorship', description: '30-minute career or startup mentoring session.', price: 39.99, icon: 'users' },
    ]);
  }, []);

  const getIcon = (name) => {
    switch (name) {
      case 'file-text': return <FileText size={32} color="var(--accent-blue)" />;
      case 'presentation': return <Presentation size={32} color="var(--accent-blue)" />;
      case 'users': return <Users size={32} color="var(--accent-blue)" />;
      default: return <FileText size={32} color="var(--accent-blue)" />;
    }
  };

  return (
    <div className="animate-fade-in container py-section">
      <h1 className="text-center mb-4">Our Services</h1>
      <p className="text-center mb-4" style={{ color: 'var(--text-secondary)' }}>Premium resources to accelerate your growth.</p>
      
      <div className="grid md:grid-cols-3 gap-6" style={{ marginTop: '3rem' }}>
        {services.map(service => (
          <div key={service.id} className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1.5rem' }}>{getIcon(service.icon)}</div>
            <h3 style={{ marginBottom: '1rem' }}>{service.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{service.description}</p>
            <div className="flex justify-between items-center mt-4">
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>${service.price}</span>
              <Link to={`/order?service_id=${service.id}`} className="btn btn-primary">Order Now</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
