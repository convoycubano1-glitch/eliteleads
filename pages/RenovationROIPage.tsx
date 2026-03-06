import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Home } from 'lucide-react';
import { RenovationROI } from '../components/RenovationROI';
import { saveToolLead } from '../services/toolLeadService';

const RenovationROIPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleComplete = async (data: any) => {
    console.log('🏗️ [RenovationROIPage] handleComplete called with data:', data);
    try {
      const result = await saveToolLead({
        toolType: 'renovation_roi',
        niche: 'construction',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
        },
        toolResults: {
          homeValue: data.homeValue,
          projectType: data.projectType,
          investmentAmount: data.investmentAmount,
          location: data.location,
          roiPercentage: data.result.roiPercentage,
          valueAdded: data.result.valueAdded,
          netGain: data.result.netGain,
          marketComparison: data.result.marketComparison,
        },
      });
      console.log('✅ [RenovationROIPage] Lead saved successfully:', result);
      console.log('📧 [RenovationROIPage] Email sent:', result?.emailSent);
    } catch (error) {
      console.error('❌ [RenovationROIPage] Error saving lead:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            to="/construction" 
            className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Construction Leads
          </Link>
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-emerald-500" />
            <span className="font-bold text-white">ConstructionLeads</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            Free ROI Calculator
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Renovation ROI Calculator
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Discover how much value your renovation will add to your home. 
            Make informed decisions with real market data.
          </p>
        </div>

        <RenovationROI onComplete={handleComplete} />

        {/* Info Section */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-3">Understanding ROI</h3>
            <p className="text-slate-400 text-sm mb-4">
              Return on Investment (ROI) for home renovations measures how much value a project 
              adds compared to its cost. A 100% ROI means you recoup your entire investment at sale.
            </p>
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <div className="font-bold text-green-400">75%+</div>
                <div className="text-slate-400">Excellent ROI</div>
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                <div className="font-bold text-yellow-400">50-75%</div>
                <div className="text-slate-400">Good ROI</div>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-3">
                <div className="font-bold text-orange-400">&lt;50%</div>
                <div className="text-slate-400">Lifestyle Value</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RenovationROIPage;
