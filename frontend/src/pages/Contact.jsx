import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="animate-fade-in container flex justify-center items-center py-section">
      <div className="glass" style={{ padding: '3rem', width: '100%', maxWidth: '600px' }}>
        <h2 className="text-center mb-4">Get in Touch</h2>
        <p className="text-center mb-4" style={{ color: 'var(--text-secondary)' }}>Have questions about our services? We're here to help.</p>
        
        {isSent ? (
          <div style={{ background: 'rgba(74, 222, 128, 0.1)', border: '1px solid #4ade80', padding: '1.5rem', borderRadius: '8px', textAlign: 'center' }}>
            <h4 style={{ color: '#4ade80' }}>Message Sent!</h4>
            <p style={{ marginTop: '0.5rem' }}>We'll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Name</label>
              <input type="text" name="name" className="input-field" onChange={handleChange} required />
            </div>
            <div className="mt-4">
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Email</label>
              <input type="email" name="email" className="input-field" onChange={handleChange} required />
            </div>
            <div className="mt-4">
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Message</label>
              <textarea name="message" className="input-field" rows="5" onChange={handleChange} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
