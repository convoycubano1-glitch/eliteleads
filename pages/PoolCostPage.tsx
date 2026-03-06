import React from 'react';
import { Link } from 'react-router-dom';
import PoolCostCalculator from '../components/PoolCostCalculator';

const PoolCostPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-12">
            <Link to="/" className="text-2xl font-bold text-white">
              Elite<span className="text-cyan-400">Leads</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link 
                to="/tools/pool-quiz" 
                className="text-slate-400 hover:text-white transition-colors hidden md:block"
              >
                Pool Quiz
              </Link>
              <Link 
                to="/tools/pool-checklist" 
                className="text-slate-400 hover:text-white transition-colors hidden md:block"
              >
                Checklist
              </Link>
              <Link 
                to="/industries/pool-spa" 
                className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
              >
                Pool & Spa Services
              </Link>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {[
              { icon: '🏊', text: 'Pool Cost Calculator' },
              { icon: '🔒', text: 'No Obligation' },
              { icon: '⚡', text: 'Instant Estimate' },
              { icon: '📍', text: 'Local Contractors' },
              { icon: '✅', text: 'Free Quotes' },
            ].map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-400 text-sm">
                <span className="text-lg">{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>

          {/* Calculator Component */}
          <PoolCostCalculator />

          {/* How It Works */}
          <div className="mt-16 pt-16 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-center text-white mb-8">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: '1',
                  icon: '📐',
                  title: 'Choose Size',
                  description: 'Select your desired pool size and dimensions',
                },
                {
                  step: '2',
                  icon: '🏗️',
                  title: 'Pick Type',
                  description: 'Choose construction type and finish materials',
                },
                {
                  step: '3',
                  icon: '✨',
                  title: 'Add Features',
                  description: 'Select extras like spa, lighting, and heating',
                },
                {
                  step: '4',
                  icon: '💰',
                  title: 'Get Estimate',
                  description: 'Receive instant pricing and connect with pros',
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-cyan-500/20 rounded-full flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <div className="text-sm text-cyan-400 font-medium mb-1">Step {item.step}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Other Tools CTA */}
          <div className="mt-16 pt-16 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-center text-white mb-8">More Pool Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link 
                to="/tools/pool-quiz" 
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-4">🌊</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  Pool Dream Quiz
                </h3>
                <p className="text-slate-400 text-sm">
                  Answer 6 questions to discover your ideal pool and estimated budget.
                </p>
              </Link>
              <Link 
                to="/tools/pool-checklist" 
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  Pre-Construction Checklist
                </h3>
                <p className="text-slate-400 text-sm">
                  10 essential things to check before building your pool.
                </p>
              </Link>
              <Link 
                to="/tools/pool-savings" 
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  Maintenance Savings Calculator
                </h3>
                <p className="text-slate-400 text-sm">
                  Find out how much you can save on pool maintenance costs.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} EliteLeads. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="text-slate-500 hover:text-white text-sm">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-slate-500 hover:text-white text-sm">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PoolCostPage;
