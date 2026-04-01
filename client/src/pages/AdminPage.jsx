import React, { useState, useEffect } from 'react';

const ADMIN_PASSWORD = 'coleman2025';

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: color + '18', color }}
        >
          {icon}
        </div>
      </div>
      <p className="text-3xl font-bold" style={{ color: '#1B3A6B' }}>{value}</p>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('leads');
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [demos, setDemos] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Try again.');
    }
  };

  useEffect(() => {
    if (!authenticated) return;

    const headers = { 'x-admin-password': ADMIN_PASSWORD };

    setLoading(true);
    Promise.all([
      fetch('/api/admin/stats', { headers }).then((r) => r.json()),
      fetch('/api/leads', { headers }).then((r) => r.json()),
      fetch('/api/demos', { headers }).then((r) => r.json()),
      fetch('/api/orders', { headers }).then((r) => r.json()),
    ])
      .then(([statsData, leadsData, demosData, ordersData]) => {
        setStats(statsData);
        setLeads(leadsData.leads || []);
        setDemos(demosData.demos || []);
        setOrders(ordersData.orders || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load dashboard data.');
        setLoading(false);
      });
  }, [authenticated]);

  const formatDate = (str) => {
    if (!str) return '—';
    try {
      return new Date(str).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return str;
    }
  };

  const formatCurrency = (n) => {
    if (typeof n !== 'number') return '$0';
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  };

  // Login gate
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="max-w-sm w-full mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="text-center mb-8">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 font-bold text-white text-lg"
                style={{ backgroundColor: '#1B3A6B' }}
              >
                LGH
              </div>
              <h1 className="text-xl font-bold" style={{ color: '#1B3A6B' }}>Admin Access</h1>
              <p className="text-gray-500 text-sm mt-1">Coleman Ventures Dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                  onFocus={(e) => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {authError && (
                <div className="p-3 rounded-lg text-red-700 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#1B3A6B' }}
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard header */}
      <div style={{ backgroundColor: '#1B3A6B' }} className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-blue-200 text-sm mt-0.5">Coleman Ventures</p>
          </div>
          <button
            onClick={() => setAuthenticated(false)}
            className="px-4 py-2 rounded-lg text-sm font-medium text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <svg className="w-10 h-10 animate-spin mx-auto mb-3" style={{ color: '#1B3A6B' }} fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-gray-500">Loading dashboard...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-xl text-red-700 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
            {error}
          </div>
        )}

        {!loading && (
          <>
            {/* Stats row */}
            {stats && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <StatCard
                  label="Resort Leads"
                  value={stats.totalLeads ?? 0}
                  color="#1B3A6B"
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  }
                />
                <StatCard
                  label="Demo Requests"
                  value={stats.totalDemos ?? 0}
                  color="#7c3aed"
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.82V15.18a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  }
                />
                <StatCard
                  label="Total Orders"
                  value={stats.totalOrders ?? 0}
                  color="#E85D20"
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  }
                />
                <StatCard
                  label="Total Revenue"
                  value={formatCurrency(stats.totalRevenue)}
                  color="#16a34a"
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                />
              </div>
            )}

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-100">
                <div className="flex overflow-x-auto">
                  {[
                    { key: 'leads', label: `Leads (${leads.length})` },
                    { key: 'demos', label: `Demo Requests (${demos.length})` },
                    { key: 'orders', label: `Orders (${orders.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className="px-6 py-4 text-sm font-semibold whitespace-nowrap transition-colors border-b-2"
                      style={{
                        borderBottomColor: activeTab === tab.key ? '#E85D20' : 'transparent',
                        color: activeTab === tab.key ? '#E85D20' : '#6b7280',
                        backgroundColor: activeTab === tab.key ? '#fff8f5' : 'transparent',
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Leads table */}
              {activeTab === 'leads' && (
                <div className="overflow-x-auto">
                  {leads.length === 0 ? (
                    <div className="py-16 text-center text-gray-400">No leads yet.</div>
                  ) : (
                    <table className="w-full text-sm min-w-[700px]">
                      <thead>
                        <tr style={{ backgroundColor: '#1B3A6B' }}>
                          {['Resort Name', 'Contact', 'Email', 'Phone', '# Tables', 'Date'].map((h) => (
                            <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-blue-200 uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {leads.map((lead, i) => (
                          <tr
                            key={lead.id}
                            style={{ backgroundColor: i % 2 === 0 ? 'white' : '#f9fafb' }}
                            className="hover:bg-blue-50 transition-colors"
                          >
                            <td className="px-5 py-4 font-semibold text-gray-900">{lead.resort_name}</td>
                            <td className="px-5 py-4 text-gray-700">{lead.contact_name}</td>
                            <td className="px-5 py-4 text-gray-600">
                              <a href={`mailto:${lead.email}`} className="hover:underline" style={{ color: '#1B3A6B' }}>
                                {lead.email}
                              </a>
                            </td>
                            <td className="px-5 py-4 text-gray-600">{lead.phone || '—'}</td>
                            <td className="px-5 py-4 text-gray-600">{lead.num_tables || '—'}</td>
                            <td className="px-5 py-4 text-gray-500">{formatDate(lead.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* Demo requests table */}
              {activeTab === 'demos' && (
                <div className="overflow-x-auto">
                  {demos.length === 0 ? (
                    <div className="py-16 text-center text-gray-400">No demo requests yet.</div>
                  ) : (
                    <table className="w-full text-sm min-w-[600px]">
                      <thead>
                        <tr style={{ backgroundColor: '#1B3A6B' }}>
                          {['Name', 'Email', 'Company', 'Role', 'Date'].map((h) => (
                            <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-blue-200 uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {demos.map((demo, i) => (
                          <tr
                            key={demo.id}
                            style={{ backgroundColor: i % 2 === 0 ? 'white' : '#f9fafb' }}
                            className="hover:bg-blue-50 transition-colors"
                          >
                            <td className="px-5 py-4 font-semibold text-gray-900">{demo.name}</td>
                            <td className="px-5 py-4 text-gray-600">
                              <a href={`mailto:${demo.email}`} className="hover:underline" style={{ color: '#1B3A6B' }}>
                                {demo.email}
                              </a>
                            </td>
                            <td className="px-5 py-4 text-gray-600">{demo.company || '—'}</td>
                            <td className="px-5 py-4 text-gray-600">{demo.role || '—'}</td>
                            <td className="px-5 py-4 text-gray-500">{formatDate(demo.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* Orders table */}
              {activeTab === 'orders' && (
                <div className="overflow-x-auto">
                  {orders.length === 0 ? (
                    <div className="py-16 text-center text-gray-400">No orders yet.</div>
                  ) : (
                    <table className="w-full text-sm min-w-[800px]">
                      <thead>
                        <tr style={{ backgroundColor: '#1B3A6B' }}>
                          {['Order #', 'Customer', 'Email', 'Items', 'Total', 'Status', 'Date'].map((h) => (
                            <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-blue-200 uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order, i) => {
                          let itemsSummary = '—';
                          try {
                            const parsed = typeof order.items_json === 'string' ? JSON.parse(order.items_json) : order.items_json;
                            if (Array.isArray(parsed)) {
                              itemsSummary = parsed.map((it) => `${it.tier} x${it.quantity}`).join(', ');
                            }
                          } catch {}

                          const statusColors = {
                            pending: { bg: '#fff7ed', text: '#ea580c' },
                            confirmed: { bg: '#dcfce7', text: '#16a34a' },
                            shipped: { bg: '#dbeafe', text: '#1d4ed8' },
                          };
                          const sc = statusColors[order.status] || statusColors.pending;

                          return (
                            <tr
                              key={order.id}
                              style={{ backgroundColor: i % 2 === 0 ? 'white' : '#f9fafb' }}
                              className="hover:bg-blue-50 transition-colors"
                            >
                              <td className="px-5 py-4">
                                <span className="font-mono text-xs font-semibold" style={{ color: '#1B3A6B' }}>
                                  {order.order_number}
                                </span>
                              </td>
                              <td className="px-5 py-4 font-semibold text-gray-900">{order.customer_name}</td>
                              <td className="px-5 py-4 text-gray-600">
                                <a href={`mailto:${order.customer_email}`} className="hover:underline" style={{ color: '#1B3A6B' }}>
                                  {order.customer_email}
                                </a>
                              </td>
                              <td className="px-5 py-4 text-gray-600 max-w-[180px] truncate" title={itemsSummary}>
                                {itemsSummary}
                              </td>
                              <td className="px-5 py-4 font-semibold" style={{ color: '#1B3A6B' }}>
                                {formatCurrency(order.total)}
                              </td>
                              <td className="px-5 py-4">
                                <span
                                  className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize"
                                  style={{ backgroundColor: sc.bg, color: sc.text }}
                                >
                                  {order.status}
                                </span>
                              </td>
                              <td className="px-5 py-4 text-gray-500">{formatDate(order.created_at)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
