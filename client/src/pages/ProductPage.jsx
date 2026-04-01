import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const FEATURES = [
  { text: 'Dries 2 helmets, 4 pairs of gloves, 2-4 balaclavas per table', icon: '🎿' },
  { text: 'Compatible with all helmet sizes S-XL, gloves XS-XL', icon: '📏' },
  { text: '20-minute installation on any existing table', icon: '⏱' },
  { text: 'Sealed heat chambers — food safe', icon: '🛡' },
  { text: 'Matte black powder-coated aluminum construction', icon: '⚙️' },
  { text: 'Low-profile design fits standard table heights', icon: '📐' },
  { text: '110V standard outlet or low-voltage option', icon: '🔌' },
  { text: 'Quiet fan operation under 40dB', icon: '🔇' },
];

const FeatureIcon = ({ type }) => {
  const icons = {
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  };
  return icons[type] || icons.check;
};

export default function ProductPage() {
  const { addItem } = useCart();
  const [toastMsg, setToastMsg] = useState('');

  const handleAddToCart = (item) => {
    addItem(item);
    setToastMsg(`${item.tier} added to cart!`);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const tiers = [
    {
      id: 'standard',
      tier: 'Standard',
      price: 899,
      badge: null,
      features: [
        '2 slim matte black posts',
        '4 glove nozzle tubes',
        '2 helmet cradles',
        'Basic heating box (110V)',
        'Hardware kit included',
        'Installation template',
        '1-year warranty',
      ],
      cta: 'Add to Cart',
      ctaStyle: 'orange',
    },
    {
      id: 'pro',
      tier: 'Pro',
      price: 1299,
      badge: 'Most Popular',
      features: [
        'Everything in Standard',
        '6 glove nozzle tubes',
        'Balaclava nozzle attachments (2)',
        'Digital temperature display',
        'Variable heat settings',
        'Cable management kit',
        'Priority support',
        '2-year warranty',
      ],
      cta: 'Add to Cart',
      ctaStyle: 'orange',
    },
    {
      id: 'resort-pack',
      tier: 'Resort Pack',
      price: null,
      badge: 'Best Value',
      features: [
        '10-unit set',
        'Commercial-grade heating boxes',
        'Dedicated installation support',
        'Custom resort branding available',
        'Bulk pricing tiers',
        'Volume discount up to 30%',
        'On-site installation available',
        'Account manager assigned',
      ],
      cta: 'Contact Sales',
      ctaStyle: 'navy',
    },
  ];

  return (
    <div>
      {/* Toast notification */}
      {toastMsg && (
        <div
          className="fixed top-20 right-4 z-50 px-5 py-3 rounded-lg text-white font-medium shadow-lg transition-all"
          style={{ backgroundColor: '#1B3A6B' }}
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            {toastMsg}
          </div>
        </div>
      )}

      {/* Hero header */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0d2347 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#E85D20' }}>
            Coleman Ventures
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Lodge Table Gear Hub
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            The only gear drying system that lives on your dining table. Retrofits onto any existing table in 20 minutes.
          </p>
        </div>
      </section>

      {/* Gear capacity callout */}
      <section className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-xl p-6 flex flex-wrap items-center gap-4"
            style={{ border: '2px solid #E85D20', backgroundColor: '#fff8f5' }}
          >
            <div className="flex items-center gap-3 flex-shrink-0">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#E85D20' }}
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-bold text-gray-800 text-sm">What fits per table:</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {['2 Helmets (S-XL)', '4 Pairs of Gloves (XS-XL)', '2-4 Balaclavas', 'Goggles'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#E85D20' }} />
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: '#1B3A6B' }}>
              Built for the Lodge
            </h2>
            <p className="mt-2 text-gray-600">Every detail designed for commercial use.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feat, i) => (
              <div key={i} className="bg-white rounded-xl p-5 shadow-sm flex items-start gap-3 hover:shadow-md transition-shadow">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: '#f0f4ff' }}
                >
                  <FeatureIcon type="check" />
                </div>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">{feat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product tier cards */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1B3A6B' }}>
              Choose Your System
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From single-table installs to full resort deployments. Every system includes our industry-leading hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="relative flex flex-col rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                style={{
                  border: tier.tier === 'Pro' ? '2px solid #E85D20' : '1.5px solid #e5e7eb',
                  boxShadow: tier.tier === 'Pro' ? '0 8px 40px rgba(232,93,32,0.15)' : '0 2px 15px rgba(0,0,0,0.06)',
                }}
              >
                {/* Badge */}
                {tier.badge && (
                  <div
                    className="absolute top-0 right-0 px-3 py-1.5 text-xs font-bold text-white rounded-bl-xl"
                    style={{
                      backgroundColor: tier.tier === 'Pro' ? '#E85D20' : '#1B3A6B',
                    }}
                  >
                    {tier.badge}
                  </div>
                )}

                <div className="p-8 flex flex-col flex-1">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold mb-1" style={{ color: '#1B3A6B' }}>
                      {tier.tier}
                    </h3>
                    <div className="mt-3">
                      {tier.price ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold" style={{ color: '#1B3A6B' }}>
                            ${tier.price.toLocaleString()}
                          </span>
                          <span className="text-gray-500 text-sm">/ per table</span>
                        </div>
                      ) : (
                        <div>
                          <span className="text-2xl font-bold" style={{ color: '#1B3A6B' }}>
                            Contact for Pricing
                          </span>
                          <p className="text-gray-500 text-sm mt-1">Volume discounts available</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-3 flex-1 mb-8">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg
                          className="w-4 h-4 flex-shrink-0 mt-0.5"
                          style={{ color: tier.tier === 'Pro' ? '#E85D20' : '#1B3A6B' }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-gray-700">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {tier.ctaStyle === 'orange' ? (
                    <button
                      onClick={() => handleAddToCart({ id: tier.id, name: 'Lodge Table Gear Hub', tier: tier.tier, price: tier.price })}
                      className="w-full py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                      style={{ backgroundColor: '#E85D20' }}
                    >
                      {tier.cta}
                    </button>
                  ) : (
                    <Link
                      to="/resorts"
                      className="w-full py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90 text-center block"
                      style={{ backgroundColor: '#1B3A6B' }}
                    >
                      {tier.cta}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              All orders ship within 3-5 business days. Free shipping on orders over $500.{' '}
              <Link to="/contact" className="underline" style={{ color: '#E85D20' }}>
                Questions? Contact us.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
            Outfitting a full resort?
          </h3>
          <p className="text-gray-600 mb-6">
            Our Resort Pack includes volume pricing, custom branding, and dedicated installation support. Starting at 10 units.
          </p>
          <Link
            to="/resorts"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#1B3A6B' }}
          >
            View Resort Pricing
          </Link>
        </div>
      </section>
    </div>
  );
}
