import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Home } from 'lucide-react';
import { ConstructionFinancing } from '../components/ConstructionFinancing';
import { saveToolLead } from '../services/toolLeadService';

const ConstructionFinancingPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleComplete = async (data: any) => {
    console.log('🏗️ [ConstructionFinancingPage] handleComplete called with data:', data);
    try {
      const result = await saveToolLead({
        toolType: 'construction_financing',
        niche: 'construction',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
        },
        toolResults: {
          homeValue: data.homeValue,
          mortgageBalance: data.mortgageBalance,
          projectCost: data.projectCost,
          creditScore: data.creditScore,
          employmentStatus: data.employmentStatus,
          annualIncome: data.annualIncome,
          availableEquity: data.result.availableEquity,
          maxHELOC: data.result.maxHELOC,
          estimatedRate: data.result.estimatedRate,
          recommendedOption: data.result.recommendedOption,
        },
      });
      console.log('✅ [ConstructionFinancingPage] Lead saved successfully:', result);
      console.log('📧 [ConstructionFinancingPage] Email sent:', result?.emailSent);
    } catch (error) {
      console.error('❌ [ConstructionFinancingPage] Error saving lead:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            to="/construction" 
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Construction Leads
          </Link>
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-white">ConstructionLeads</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CreditCard className="w-4 h-4" />
            Free Financing Tool
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Home Improvement Financing Pre-Check
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Explore your financing options before you start your project. 
            See estimated rates and monthly payments for HELOC, home equity loans, and more.
          </p>
        </div>

        <ConstructionFinancing onComplete={handleComplete} />

        {/* Financing Options Info */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">Understanding Your Options</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-medium text-blue-400 mb-2">HELOC</h4>
                <p className="text-sm text-slate-400">
                  A Home Equity Line of Credit offers flexible, revolving access to funds. 
                  Draw what you need, when you need it. Variable rates.
                </p>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4">
                <h4 className="font-medium text-indigo-400 mb-2">Home Equity Loan</h4>
                <p className="text-sm text-slate-400">
                  A lump sum loan with fixed rates and predictable monthly payments. 
                  Good for projects with defined costs.
                </p>
              </div>
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 className="font-medium text-purple-400 mb-2">Cash-Out Refinance</h4>
                <p className="text-sm text-slate-400">
                  Replace your mortgage with a larger one and pocket the difference. 
                  Often offers the lowest rates.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <h4 className="font-medium text-white mb-2">Personal Loan</h4>
                <p className="text-sm text-slate-400">
                  No home equity required. Faster approval but higher rates. 
                  Best for smaller projects under $50K.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ConstructionFinancingPage;
