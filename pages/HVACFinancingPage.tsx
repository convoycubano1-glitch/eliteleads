import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Shield, Clock, CheckCircle } from 'lucide-react';
import { HVACFinancing } from '../components/HVACFinancing';
import { submitToolLead } from '../services/toolLeadService';

const HVACFinancingPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    try {
      console.log('📋 HVAC Financing - Submitting lead:', data.email);
      const result = await submitToolLead({
        toolType: 'hvac_financing',
        niche: 'hvac',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
        },
        toolData: {
          projectCost: data.projectCost,
          creditScore: data.creditScore,
          annualIncome: data.annualIncome,
          homeOwnership: data.homeOwnership,
          financingPreference: data.financingPreference,
          preQualifiedAmount: data.result.maxLoanAmount,
          estimatedMonthlyPayment: data.result.monthlyPayment,
          estimatedAPR: data.result.apr,
          approved: data.result.approved,
          financingOptions: data.result.options,
        },
      });
      console.log('📋 HVAC Financing - Result:', result);
      if (!result.success) {
        console.warn('⚠️ HVAC Financing lead may not have been saved properly');
      }
    } catch (error) {
      console.error('❌ Error submitting HVAC Financing lead:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <Link 
            to="/hvac-leads" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to HVAC Services
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <CreditCard className="w-4 h-4" />
              Free Financing Pre-Check
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              HVAC Financing Options
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              See if you qualify for 0% financing and low monthly payments. 
              No credit impact to check your options.
            </p>
          </div>

          {/* Financing Component */}
          <HVACFinancing onComplete={handleComplete} />

          {/* Benefits */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Shield className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">No Credit Impact</h3>
              <p className="text-sm text-slate-400">Pre-qualification uses soft pull that won't affect your score</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Clock className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Instant Results</h3>
              <p className="text-sm text-slate-400">See your financing options in under 2 minutes</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Multiple Options</h3>
              <p className="text-sm text-slate-400">Compare different terms and find what works for you</p>
            </div>
          </div>

          {/* Financing Options Section */}
          <div className="mt-16 bg-slate-900 rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">HVAC Financing Options Explained</h2>
            <div className="space-y-6">
              {[
                {
                  title: '0% APR Promotional Financing',
                  desc: 'Pay no interest if you pay off the balance within the promotional period (typically 12-18 months). Great for those who can pay quickly.',
                  tag: 'Best for: Quick payoff',
                },
                {
                  title: 'Standard Financing (5-7 years)',
                  desc: 'Fixed monthly payments with competitive interest rates. Predictable payments make budgeting easy.',
                  tag: 'Best for: Balanced approach',
                },
                {
                  title: 'Extended Term (7-10 years)',
                  desc: 'Lower monthly payments spread over a longer period. Higher total interest but easier on monthly budget.',
                  tag: 'Best for: Low payments',
                },
                {
                  title: 'Same-As-Cash Options',
                  desc: 'No interest charged if paid in full by end of promotional period. Be sure to pay off completely to avoid retroactive interest.',
                  tag: 'Best for: Cash available soon',
                },
              ].map((option, idx) => (
                <div key={idx} className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-white">{option.title}</h3>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                      {option.tag}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm">{option.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 text-center text-xs text-slate-500">
            <p>
              This tool provides estimates only. Actual rates and approval are subject to credit review and lender requirements.
              Not all applicants will qualify. Contact a financing specialist for official terms.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HVACFinancingPage;
