import React, { useState } from 'react';

const VALUE_PROPS = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Guest Experience',
    desc: 'Give guests dry, warm gear for the afternoon run. Happy guests spend more, return more, and tell their friends.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'No CapEx on Furniture',
    desc: 'Install on the tables you already have. No new furniture budget required. No renovation downtime.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Bulk Pricing',
    desc: 'Resort packages start at 10 units with significant volume discounts. Custom pricing for large properties.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
    title: 'Custom Branding',
    desc: 'Add your resort logo to the heating box and post panels. Turn a functional product into a branded experience.',
  },
];

const COMPARISON_ROWS = [
  { feature: 'Location', traditional: 'Back of house', rack: 'Boot room only', lgh: 'Front of house, dining area', highlight: true },
  { feature: 'Guest Visibility', traditional: 'None', rack: 'Low', lgh: 'High — at the table', highlight: false },
  { feature: 'Furniture Disruption', traditional: 'Major', rack: 'Moderate', lgh: 'None — retrofit only', highlight: true },
  { feature: 'Install Time', traditional: 'Days/weeks', rack: 'Hours', lgh: '20 minutes per table', highlight: false },
  { feature: 'Gear Capacity', traditional: 'High', rack: 'Medium (boots only)', lgh: '2 helmets + 4 gloves + balaclavas per table', highlight: true },
  { feature: 'Custom Branding', traditional: 'Rarely', rack: 'No', lgh: 'Yes', highlight: false },
  { feature: 'Price per Table', traditional: '$2,000–$8,000', rack: '$300–$800', lgh: '$899–$1,299', highlight: true },
];

export default function ResortSalesPage() {
  const [form, setForm] = useState({
    resort_name: '',
    contact_name: '',
    email: '',
    phone: '',
    num_tables: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ resort_name: '', contact_name: '', email: '', phone: '', num_tables: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0d2347 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#E85D20' }}>
              For Resorts & Lodges
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Upgrade Your Lodge<br />Without Replacing<br />Your Tables
            </h1>
            <p className="text-xl text-blue-200 leading-relaxed mb-8">
              The Lodge Table Gear Hub retrofits onto your existing furniture in 20 minutes. Give every guest warm, dry gear for the afternoon run — at the table, front of house.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#inquiry"
                className="inline-flex items-center px-7 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#E85D20' }}
              >
                Request Resort Pricing
              </a>
              <a
                href="#comparison"
                className="inline-flex items-center px-7 py-3.5 rounded-xl font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)' }}
              >
                See Comparison
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold" style={{ color: '#1B3A6B' }}>
              Why Resorts Choose the Lodge Table Gear Hub
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PROPS.map((vp, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-7 hover:shadow-md transition-shadow">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: '#1B3A6B', color: 'white' }}
                >
                  {vp.icon}
                </div>
                <h3 className="font-bold text-lg mb-3" style={{ color: '#1B3A6B' }}>{vp.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{vp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section id="comparison" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
              How We Compare
            </h2>
            <p className="text-gray-600">The Lodge Table Gear Hub isn't a better dryer room. It's a completely different category.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-md">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr style={{ backgroundColor: '#1B3A6B' }}>
                  <th className="px-5 py-4 text-left text-white font-semibold">Feature</th>
                  <th className="px-5 py-4 text-left text-blue-200 font-semibold">Traditional Dryer Rooms</th>
                  <th className="px-5 py-4 text-left text-blue-200 font-semibold">Boot Dryer Racks</th>
                  <th className="px-5 py-4 text-left font-bold" style={{ color: '#E85D20' }}>Lodge Table Gear Hub</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      backgroundColor: i % 2 === 0 ? 'white' : '#f9fafb',
                    }}
                  >
                    <td className="px-5 py-4 font-medium text-gray-800">{row.feature}</td>
                    <td className="px-5 py-4 text-gray-500">{row.traditional}</td>
                    <td className="px-5 py-4 text-gray-500">{row.rack}</td>
                    <td
                      className="px-5 py-4 font-semibold"
                      style={{
                        backgroundColor: 'rgba(232,93,32,0.08)',
                        color: '#c44b18',
                        borderLeft: '2px solid rgba(232,93,32,0.2)',
                      }}
                    >
                      {row.lgh}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#E85D20' }}>
              Get in Touch
            </p>
            <h2 className="text-3xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
              Request Resort Pricing
            </h2>
            <p className="text-gray-600">
              Tell us about your lodge and we'll put together a custom quote. We typically respond within 24 hours.
            </p>
          </div>

          {status === 'success' ? (
            <div
              className="rounded-xl p-8 text-center"
              style={{ backgroundColor: '#f0fdf4', border: '1.5px solid #bbf7d0' }}
            >
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Thank you!</h3>
              <p className="text-green-700">
                We've received your inquiry and will be in touch within 24 hours. Check your email for a confirmation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Resort Name <span style={{ color: '#E85D20' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="resort_name"
                    value={form.resort_name}
                    onChange={handleChange}
                    required
                    placeholder="Mountain Ridge Resort"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 bg-white transition-colors"
                    style={{ '--tw-ring-color': '#E85D20' }}
                    onFocus={e => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Contact Name <span style={{ color: '#E85D20' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="contact_name"
                    value={form.contact_name}
                    onChange={handleChange}
                    required
                    placeholder="Jane Smith"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors"
                    onFocus={e => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email <span style={{ color: '#E85D20' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@mountainridge.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors"
                    onFocus={e => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors"
                    onFocus={e => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Number of Tables</label>
                <select
                  name="num_tables"
                  value={form.num_tables}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors appearance-none"
                  onFocus={e => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                  onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="">Select a range</option>
                  <option value="1-5">1-5 tables</option>
                  <option value="6-10">6-10 tables</option>
                  <option value="11-25">11-25 tables</option>
                  <option value="26-50">26-50 tables</option>
                  <option value="50+">50+ tables</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your lodge, your goals, or any questions you have..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors resize-none"
                  onFocus={e => { e.target.style.borderColor = '#E85D20'; e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)'; }}
                  onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {status === 'error' && (
                <div className="p-4 rounded-xl text-red-700 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 rounded-xl font-semibold text-white text-base transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: '#E85D20' }}
              >
                {status === 'loading' ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending Inquiry...
                  </span>
                ) : (
                  'Send Inquiry'
                )}
              </button>

              <p className="text-center text-xs text-gray-500">
                We typically respond within 24 hours. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
