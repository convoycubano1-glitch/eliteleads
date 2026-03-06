import React from 'react';
import { Link } from 'react-router-dom';

const steps = [
  {
    number: '01',
    title: 'Tell Us About Your Business',
    description: 'Fill out our simple form with details about your company, service area, and the types of projects you want. This helps us target the exact customers you need.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    )
  },
  {
    number: '02',
    title: 'We Launch Targeted Campaigns',
    description: 'Our marketing experts deploy hyper-targeted ads across Google, Facebook, and local platforms. We capture homeowners actively searching for your services.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    )
  },
  {
    number: '03',
    title: 'Leads Are Pre-Qualified',
    description: 'Every lead goes through our verification process. We confirm project details, budget range, and timeline. You only receive leads that are ready to move forward.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    )
  },
  {
    number: '04',
    title: 'Instant Delivery to Your CRM',
    description: 'Leads are sent directly to your phone and CRM in real-time. You can contact them within minutes while they\'re still hot and ready to talk.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    number: '05',
    title: 'Close Deals & Scale',
    description: 'Focus on what you do best—providing excellent service. As you close more deals, we scale your lead volume to match your growth capacity.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
      </svg>
    )
  }
];

const benefits = [
  { title: 'Exclusive Leads', desc: 'Never shared with competitors' },
  { title: 'Real-Time Delivery', desc: 'Leads delivered within seconds' },
  { title: 'Verified Projects', desc: 'Pre-qualified homeowners only' },
  { title: 'No Long Contracts', desc: 'Month-to-month flexibility' },
  { title: 'CRM Integration', desc: 'Works with your existing tools' },
  { title: 'Dedicated Support', desc: 'Account manager included' }
];

const HowItWorks: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-8">
              Our Process
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
              How <span className="gradient-text">EliteLeads</span> Works
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              From signup to closing deals, our streamlined process delivers qualified leads directly to your business. Here's exactly how we help you grow.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="glass-morphism rounded-3xl p-8 md:p-10 border border-white/5 hover:border-amber-500/30 transition-all group">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
                      {step.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-amber-500 font-black text-sm">{step.number}</span>
                      <h3 className="text-xl md:text-2xl font-bold">{step.title}</h3>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
              Why Contractors <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We're not just another lead gen company. Here's what sets EliteLeads apart.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="glass-morphism p-8 rounded-3xl border border-white/5 hover:border-amber-500/20 transition-all text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h4 className="text-lg font-bold mb-2">{benefit.title}</h4>
                <p className="text-slate-500 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Start Receiving <span className="text-amber-500">Quality Leads</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Join over 500 contractors who have transformed their business with EliteLeads.
          </p>
          <Link 
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-amber-500/25"
          >
            GET STARTED NOW
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
