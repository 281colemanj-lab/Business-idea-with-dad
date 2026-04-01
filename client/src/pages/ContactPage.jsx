import React, { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/demos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', company: '', role: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  const inputStyle = {
    onFocus: (e) => {
      e.target.style.borderColor = '#E85D20';
      e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)';
    },
    onBlur: (e) => {
      e.target.style.borderColor = '#e5e7eb';
      e.target.style.boxShadow = 'none';
    },
  };

  return (
    <div>
      {/* Header */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0d2347 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#E85D20' }}>
            Let's Talk
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Get in Touch
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Whether you're a resort looking to upgrade or an individual skier ready to order, we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#1B3A6B' }}>
                How Can We Help?
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Fill out the form and we'll be in touch within 24 hours. For urgent inquiries, our team is available Monday through Friday, 9am–5pm MT.
              </p>

              <div className="space-y-5">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    ),
                    label: 'Resort & Business Inquiries',
                    desc: 'Resort packs, volume pricing, branding',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.82V15.18a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    ),
                    label: 'Demo Requests',
                    desc: 'Schedule a product demonstration',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    ),
                    label: 'Individual Orders',
                    desc: 'Purchase for your personal ski setup',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    label: 'Support & Questions',
                    desc: 'Installation help and technical questions',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: '#1B3A6B', color: 'white' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm">{item.label}</div>
                      <div className="text-gray-500 text-sm">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="mt-10 p-5 rounded-xl"
                style={{ backgroundColor: '#f0f4ff', borderLeft: '4px solid #1B3A6B' }}
              >
                <p className="text-sm font-semibold mb-1" style={{ color: '#1B3A6B' }}>Response Time</p>
                <p className="text-gray-600 text-sm">We typically respond within 24 hours on business days. For resort inquiries, we'll schedule a call at your convenience.</p>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              {status === 'success' ? (
                <div
                  className="rounded-2xl p-10 text-center"
                  style={{ backgroundColor: '#f0fdf4', border: '1.5px solid #bbf7d0' }}
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 mb-3">Message Sent!</h3>
                  <p className="text-green-700 leading-relaxed">
                    Thanks for reaching out. We've received your message and will get back to you within 24 hours. Keep an eye on your inbox!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Name <span style={{ color: '#E85D20' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors"
                        onFocus={inputStyle.onFocus}
                        onBlur={inputStyle.onBlur}
                      />
                    </div>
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
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors"
                        onFocus={inputStyle.onFocus}
                        onBlur={inputStyle.onBlur}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company / Resort</label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company or resort name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors"
                        onFocus={inputStyle.onFocus}
                        onBlur={inputStyle.onBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Role</label>
                      <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors appearance-none"
                        onFocus={inputStyle.onFocus}
                        onBlur={inputStyle.onBlur}
                      >
                        <option value="">Select your role</option>
                        <option value="Resort Manager">Resort Manager</option>
                        <option value="Lodge Owner">Lodge Owner</option>
                        <option value="Rental Shop Owner">Rental Shop Owner</option>
                        <option value="Individual Skier">Individual Skier</option>
                        <option value="Press/Media">Press / Media</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Message <span style={{ color: '#E85D20' }}>*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us what you're looking for, or ask any questions..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white transition-colors resize-none"
                      onFocus={inputStyle.onFocus}
                      onBlur={inputStyle.onBlur}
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
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
