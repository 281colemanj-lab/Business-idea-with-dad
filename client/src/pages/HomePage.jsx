import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductVisual from '../components/ProductVisual.jsx';

function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const STEPS = [
  {
    num: '1',
    title: 'Bolt the Posts',
    desc: 'Drill two holes through your existing table and bolt each post securely in place. Takes 10 minutes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    num: '2',
    title: 'Connect the Heat',
    desc: 'The compact heating box mounts flush under the table and plugs into any standard outlet.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M5 12H3" /><path d="M21 12h-2" /><path d="M12 5V3" /><path d="M12 21v-2" />
        <circle cx="12" cy="12" r="4" /><path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    num: '3',
    title: 'Load Your Gear',
    desc: 'Slide gloves over the nozzle tubes, place helmets in the cradles, and hang balaclavas on the side hooks.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M18 11V6a2 2 0 00-2-2h0a2 2 0 00-2 2v0" /><path d="M14 10V4a2 2 0 00-2-2h0a2 2 0 00-2 2v2" />
        <path d="M10 10.5V6a2 2 0 00-2-2h0a2 2 0 00-2 2v8" /><path d="M18 8a2 2 0 114 0v6a8 8 0 01-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 012.83-2.82L7 15" />
      </svg>
    ),
  },
  {
    num: '4',
    title: 'Eat & Dry',
    desc: 'Enjoy your lunch while warm air circulates through every piece of gear from the inside out.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
  },
];

