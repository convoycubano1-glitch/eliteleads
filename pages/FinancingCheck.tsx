import React from 'react';
import FinancingPreCheck from '../components/FinancingPreCheck';

const FinancingCheck: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <FinancingPreCheck />
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Financing Options We Offer
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-green-500/50 transition-colors">
              <div className="text-4xl mb-4">💳</div>
              <h4 className="text-lg font-semibold text-white mb-2">0% APR for 12 Months</h4>
              <p className="text-slate-400 text-sm mb-4">
                Pay off your roof with no interest if paid within 12 months.
              </p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>✓ No interest charges</li>
                <li>✓ Equal monthly payments</li>
                <li>✓ Good credit required</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-amber-500/50">
              <div className="absolute -top-3 right-4 px-3 py-1 bg-amber-500 text-slate-900 text-xs font-bold rounded-full">
                MOST POPULAR
              </div>
              <div className="text-4xl mb-4">📅</div>
              <h4 className="text-lg font-semibold text-white mb-2">Low Monthly Payments</h4>
              <p className="text-slate-400 text-sm mb-4">
                Spread your payments over 60+ months for budget-friendly financing.
              </p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>✓ As low as $99/month</li>
                <li>✓ Fixed rates from 4.99%</li>
                <li>✓ Terms up to 144 months</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-green-500/50 transition-colors">
              <div className="text-4xl mb-4">🏠</div>
              <h4 className="text-lg font-semibold text-white mb-2">Same-As-Cash</h4>
              <p className="text-slate-400 text-sm mb-4">
                No payments and no interest for 18 months if paid in full.
              </p>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>✓ Deferred interest</li>
                <li>✓ Flexible payoff</li>
                <li>✓ High approval rates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Finance */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Why Finance Your Roof?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                🛡️
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Protect Your Investment</h4>
                <p className="text-slate-400 text-sm">
                  Don't wait until a small leak becomes a $50,000 problem. Finance now and protect your home's value.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                💰
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Preserve Cash Flow</h4>
                <p className="text-slate-400 text-sm">
                  Keep your savings for emergencies. Affordable monthly payments fit any budget.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                📈
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Build Credit</h4>
                <p className="text-slate-400 text-sm">
                  Responsible financing and on-time payments can help improve your credit score.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                ⚡
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Act Now, Pay Later</h4>
                <p className="text-slate-400 text-sm">
                  Get your roof fixed immediately while spreading payments over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Trusted Lending Partners</h3>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
            <div className="text-2xl font-bold text-slate-400">GreenSky</div>
            <div className="text-2xl font-bold text-slate-400">Hearth</div>
            <div className="text-2xl font-bold text-slate-400">Service Finance</div>
            <div className="text-2xl font-bold text-slate-400">Synchrony</div>
            <div className="text-2xl font-bold text-slate-400">EnerBank</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Financing FAQs
          </h3>
          <div className="space-y-4">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">Does this pre-check affect my credit score?</h4>
              <p className="text-slate-400 text-sm">
                No. This is a soft inquiry based on the information you provide. A hard credit check only happens if you formally apply for financing.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">What credit score do I need?</h4>
              <p className="text-slate-400 text-sm">
                We work with lenders for all credit types. While 700+ gets the best rates, we have options for scores as low as 550.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">How quickly can I get approved?</h4>
              <p className="text-slate-400 text-sm">
                Most applicants receive a decision within minutes. Funding typically occurs within 2-3 business days after approval.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">Can I pay off early without penalties?</h4>
              <p className="text-slate-400 text-sm">
                Yes! All our financing partners offer no prepayment penalties. Pay off anytime without extra fees.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FinancingCheck;
