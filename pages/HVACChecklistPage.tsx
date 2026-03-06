import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ClipboardCheck, Shield, Clock, CheckCircle } from 'lucide-react';
import { HVACChecklist } from '../components/HVACChecklist';
import { submitToolLead } from '../services/toolLeadService';

const HVACChecklistPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    try {
      console.log('📋 HVAC Checklist - Submitting lead:', data.email);
      const result = await submitToolLead({
        toolType: 'hvac_checklist',
        niche: 'hvac',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
        },
        toolData: {
          completedItems: data.completedItems,
          totalItems: 15,
          completionScore: data.score,
          readinessLevel: data.score >= 80 ? 'Ready' : data.score >= 50 ? 'Almost Ready' : 'Needs Preparation',
        },
      });
      console.log('📋 HVAC Checklist - Result:', result);
      if (!result.success) {
        console.warn('⚠️ HVAC Checklist lead may not have been saved properly');
      }
    } catch (error) {
      console.error('❌ Error submitting HVAC Checklist lead:', error);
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
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <ClipboardCheck className="w-4 h-4" />
              Free HVAC Checklist
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              HVAC Replacement Readiness Checklist
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Prepare for your HVAC upgrade with our comprehensive checklist. 
              Save time and money by being prepared.
            </p>
          </div>

          {/* Checklist Component */}
          <HVACChecklist onComplete={handleComplete} />

          {/* Benefits */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Shield className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Be Prepared</h3>
              <p className="text-sm text-slate-400">Avoid surprises and delays during installation</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Clock className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Save Time</h3>
              <p className="text-sm text-slate-400">Get your project done faster with proper prep</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <CheckCircle className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Get Better Quotes</h3>
              <p className="text-sm text-slate-400">Better prepared = more accurate estimates</p>
            </div>
          </div>

          {/* Tips Section */}
          <div className="mt-16 bg-slate-900 rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Pro Tips for HVAC Replacement</h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Choose the right size',
                  desc: 'An oversized or undersized system wastes energy and money. Ask about Manual J load calculations.',
                },
                {
                  title: 'Consider efficiency ratings',
                  desc: 'Higher SEER ratings (16+) cost more upfront but save money long-term on energy bills.',
                },
                {
                  title: "Don't forget ductwork",
                  desc: 'Leaky or damaged ducts can reduce efficiency by 20-30%. Have them inspected.',
                },
                {
                  title: 'Ask about warranties',
                  desc: 'Look for 10-year parts warranties and ask about labor warranty coverage.',
                },
              ].map((tip, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{tip.title}</h3>
                    <p className="text-slate-400 text-sm">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HVACChecklistPage;
