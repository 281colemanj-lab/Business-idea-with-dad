import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer style={{ backgroundColor: '#1B3A6B' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex items-center justify-center w-10 h-10 rounded font-bold text-white text-sm"
                style={{ backgroundColor: '#E85D20' }}
              >
                LGH
              </div>
              <span className="font-bold text-lg">Coleman Ventures</span>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Your Gear Dries While You Eat
            </p>
            <p className="text-blue-300 text-xs leading-relaxed">
              The first gear drying system designed to live on your dining table. Built for ski lodges, resorts, and serious skiers.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/product" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Lodge Table Gear Hub
                </Link>
              </li>
              <li>
                <Link to="/product" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Standard ($899)
                </Link>
              </li>
              <li>
                <Link to="/product" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Pro ($1,299)
                </Link>
              </li>
              <li>
                <Link to="/installation" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Installation Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/resorts" className="text-blue-200 hover:text-white text-sm transition-colors">
                  For Resorts
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Request a Demo
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support / Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-3 mb-6">
              <li>
                <Link to="/installation" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Installation FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Get Help
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Stay Updated</h4>
            {status === 'success' ? (
              <p className="text-green-300 text-sm font-medium">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="px-3 py-2 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 w-full"
                  style={{ '--tw-ring-color': '#E85D20' }}
                  required
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60 w-full"
                  style={{ backgroundColor: '#E85D20' }}
                >
                  {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                </button>
                {status === 'error' && (
                  <p className="text-red-300 text-xs">Something went wrong. Try again.</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-sm">
            © 2025 Coleman Ventures. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: '#E85D20' }}
            />
            <span className="text-blue-300 text-xs">Made for skiers, by skiers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
