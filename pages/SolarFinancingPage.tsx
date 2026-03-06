import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, CreditCard, Percent, DollarSign, Shield } from 'lucide-react';
import { SolarFinancing } from '../components/SolarFinancing';
import { submitToolLead } from '../services/toolLeadService';

const SolarFinancingPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    console.log('📋 Solar Financing - Submitting lead:', data.email);
    const result = await submitToolLead({
      toolType: 'solar_financing',
      niche: 'solar',
      contactInfo: {
        name: data.name,
        email: data.email,
        phone: data.phone,
      },
      toolData: {
        systemCost: data.systemCost,
        creditScore: data.creditScore,
        annualIncome: data.annualIncome,
        financingPreference: data.financingPreference,
        result: data.result,
      },
    });
    console.log('📋 Solar Financing - Result:', result);
    if (!result.success) {
      console.warn('⚠️ Solar Financing lead may not have been saved properly');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/solar-installations" 
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Solar Installations
            </Link>
            <div className="flex items-center gap-2 text-yellow-500">
              <Sun className="w-6 h-6" />
              <span className="font-bold">SolarLeads</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CreditCard className="w-4 h-4" />
            Free Financing Pre-Check
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solar Financing Options
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Explore your solar financing options without impacting your credit. See estimated rates and monthly payments.
          </p>
        </div>

        {/* Financing Tool */}
        <SolarFinancing onComplete={handleComplete} />

        {/* Benefits Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No Credit Impact</h3>
            <p className="text-slate-400 text-sm">
              Pre-qualification doesn't affect your credit score. Just estimates to help you plan.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Percent className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">30% Tax Credit</h3>
            <p className="text-slate-400 text-sm">
              Federal solar tax credit significantly reduces your out-of-pocket cost.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Multiple Options</h3>
            <p className="text-slate-400 text-sm">
              Compare loans, leases, and PPAs to find the best fit for your situation.
            </p>
          </div>
        </div>

        {/* Financing Options Info */}
        <div className="mt-16 bg-slate-900/50 rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Understanding Solar Financing Options
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-500" />
                Solar Loan
              </h3>
              <ul className="text-slate-400 text-sm space-y-2">
                <li>✓ You own the system</li>
                <li>✓ Claim tax credit yourself</li>
                <li>✓ Adds home value</li>
                <li>✓ Monthly payment replaces electric bill</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-yellow-500" />
                Solar Lease
              </h3>
              <ul className="text-slate-400 text-sm space-y-2">
                <li>✓ $0 down payment</li>
                <li>✓ Fixed monthly payment</li>
                <li>✓ Maintenance included</li>
                <li>✗ No ownership or tax credit</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Percent className="w-5 h-5 text-blue-500" />
                PPA (Power Purchase Agreement)
              </h3>
              <ul className="text-slate-400 text-sm space-y-2">
                <li>✓ $0 down payment</li>
                <li>✓ Pay only for power produced</li>
                <li>✓ Rate typically lower than utility</li>
                <li>✗ No ownership or tax credit</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center text-slate-500 text-sm max-w-2xl mx-auto">
          <p>
            *This is a pre-qualification estimate only and does not constitute a loan offer. 
            Actual rates, terms, and approval are subject to credit review and lender requirements.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/30 border-t border-white/10 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 EliteLeads. This tool provides estimates only, not financial advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default SolarFinancingPage;
