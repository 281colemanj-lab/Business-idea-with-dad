import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    num: 1,
    title: 'Measure and Mark',
    desc: 'Mark drill points at the two post locations (18" apart, centered on table). Use the included template for precision.',
    time: '2 min',
    tools: 'Included template, pencil',
  },
  {
    num: 2,
    title: 'Drill the Holes',
    desc: 'Drill two 1-inch holes through the tabletop. Clean edges with the included grommet set.',
    time: '5 min',
    tools: 'Standard drill, 1" drill bit',
  },
  {
    num: 3,
    title: 'Insert the Posts',
    desc: 'Feed the post bases through the holes from above. Thread the locking nut from beneath.',
    time: '3 min',
    tools: 'Included wrench',
  },
  {
    num: 4,
    title: 'Mount the Heating Box',
    desc: 'Attach the heating box to the underside of the table using the four included mounting brackets. Route the power cable along the table leg with the included cable clips.',
    time: '5 min',
    tools: 'Screwdriver, included hardware',
  },
  {
    num: 5,
    title: 'Connect and Test',
    desc: 'Plug into any standard 110V outlet. Power on and verify airflow from all nozzles. Test heat settings.',
    time: '3 min',
    tools: 'Standard 110V outlet',
  },
  {
    num: 6,
    title: 'Load and Go',
    desc: 'Attach the arm extensions, position nozzles, and your system is ready for guests.',
    time: '2 min',
    tools: 'No tools required',
  },
];

const POWER_OPTIONS = [
  {
    title: 'Standard Outlet',
    status: 'Included',
    statusColor: 'green',
    desc: 'Direct plug-in to any standard 110V outlet. Included with every unit.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Low-Voltage Routing',
    status: 'Add-on',
    statusColor: 'blue',
    desc: 'Route a low-voltage wire along the table leg and connect to a central power strip. Ideal for permanent installations. Wiring kit available separately.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Battery Pack',
    status: 'Coming Soon',
    statusColor: 'orange',
    desc: 'Portable battery version for outdoor patios and temporary setups. Expected Q3 2025.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h2a2 2 0 012-2h10a2 2 0 012 2h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a2 2 0 01-2 2H7a2 2 0 01-2-2H3a1 1 0 01-1-1V8a1 1 0 011-1z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 11h10" />
      </svg>
    ),
  },
];

const FAQS = [
  {
    q: 'Do I need to buy a new table?',
    a: 'No. The Lodge Table Gear Hub is specifically designed to retrofit onto any existing standard dining table. If your table has a flat top and is at least 24 inches wide, it will work.',
  },
  {
    q: 'How long does installation take?',
    a: 'Most installations take 20-30 minutes with a standard drill and wrench. Two people make it easier. A detailed installation video is included with every order.',
  },
  {
    q: 'Is it safe to use near food?',
    a: 'Yes. All heat chambers are fully sealed. The warm air blows only through the gear nozzles. The system has been designed with food-safe materials and meets standard commercial kitchen adjacency guidelines.',
  },
  {
    q: 'What gear sizes does it fit?',
    a: 'Helmets S through XL. Gloves XS through XL. The nozzle tubes have adjustable collars to accommodate different glove sizes. Balaclavas fit on the standard nozzles as well.',
  },
  {
    q: 'How much power does it use?',
    a: 'The standard unit draws 800W. Similar to a small hair dryer. The Pro unit draws up to 1,200W on max heat setting.',
  },
  {
    q: 'Can it be removed and reinstalled on different tables?',
    a: 'Yes. The post mounting system uses standard hardware that can be removed and reinstalled. Takes about 10 minutes to move a unit.',
  },
];

export default function InstallationPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0d2347 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#E85D20' }}>
            Step-by-Step Guide
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Installation Guide
          </h1>
          <p className="text-xl text-blue-200">
            From box to operational in 20 minutes.
          </p>
        </div>
      </section>

      {/* Key selling point callout */}
      <section className="bg-white py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-xl p-6 md:p-8"
            style={{
              backgroundColor: '#0d2347',
              borderLeft: '5px solid #E85D20',
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-6 h-6" style={{ color: '#E85D20' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white mb-2">No New Furniture. No Carpenter. No Problem.</h2>
                <p className="text-blue-200 leading-relaxed">
                  Retrofits onto any existing table. Two drill holes. Four screws. Done in 20 minutes. No carpenter needed. No new furniture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-step timeline */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold" style={{ color: '#1B3A6B' }}>
              Installation Steps
            </h2>
            <p className="mt-2 text-gray-600">Follow these steps in order. Total time: 20 minutes.</p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5"
              style={{ backgroundColor: '#e5e7eb' }}
            />

            <div className="space-y-8">
              {STEPS.map((step, i) => (
                <div key={i} className="relative flex gap-6 md:gap-10">
                  {/* Step indicator */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center font-bold text-xl text-white shadow-md"
                      style={{ backgroundColor: '#E85D20' }}
                    >
                      {step.num}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow mb-2">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <h3 className="text-lg font-bold" style={{ color: '#1B3A6B' }}>
                        {step.title}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span
                          className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: '#f0f4ff', color: '#1B3A6B' }}
                        >
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {step.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-3">{step.desc}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#E85D20' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span><strong>Tools:</strong> {step.tools}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total time summary */}
          <div
            className="mt-10 rounded-xl p-6 text-center"
            style={{ backgroundColor: '#1B3A6B', color: 'white' }}
          >
            <div className="text-4xl font-bold mb-2" style={{ color: '#E85D20' }}>20 Min</div>
            <p className="text-blue-200">Average installation time, start to finish. No carpenter required.</p>
          </div>
        </div>
      </section>

      {/* Power options */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold" style={{ color: '#1B3A6B' }}>
              Power Options
            </h2>
            <p className="mt-2 text-gray-600">Choose the setup that works for your space.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {POWER_OPTIONS.map((opt, i) => {
              const statusStyles = {
                green: { bg: '#dcfce7', text: '#16a34a' },
                blue: { bg: '#dbeafe', text: '#1d4ed8' },
                orange: { bg: '#fff7ed', text: '#ea580c' },
              };
              const ss = statusStyles[opt.statusColor];
              return (
                <div key={i} className="bg-white rounded-xl p-7 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: '#f0f4ff', color: '#1B3A6B' }}
                  >
                    {opt.icon}
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-bold text-lg" style={{ color: '#1B3A6B' }}>{opt.title}</h3>
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: ss.bg, color: ss.text }}
                    >
                      {opt.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{opt.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold" style={{ color: '#1B3A6B' }}>
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-gray-600">Everything you need to know before you install.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden shadow-sm"
                style={{ border: openFaq === i ? '1.5px solid #E85D20' : '1.5px solid transparent' }}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-gray-800 pr-4">{faq.q}</span>
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                    style={{
                      backgroundColor: openFaq === i ? '#E85D20' : '#f0f4ff',
                      color: openFaq === i ? 'white' : '#1B3A6B',
                    }}
                  >
                    <svg
                      className="w-4 h-4 transition-transform"
                      style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <div className="h-px bg-gray-100 mb-4" />
                    <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-600 mb-4">Still have questions? We're here to help.</p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#E85D20' }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