const STATS = [
  { number: '61.5M', label: 'Skier Visits in 2024-25 Season' },
  { number: 'Any Table', label: 'No New Furniture Required' },
  { number: '20 Min', label: 'Average Install Time' },
  { number: '30 Min', label: 'To Dry All Your Gear' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const trustRef = useScrollReveal();
  const howItWorksRef = useScrollReveal();
  const problemRef = useScrollReveal();
  const bannerRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1B3A6B 0%, #0d2347 100%)',
          minHeight: '90vh',
        }}
      >
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Text side */}
            <div className="flex-1 text-center lg:text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
                style={{ backgroundColor: 'rgba(232,93,32,0.2)', color: '#f0855a' }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: '#E85D20' }}
                />
                New for 2025 Season
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Your Gear Dries<br />
                <span style={{ color: '#E85D20' }}>While You Eat</span>
              </h1>
              <p className="text-lg sm:text-xl text-blue-200 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                The Lodge Table Gear Hub retrofits onto any existing lodge table, drying helmets, gloves, and balaclavas while your guests enjoy lunch. No new furniture. No hassle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-lg font-semibold text-base transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{ backgroundColor: 'white', color: '#1B3A6B' }}
                >
                  Request a Demo
                </Link>
                <Link
                  to="/product"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-lg font-semibold text-base text-white transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{ backgroundColor: '#E85D20' }}
                >
                  Shop Now
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start">
                {['No Carpentry Needed', 'Ships in 3-5 Days', '1-Year Warranty'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#E85D20' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-blue-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual side */}
            <div className="flex-1 w-full max-w-2xl lg:max-w-none">
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{ border: '2px solid rgba(255,255,255,0.15)', boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }}
              >
                <img
                  src="/hero.jpg"
                  alt="Lodge Table Gear Hub drying ski helmets and gloves at a mountain lodge dining table"
                  className="w-full h-auto block"
                  style={{ maxHeight: '520px', objectFit: 'cover', objectPosition: 'center' }}
                />
                <div
                  className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: 'rgba(232,93,32,0.92)', backdropFilter: 'blur(4px)' }}
                >
                  Lodge Table Gear Hub — Patent Pending
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 24C480 48 240 0 0 24L0 48Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section ref={trustRef} className="reveal bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-y-2 md:divide-y-0 md:divide-x-2 divide-gray-100">
            {STATS.map(({ number, label }, i) => (
              <div key={i} className="flex flex-col items-center text-center px-6 py-6 md:py-2">
                <span className="text-3xl sm:text-4xl font-bold" style={{ color: '#1B3A6B' }}>
                  {number}
                </span>
                <span className="mt-1 text-sm text-gray-500 font-medium leading-tight max-w-[130px]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        ref={howItWorksRef}
        className="reveal bg-gray-50 py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#E85D20' }}>
              Simple by Design
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#1B3A6B' }}>
              How It Works
            </h2>
            <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
              Four steps from box to operational. Anyone can do it.
            </p>
          </div>

          <div className="relative">
            {/* Connector line (desktop only) */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
              {STEPS.map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center group">
                  {/* Step number circle */}
                  <div className="relative z-10 mb-5">
                    <div
                      className="w-20 h-20 rounded-full flex flex-col items-center justify-center bg-white shadow-md group-hover:shadow-lg transition-shadow"
                      style={{ border: '2px solid #f0f0f0' }}
                    >
                      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E85D20' }}>
                        Step
                      </span>
                      <span className="text-2xl font-bold leading-none" style={{ color: '#1B3A6B' }}>
                        {step.num}
                      </span>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="mb-4" style={{ color: '#E85D20' }}>
                    {step.icon}
                  </div>

                  <h3 className="text-lg font-bold mb-2" style={{ color: '#1B3A6B' }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section ref={problemRef} className="reveal bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left: emotional copy */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#E85D20' }}>
                The Problem
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#1B3A6B' }}>
                Every Skier Knows This Moment
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                You come in from the mountain. Your gloves are soaked through. Your helmet liner is damp. You pile everything on the table next to your lunch tray and hope it dries before the afternoon run.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                It never does.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Wet gear makes skiers uncomfortable, slows them down, and turns a great ski day into a miserable one. Lodge operators lose repeat business. Rental shops deal with complaints. And nobody has solved this — until now.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className="rounded-xl p-5"
                  style={{ backgroundColor: '#f0f4ff', borderLeft: '4px solid #1B3A6B' }}
                >
                  <div className="text-3xl font-bold mb-1" style={{ color: '#1B3A6B' }}>61.5M</div>
                  <div className="text-sm text-gray-600 leading-tight">Skier visits recorded in the US in the 2024-25 season</div>
                </div>
                <div
                  className="rounded-xl p-5"
                  style={{ backgroundColor: '#fff5f0', borderLeft: '4px solid #E85D20' }}
                >
                  <div className="text-3xl font-bold mb-1" style={{ color: '#E85D20' }}>Zero</div>
                  <div className="text-sm text-gray-600 leading-tight">Front-of-house table drying solutions on the market</div>
                </div>
              </div>
            </div>

            {/* Right: Before/After */}
            <div className="flex flex-col gap-5">
              {/* Before */}
              <div
                className="rounded-xl p-6"
                style={{
                  background: 'linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%)',
                  border: '1.5px solid #fecaca',
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                    <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span className="font-bold text-red-700 uppercase text-xs tracking-widest">Before</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Wet Gear Piled on the Table</h4>
                <ul className="space-y-2">
                  {[
                    'Soaking wet gloves dripping on the table',
                    'Helmet rolling off chairs, taking up space',
                    'Damp balaclava stuffed in jacket pocket',
                    'Gear still wet when it\'s time for run #2',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-red-400 mt-0.5">✗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div
                className="rounded-xl p-6"
                style={{
                  background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                  border: '1.5px solid #bbf7d0',
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-bold text-green-700 uppercase text-xs tracking-widest">After</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Organized, Drying While You Dine</h4>
                <ul className="space-y-2">
                  {[
                    'Gloves on heated nozzles — dry in 30 minutes',
                    'Helmets in cradles, completely out of the way',
                    'Balaclavas hanging on dedicated hooks',
                    'Everything warm and dry for the afternoon run',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-green-500 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TAGLINE BANNER ── */}
      <section
        ref={bannerRef}
        className="reveal py-20"
        style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0d2347 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="inline-block w-12 h-1 rounded mb-8"
            style={{ backgroundColor: '#E85D20' }}
          />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 leading-snug">
            "The first gear drying system designed to live on your dining table."
          </h2>
          <p className="text-blue-300 text-lg mb-8">
            Coleman Ventures — Built in the mountains, for the mountains.
          </p>
          <div className="flex flex-wrap gap-6 items-center justify-center">
            {['Aluminum Construction', 'Food Safe', 'Standard 110V', 'Ships Assembled'].map((tag) => (
              <div
                key={tag}
                className="flex items-center gap-2 text-sm text-blue-200"
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#E85D20' }} />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section ref={ctaRef} className="reveal bg-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1B3A6B' }}>
            Ready to upgrade your lodge experience?
          </h2>
          <p className="text-gray-600 text-lg mb-10">
            Join the resorts and lodges already getting their guests' gear dry. Starting at $899 per table.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-base transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{ backgroundColor: '#1B3A6B', color: 'white' }}
            >
              Request a Demo
            </Link>
            <Link
              to="/product"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-base text-white transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{ backgroundColor: '#E85D20' }}
            >
              Shop Now
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <p className="mt-8 text-sm text-gray-400">
            Free shipping on all orders. 1-year manufacturer warranty.
          </p>
        </div>
      </section>
    </div>
  );
}
