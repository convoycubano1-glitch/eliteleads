import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trees, Shield, Clock, CheckCircle } from 'lucide-react';
import { LandscapingEstimator } from '../components/LandscapingEstimator';
import { submitToolLead } from '../services/toolLeadService';

const LandscapingEstimatorPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    try {
      console.log('📋 Landscaping Estimator - Submitting lead:', data.email);
      const result = await submitToolLead({
        toolType: 'landscaping_estimator',
        niche: 'landscaping',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.zipCode,
        },
        toolData: {
          projectType: data.projectType,
          projectSize: data.projectSize,
          features: data.features,
          timeline: data.timeline,
          propertyType: data.propertyType,
          estimateRange: `$${data.result.lowEstimate.toLocaleString()} - $${data.result.highEstimate.toLocaleString()}`,
          projectDuration: data.result.timeline,
          monthlyPayment: data.result.monthlyPayment,
          valueAdded: data.result.valueIncrease,
        },
      });
      console.log('📋 Landscaping Estimator - Result:', result);
      if (!result.success) {
        console.warn('⚠️ Landscaping Estimator lead may not have been saved properly');
      }
    } catch (error) {
      console.error('❌ Error submitting Landscaping Estimator lead:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <Link 
            to="/landscaping-leads" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Landscaping Services
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Trees className="w-4 h-4" />
              Free Landscaping Estimator
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get Your Project Estimate
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Calculate the cost of your patio, landscape design, or outdoor living project 
              in minutes. No pressure, just accurate estimates.
            </p>
          </div>

          {/* Estimator Component */}
          <LandscapingEstimator onComplete={handleComplete} />

          {/* Trust Indicators */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Shield className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Licensed Contractors</h3>
              <p className="text-sm text-slate-400">All contractors are licensed, insured, and background-checked</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Clock className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Quick Response</h3>
              <p className="text-sm text-slate-400">Get quotes from contractors within 24 hours of your request</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">No Obligation</h3>
              <p className="text-sm text-slate-400">Get your estimate with zero commitment or pressure to buy</p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Common Questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'How accurate is this estimate?',
                  a: 'Our calculator provides a ballpark estimate based on typical costs in your area. Final pricing will depend on site conditions, materials, and design complexity.',
                },
                {
                  q: 'What affects landscaping costs?',
                  a: 'Key factors include project size, material choices, site accessibility, drainage requirements, and any existing features that need removal.',
                },
                {
                  q: 'Does landscaping add home value?',
                  a: 'Yes! Professional landscaping typically adds 10-15% to home value. Our estimate includes the projected value increase for your project.',
                },
              ].map((faq, idx) => (
                <div key={idx} className="bg-slate-900 rounded-xl p-6 border border-white/10">
                  <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandscapingEstimatorPage;
