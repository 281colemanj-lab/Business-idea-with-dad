import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Nav() {
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHowItWorks = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const el2 = document.getElementById('how-it-works');
        if (el2) el2.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    }
  };

  return (
    <nav
      className="sticky top-0 z-50 bg-white"
      style={{ boxShadow: scrolled ? '0 2px 20px rgba(27,58,107,0.12)' : '0 1px 0 rgba(27,58,107,0.08)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0" onClick={() => setMenuOpen(false)}>
            <div
              className="flex items-center justify-center w-9 h-9 rounded font-bold text-white text-sm"
              style={{ backgroundColor: '#1B3A6B' }}
            >
              LGH
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-base" style={{ color: '#1B3A6B' }}>Coleman Ventures</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/product"
              className="text-sm font-medium text-gray-700 hover:text-navy transition-colors"
              style={{ '--hover-color': '#1B3A6B' }}
              onMouseEnter={e => e.target.style.color = '#1B3A6B'}
              onMouseLeave={e => e.target.style.color = ''}
            >
              Product
            </Link>
            <a
              href="#how-it-works"
              onClick={handleHowItWorks}
              className="text-sm font-medium text-gray-700 transition-colors cursor-pointer"
              onMouseEnter={e => e.target.style.color = '#1B3A6B'}
              onMouseLeave={e => e.target.style.color = ''}
            >
              How It Works
            </a>
            <Link
              to="/installation"
              className="text-sm font-medium text-gray-700 transition-colors"
              onMouseEnter={e => e.target.style.color = '#1B3A6B'}
              onMouseLeave={e => e.target.style.color = ''}
            >
              Installation
            </Link>
            <Link
              to="/resorts"
              className="text-sm font-medium text-gray-700 transition-colors"
              onMouseEnter={e => e.target.style.color = '#1B3A6B'}
              onMouseLeave={e => e.target.style.color = ''}
            >
              For Resorts
            </Link>
          </div>

          {/* Right side: Shop + Cart */}
          <div className="flex items-center gap-3">
            <Link
              to="/product"
              className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#E85D20' }}
            >
              Shop Now
            </Link>

            {/* Cart icon */}
            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg className="w-6 h-6" style={{ color: '#1B3A6B' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full text-white text-xs font-bold"
                  style={{ backgroundColor: '#E85D20' }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" style={{ color: '#1B3A6B' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" style={{ color: '#1B3A6B' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link
              to="/product"
              className="text-base font-medium py-2 border-b border-gray-100"
              style={{ color: '#1B3A6B' }}
              onClick={() => setMenuOpen(false)}
            >
              Product
            </Link>
            <a
              href="#how-it-works"
              onClick={handleHowItWorks}
              className="text-base font-medium py-2 border-b border-gray-100 cursor-pointer"
              style={{ color: '#1B3A6B' }}
            >
              How It Works
            </a>
            <Link
              to="/installation"
              className="text-base font-medium py-2 border-b border-gray-100"
              style={{ color: '#1B3A6B' }}
              onClick={() => setMenuOpen(false)}
            >
              Installation
            </Link>
            <Link
              to="/resorts"
              className="text-base font-medium py-2 border-b border-gray-100"
              style={{ color: '#1B3A6B' }}
              onClick={() => setMenuOpen(false)}
            >
              For Resorts
            </Link>
            <Link
              to="/product"
              className="inline-flex items-center justify-center px-4 py-3 rounded-lg text-base font-semibold text-white"
              style={{ backgroundColor: '#E85D20' }}
              onClick={() => setMenuOpen(false)}
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
