import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CheckoutModal from '../components/CheckoutModal';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Para contratistas que quieren probar sin riesgo',
    price: 997,
    priceDisplay: '997',
    period: '/month',
    setupFee: null,
    setupText: 'No setup fee',
    features: [
      'Up to 15 exclusive leads/month',
      'Phone verified leads',
      'SMS + Email delivery',
      'Basic CRM pipeline',
      'Monthly performance report',
      '1 service area',
      'Email support'
    ],
    notIncluded: [
      'Dedicated account manager',
      'Custom landing page',
      'Weekly strategy calls'
    ],
    cta: 'Start Growing',
    popular: false,
    color: 'emerald'
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'Para empresas que quieren escalar en serio',
    price: 2497,
    priceDisplay: '2,497',
    period: '/month',
    setupFee: 2500,
    setupText: '+$2,500 one-time setup',
    features: [
      'Up to 40 exclusive leads/month',
      'Phone pre-qualified leads',
      'Advanced CRM + automation',
      'Custom landing page',
      'Multi-step follow-up system',
      'Dedicated account manager',
      'Weekly strategy calls',
      'Priority lead delivery',
      'Up to 3 service areas',
      'Real-time analytics dashboard'
    ],
    notIncluded: [],
    cta: 'Scale Your Business',
    popular: true,
    color: 'blue'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Para dominar mercados completos',
    price: 0,
    priceDisplay: 'Custom',
    period: '',
    setupFee: null,
    setupText: '$5,000–$10,000 setup',
    features: [
      'Unlimited exclusive leads',
      'Multi-phone verification',
      'White-label system',
      'Custom landing pages',
      'API access',
      'Multiple service areas',
      'Custom integrations',
      'Competitor tracking',
      'Executive strategy sessions',
      '24/7 priority support'
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    popular: false,
    color: 'red'
  }
];

const faqs = [
  {
    q: 'Why is there a setup fee for Professional and Enterprise?',
    a: 'The setup fee covers building your custom revenue system: landing pages, automation workflows, CRM integrations, and lead qualification processes. This isn\'t just "access" — it\'s infrastructure that generates revenue for years.'
  },
  {
    q: 'What makes your leads exclusive?',
    a: 'Unlike lead aggregators, we never sell the same lead to multiple contractors. Each lead is generated specifically for your business and delivered only to you.'
  },
  {
    q: 'What\'s the difference between monthly and setup?',
    a: 'Monthly = lead flow. Setup = revenue system. The monthly fee keeps leads coming in. The setup fee builds the machine that converts those leads into closed jobs.'
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, all plans are month-to-month after the initial 90 days. No long-term contracts. We earn your business every month.'
  },
  {
    q: 'What if I don\'t get results?',
    a: 'We offer a performance guarantee. If you\'re not seeing quality leads in the first 30 days, we\'ll optimize your system or provide credits.'
  }
];

const Pricing: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectPlan = (plan: typeof plans[0]) => {
    if (plan.id === 'enterprise') {
      // Redirect to contact form for enterprise
      window.location.href = '/#capture-form';
      return;
    }
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Checkout Modal */}
      {selectedPlan && (
        <CheckoutModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          plan={{
            name: selectedPlan.name,
            price: selectedPlan.price,
            priceId: selectedPlan.id
          }}
        />
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-8">
              Transparent Pricing
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
              Invest in <span className="gradient-text">Revenue Systems</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-4">
              Monthly = lead flow. Setup = revenue system.
            </p>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">
              Choose the plan that matches where you are — and where you want to go.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`glass-morphism rounded-3xl p-8 border relative ${
                  plan.popular 
                    ? 'border-amber-500/50 scale-105 lg:scale-110 z-10' 
                    : 'border-white/5'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                {/* Plan Badge */}
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                  plan.color === 'emerald' ? 'bg-emerald-500/20 text-emerald-400' :
                  plan.color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {plan.name}
                </div>

                <div className="mb-6">
                  <p className="text-slate-400 text-sm mb-6">{plan.tagline}</p>
                  <div className="flex items-baseline gap-1 mb-2">
                    {plan.priceDisplay !== 'Custom' && <span className="text-slate-500 text-xl">$</span>}
                    <span className="text-5xl font-black">{plan.priceDisplay}</span>
                    <span className="text-slate-500">{plan.period}</span>
                  </div>
                  <div className={`text-sm font-medium ${
                    plan.setupFee ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {plan.setupText}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-3 text-sm">
                      <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 ${
                        plan.color === 'emerald' ? 'bg-emerald-500/20' :
                        plan.color === 'blue' ? 'bg-blue-500/20' :
                        'bg-red-500/20'
                      }`}>
                        <svg className={`w-3 h-3 ${
                          plan.color === 'emerald' ? 'text-emerald-400' :
                          plan.color === 'blue' ? 'text-blue-400' :
                          'text-red-400'
                        }`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-3 text-sm opacity-50">
                      <div className="w-5 h-5 rounded-full bg-slate-700/50 flex-shrink-0 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                      </div>
                      <span className="text-slate-500">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`block w-full py-4 rounded-xl font-bold text-center transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  {plan.cta}
                </button>

                {/* Hint text */}
                <p className="text-center text-xs text-slate-500 mt-4">
                  {plan.id === 'starter' && '👉 Entry point. Perfect to test quality.'}
                  {plan.id === 'professional' && '👉 Your real revenue engine.'}
                  {plan.id === 'enterprise' && '👉 Sell infrastructure, not just leads.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-morphism rounded-3xl p-8 md:p-12 border border-amber-500/20 text-center">
            <h2 className="text-3xl font-bold mb-4">Calculate Your <span className="text-amber-500">ROI</span></h2>
            <p className="text-slate-400 mb-8">
              Our clients see an average 12.5x return on their investment. With a 28% closing rate on our leads, even a few closed deals can pay for months of service.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="p-6 rounded-2xl bg-white/5">
                <div className="text-3xl font-black text-amber-500">12.5x</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Avg. ROI</div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5">
                <div className="text-3xl font-black text-amber-500">28%</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Closing Rate</div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5">
                <div className="text-3xl font-black text-amber-500">$15K+</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Avg. Job Value</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm">
              Close just 2-3 jobs per month and cover your entire marketing investment.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Pricing <span className="text-amber-500">FAQ</span></h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-morphism rounded-2xl p-6 border border-white/5">
                <h4 className="font-bold mb-2">{faq.q}</h4>
                <p className="text-slate-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to <span className="text-amber-500">Get Started</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Join hundreds of contractors who are growing their business with EliteLeads.
          </p>
          <Link 
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-amber-500/25"
          >
            START YOUR FREE CONSULTATION
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
