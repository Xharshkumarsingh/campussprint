import React, { useState, useEffect } from 'react';
import { Users, ShoppingCart, DollarSign, Tag, BarChart2, Briefcase, CheckCircle, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({ users: 0, orders: 0, revenue: 0, pending: 0 });
  const [orders, setOrders] = useState([]);
  const [coupons, setCoupons] = useState([]);

  const revenueData = [
    { name: 'Jan', revenue: 400 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 2000 },
    { name: 'Apr', revenue: 2780 },
    { name: 'May', revenue: 1890 },
    { name: 'Jun', revenue: 2390 },
    { name: 'Jul', revenue: 3490 },
  ];

  useEffect(() => {
    // Dummy admin data
    setStats({ users: 124, orders: 86, revenue: 3245.50, pending: 12 });
    setOrders([
      { id: 101, user: 'student@college.edu', service_title: 'Resume Review', status: 'Pending', assignee: 'Unassigned', amount: 29.99 },
      { id: 102, user: 'founder@university.edu', service_title: 'Pitch Deck', status: 'Processing', assignee: 'Sarah (Mentor)', amount: 49.99 },
      { id: 103, user: 'eng@tech.edu', service_title: '1-on-1 Mentorship', status: 'Completed', assignee: 'Mike (Mentor)', amount: 39.99 },
    ]);
    setCoupons([
      { code: 'LAUNCH20', discount: '20%', uses: 45, status: 'Active' },
      { code: 'FOUNDER50', discount: '$50', uses: 12, status: 'Expired' },
    ]);
  }, []);

  const handleStatusChange = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const handleAssigneeChange = (id, newAssignee) => {
    setOrders(orders.map(o => o.id === id ? { ...o, assignee: newAssignee } : o));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">Platform Overview</h3>
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <div className="glass p-6" style={{ padding: '1.5rem' }}>
                <Users size={24} color="var(--accent-blue)" className="mb-2" />
                <h5 style={{ color: 'var(--text-secondary)' }}>Total Users</h5>
                <h2>{stats.users}</h2>
              </div>
              <div className="glass p-6" style={{ padding: '1.5rem' }}>
                <DollarSign size={24} color="#4ade80" className="mb-2" />
                <h5 style={{ color: 'var(--text-secondary)' }}>Total Revenue</h5>
                <h2 style={{ color: '#4ade80' }}>${stats.revenue.toFixed(2)}</h2>
              </div>
              <div className="glass p-6" style={{ padding: '1.5rem' }}>
                <ShoppingCart size={24} color="var(--accent-blue)" className="mb-2" />
                <h5 style={{ color: 'var(--text-secondary)' }}>Total Orders</h5>
                <h2>{stats.orders}</h2>
              </div>
              <div className="glass p-6" style={{ padding: '1.5rem' }}>
                <Clock size={24} color="#facc15" className="mb-2" />
                <h5 style={{ color: 'var(--text-secondary)' }}>Pending Orders</h5>
                <h2 style={{ color: '#facc15' }}>{stats.pending}</h2>
              </div>
            </div>

            <div className="glass" style={{ padding: '2rem', height: '400px' }}>
              <h4 className="mb-4">Revenue Analytics</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="revenue" stroke="var(--accent-blue)" strokeWidth={3} dot={{ r: 4, fill: 'var(--accent-blue)' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      case 'orders':
        return (
          <div className="animate-fade-in">
            <h3 className="mb-4">Order Management & Fulfillment</h3>
            <div className="glass" style={{ padding: '2rem', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px' }}>Order ID</th>
                    <th style={{ padding: '12px' }}>Student</th>
                    <th style={{ padding: '12px' }}>Service</th>
                    <th style={{ padding: '12px' }}>Assign Work</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '16px 12px' }}>#{order.id}</td>
                      <td style={{ padding: '16px 12px' }}>{order.user}</td>
                      <td style={{ padding: '16px 12px', fontWeight: '500' }}>{order.service_title}</td>
                      <td style={{ padding: '16px 12px' }}>
                        <select 
                          className="input-field" 
                          style={{ padding: '6px 12px', marginBottom: 0, width: 'auto', fontSize: '0.9rem' }} 
                          value={order.assignee}
                          onChange={(e) => handleAssigneeChange(order.id, e.target.value)}
                        >
                          <option value="Unassigned">Unassigned</option>
                          <option value="Sarah (Mentor)">Sarah (Mentor)</option>
                          <option value="Mike (Mentor)">Mike (Mentor)</option>
                        </select>
                      </td>
                      <td style={{ padding: '16px 12px' }}>
                        <span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span>
                      </td>
                      <td style={{ padding: '16px 12px' }}>
                        {order.status !== 'Completed' ? (
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '6px 12px', fontSize: '0.85rem', display: 'flex', alignItems: 'center' }}
                            onClick={() => handleStatusChange(order.id, 'Completed')}
                          >
                            <CheckCircle size={14} style={{ marginRight: '6px' }} /> Mark Complete
                          </button>
                        ) : (
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Done</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'coupons':
        return (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h3>Discount Coupons</h3>
              <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>+ Create Coupon</button>
            </div>
            <div className="glass" style={{ padding: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px' }}>Code</th>
                    <th style={{ padding: '12px' }}>Discount</th>
                    <th style={{ padding: '12px' }}>Uses</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {coupons.map((coupon, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '16px 12px', fontWeight: 'bold', letterSpacing: '1px' }}>{coupon.code}</td>
                      <td style={{ padding: '16px 12px', color: 'var(--accent-blue)', fontWeight: 'bold' }}>{coupon.discount}</td>
                      <td style={{ padding: '16px 12px' }}>{coupon.uses}</td>
                      <td style={{ padding: '16px 12px' }}>
                        <span style={{ color: coupon.status === 'Active' ? '#4ade80' : 'var(--text-secondary)' }}>{coupon.status}</span>
                      </td>
                      <td style={{ padding: '16px 12px' }}>
                        <button className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '0.8rem' }}>Revoke</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'overview', label: 'Analytics Overview', icon: BarChart2 },
    { id: 'orders', label: 'Fulfillment & Work', icon: Briefcase },
    { id: 'coupons', label: 'Coupons & Promo', icon: Tag },
  ];

  return (
    <div className="container py-section" style={{ minHeight: '80vh' }}>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="mb-2" style={{ fontSize: '2.5rem' }}>Admin Portal</h1>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Manage operations, assignments, and platform health.</p>
        </div>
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

export default Admin;
