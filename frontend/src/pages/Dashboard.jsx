import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, CreditCard, UploadCloud, MessageSquare, Gift, Settings, Download, Send, User } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  
  useEffect(() => {
    // Dummy user data
    setOrders([
      { id: 101, service_title: 'Resume & LinkedIn Review', status: 'Processing', amount: 29.99, created_at: '2026-04-20', invoice_url: '/static/invoices/INV-101.html' },
      { id: 102, service_title: '1-on-1 Mentorship', status: 'Pending', amount: 39.99, created_at: '2026-04-22', invoice_url: null }
    ]);
    
    setPayments([
      { id: 'txn_123456789', date: '2026-04-20', amount: 29.99, method: 'Credit Card ending in 4242', status: 'Successful' },
    ]);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">My Orders</h3>
            <div className="glass" style={{ padding: '2rem', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px' }}>Order ID</th>
                    <th style={{ padding: '12px' }}>Service</th>
                    <th style={{ padding: '12px' }}>Date</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px' }}>Invoice</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '16px 12px' }}>#{order.id}</td>
                      <td style={{ padding: '16px 12px', fontWeight: '500' }}>{order.service_title}</td>
                      <td style={{ padding: '16px 12px', color: 'var(--text-secondary)' }}>{order.created_at}</td>
                      <td style={{ padding: '16px 12px' }}>
                        <span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span>
                      </td>
                      <td style={{ padding: '16px 12px' }}>
                        {order.invoice_url ? (
                          <a href={order.invoice_url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
                            <Download size={16} /> View
                          </a>
                        ) : '-'}
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No orders found. <Link to="/services" style={{ color: 'var(--accent-blue)' }}>Explore services</Link></td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'payments':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">Payment History</h3>
            <div className="glass" style={{ padding: '2rem', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px' }}>Transaction ID</th>
                    <th style={{ padding: '12px' }}>Date</th>
                    <th style={{ padding: '12px' }}>Amount</th>
                    <th style={{ padding: '12px' }}>Method</th>
                    <th style={{ padding: '12px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(payment => (
                    <tr key={payment.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '16px 12px' }}>{payment.id}</td>
                      <td style={{ padding: '16px 12px', color: 'var(--text-secondary)' }}>{payment.date}</td>
                      <td style={{ padding: '16px 12px', fontWeight: '500' }}>${payment.amount}</td>
                      <td style={{ padding: '16px 12px', color: 'var(--text-secondary)' }}>{payment.method}</td>
                      <td style={{ padding: '16px 12px' }}>
                        <span className="badge badge-completed">{payment.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'files':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">Project Files</h3>
            <div className="glass" style={{ padding: '3rem', textAlign: 'center', border: '2px dashed var(--border-color)' }}>
              <UploadCloud size={48} color="var(--accent-blue)" style={{ margin: '0 auto 1rem', opacity: 0.8 }} />
              <h4>Upload your assets</h4>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Drag and drop your resume or pitch deck drafts here for review.</p>
              <button className="btn btn-secondary">Browse Files</button>
            </div>
            
            <h4 className="mt-8 mb-4">Uploaded Files</h4>
            <div className="glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="flex items-center gap-4">
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                  <UploadCloud size={24} color="var(--accent-blue)" />
                </div>
                <div>
                  <h5 style={{ margin: 0 }}>pitch_deck_v1.pdf</h5>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Uploaded on April 20, 2026</p>
                </div>
              </div>
              <span className="badge badge-processing">In Review</span>
            </div>
          </div>
        );
      case 'chat':
        return (
          <div className="animate-fade-in flex flex-col" style={{ height: '600px' }}>
            <h3 className="mb-4">Support Chat</h3>
            <div className="glass flex-grow flex flex-col" style={{ overflow: 'hidden' }}>
              <div className="flex-grow p-6" style={{ overflowY: 'auto', padding: '2rem' }}>
                <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><User size={20} color="white" /></div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '0 12px 12px 12px', maxWidth: '70%' }}>
                    <p style={{ margin: 0 }}>Hi there! I'm your dedicated mentor. Let me know if you need any help with your pitch deck!</p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', display: 'block' }}>10:30 AM</span>
                  </div>
                </div>
              </div>
              <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '1rem' }}>
                <input type="text" className="input-field" style={{ marginBottom: 0, flexGrow: 1 }} placeholder="Type your message..." />
                <button className="btn btn-primary" style={{ padding: '12px 24px' }}><Send size={18} /></button>
              </div>
            </div>
          </div>
        );
      case 'referrals':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">Referral Earnings</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="glass p-6" style={{ padding: '2rem' }}>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Total Earnings</p>
                <h2 style={{ color: '#4ade80' }}>$120.00</h2>
              </div>
              <div className="glass p-6" style={{ padding: '2rem' }}>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Successful Referrals</p>
                <h2>12</h2>
              </div>
            </div>
            
            <div className="glass" style={{ padding: '2rem' }}>
              <h4 className="mb-4">Your Invite Link</h4>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Share this link with your friends. You both get $10 when they make their first purchase.</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" readOnly value="https://campussprint.com/ref/hsingh26" className="input-field" style={{ marginBottom: 0, flexGrow: 1 }} />
                <button className="btn btn-secondary" style={{ whiteSpace: 'nowrap' }}>Copy Link</button>
              </div>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">Profile Settings</h3>
            <div className="glass" style={{ padding: '2rem', maxWidth: '600px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(45deg, #0052FF, #3377FF)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={40} color="white" />
                </div>
                <div>
                  <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Change Avatar</button>
                </div>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Full Name</label>
                <input type="text" className="input-field" defaultValue="Harsh Singh" />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Email Address</label>
                <input type="email" className="input-field" defaultValue="student@college.edu" readOnly style={{ opacity: 0.7 }} />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>University</label>
                <input type="text" className="input-field" defaultValue="Stanford University" />
              </div>
              <button className="btn btn-primary mt-4">Save Changes</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'orders', label: 'My Orders', icon: ShoppingCart },
    { id: 'payments', label: 'Payment History', icon: CreditCard },
    { id: 'files', label: 'Upload Files', icon: UploadCloud },
    { id: 'chat', label: 'Support Chat', icon: MessageSquare },
    { id: 'referrals', label: 'Referrals', icon: Gift },
    { id: 'profile', label: 'Profile Settings', icon: Settings },
  ];

  return (
    <div className="container py-section" style={{ minHeight: '80vh' }}>
      <div className="mb-8">
        <h1 className="mb-2" style={{ fontSize: '2.5rem' }}>Student Portal</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your startup journey all in one place.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Sidebar Nav */}
        <div className="glass" style={{ width: '100%', maxWidth: '280px', padding: '1.5rem', height: 'fit-content' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id} style={{ marginBottom: '8px' }}>
                  <button 
                    onClick={() => setActiveTab(item.id)}
                    style={{ 
                      width: '100%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px', 
                      padding: '12px 16px', 
                      background: isActive ? 'rgba(0, 82, 255, 0.1)' : 'transparent',
                      border: isActive ? '1px solid rgba(0, 82, 255, 0.3)' : '1px solid transparent',
                      color: isActive ? 'white' : 'var(--text-secondary)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      fontSize: '1rem'
                    }}
                  >
                    <Icon size={20} color={isActive ? "var(--accent-blue)" : "var(--text-secondary)"} />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Main Content Area */}
        <div style={{ flexGrow: 1, minWidth: '300px' }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
