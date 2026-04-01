import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputFocus = (e) => {
    e.target.style.borderColor = '#E85D20';
    e.target.style.boxShadow = '0 0 0 3px rgba(232,93,32,0.15)';
  };
  const inputBlur = (e) => {
    e.target.style.borderColor = '#e5e7eb';
    e.target.style.boxShadow = 'none';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus('loading');
    setErrorMsg('');

    const shippingAddress = `${form.address1}${form.address2 ? ', ' + form.address2 : ''}, ${form.city}, ${form.state} ${form.zip}, ${form.country}`;

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: form.name,
          customer_email: form.email,
          shipping_address: shippingAddress,
          items: items,
          subtotal: cartTotal,
          total: cartTotal,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOrderNumber(data.orderNumber);
        clearCart();
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Failed to place order. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl p-10 shadow-md border border-gray-100">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
              Order Confirmed!
            </h2>
            <div
              className="inline-block px-4 py-2 rounded-lg font-mono font-bold text-lg mb-4"
              style={{ backgroundColor: '#f0f4ff', color: '#1B3A6B' }}
            >
              {orderNumber}
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Thank you for your order. You'll receive an email confirmation shortly. Your Lodge Table Gear Hub will ship within 3-5 business days.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/"
                className="px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#1B3A6B' }}
              >
                Return Home
              </Link>
              <Link
                to="/installation"
                className="px-6 py-3 rounded-xl font-semibold transition-opacity hover:opacity-90 border-2"
                style={{ borderColor: '#1B3A6B', color: '#1B3A6B' }}
              >
                View Installation Guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0 && status !== 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#1B3A6B' }}>Your cart is empty</h2>
          <Link
            to="/product"
            className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#E85D20' }}
          >
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8" style={{ color: '#1B3A6B' }}>
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-3 space-y-6">
              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold mb-5" style={{ color: '#1B3A6B' }}>
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Full Name <span style={{ color: '#E85D20' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                      onFocus={inputFocus}
                      onBlur={inputBlur}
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
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold mb-5" style={{ color: '#1B3A6B' }}>
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Address Line 1 <span style={{ color: '#E85D20' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="address1"
                      value={form.address1}
                      onChange={handleChange}
                      required
                      placeholder="123 Mountain Road"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Address Line 2</label>
                    <input
                      type="text"
                      name="address2"
                      value={form.address2}
                      onChange={handleChange}
                      placeholder="Suite 100, Unit B (optional)"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        City <span style={{ color: '#E85D20' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        required
                        placeholder="Vail"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                        onFocus={inputFocus}
                        onBlur={inputBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        State <span style={{ color: '#E85D20' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        required
                        placeholder="CO"
                        maxLength={2}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white uppercase"
                        onFocus={inputFocus}
                        onBlur={inputBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        ZIP <span style={{ color: '#E85D20' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="zip"
                        value={form.zip}
                        onChange={handleChange}
                        required
                        placeholder="81657"
                        maxLength={10}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white"
                        onFocus={inputFocus}
                        onBlur={inputBlur}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Country</label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white appearance-none"
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    >
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="GB">United Kingdom</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-bold" style={{ color: '#1B3A6B' }}>
                    Payment
                  </h2>
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: '#fef9c3', color: '#854d0e' }}
                  >
                    Demo only — no real charges
                  </span>
                </div>

                <div
                  className="p-4 rounded-xl mb-5 text-sm text-yellow-800"
                  style={{ backgroundColor: '#fef9c3', border: '1px solid #fde047' }}
                >
                  This is a demo checkout. No real payment will be processed. Enter any values to continue.
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleChange}
                      placeholder="4242 4242 4242 4242 (demo)"
                      maxLength={19}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white font-mono"
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        value={form.expiry}
                        onChange={handleChange}
                        placeholder="MM / YY"
                        maxLength={7}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white font-mono"
                        onFocus={inputFocus}
                        onBlur={inputBlur}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={form.cvv}
                        onChange={handleChange}
                        placeholder="123"
                        maxLength={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none bg-white font-mono"
                        onFocus={inputFocus}
                        onBlur={inputBlur}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {status === 'error' && (
                <div className="p-4 rounded-xl text-red-700 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
                  {errorMsg}
                </div>
              )}
            </div>

            {/* Right: Order summary */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h2 className="text-lg font-bold mb-5" style={{ color: '#1B3A6B' }}>
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.tier} × {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 flex-shrink-0">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2.5 mb-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Estimated Shipping</span>
                    <span>TBD</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="font-bold text-2xl" style={{ color: '#1B3A6B' }}>
                      ${cartTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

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
                      Placing Order...
                    </span>
                  ) : (
                    'Place Order'
                  )}
                </button>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Secure checkout (demo mode)
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
