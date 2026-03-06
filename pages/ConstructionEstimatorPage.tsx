import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator, Home } from 'lucide-react';
import { ConstructionEstimator } from '../components/ConstructionEstimator';
import { saveToolLead } from '../services/toolLeadService';

const ConstructionEstimatorPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleComplete = async (data: any) => {
    console.log('🏗️ [ConstructionEstimatorPage] handleComplete called with data:', data);
    try {
      const result = await saveToolLead({
        toolType: 'construction_estimator',
        niche: 'construction',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          zipCode: data.zipCode,
        },
        toolResults: {
          projectType: data.projectType,
          squareFootage: data.squareFootage,
          finishLevel: data.finishLevel,
          features: data.features,
          timeline: data.timeline,
          lowEstimate: data.estimate.lowEstimate,
          highEstimate: data.estimate.highEstimate,
          breakdown: data.estimate.breakdown,
          estimatedTimeline: data.estimate.timeline,
        },
      });
      console.log('✅ [ConstructionEstimatorPage] Lead saved successfully:', result);
      console.log('📧 [ConstructionEstimatorPage] Email sent:', result?.emailSent);
    } catch (error) {
      console.error('❌ [ConstructionEstimatorPage] Error saving lead:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            to="/construction" 
            className="flex items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Construction Leads
          </Link>
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-orange-500" />
            <span className="font-bold text-white">ConstructionLeads</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Calculator className="w-4 h-4" />
            Free Estimation Tool
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Construction Cost Estimator
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Get an instant ballpark estimate for your renovation or construction project. 
            Compare costs and plan your budget with confidence.
          </p>
        </div>

        <ConstructionEstimator onComplete={handleComplete} />

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 mb-4">Trusted by homeowners nationwide</p>
          <div className="flex justify-center gap-8 text-slate-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">32K+</div>
              <div className="text-sm">Projects Estimated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">4.8★</div>
              <div className="text-sm">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">500+</div>
              <div className="text-sm">Verified Contractors</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ConstructionEstimatorPage;
