import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, ClipboardCheck, CheckCircle, Download } from 'lucide-react';
import { SolarChecklist } from '../components/SolarChecklist';
import { submitToolLead } from '../services/toolLeadService';

const SolarChecklistPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    console.log('📋 Solar Checklist - Submitting lead:', data.email);
    const result = await submitToolLead({
      toolType: 'solar_checklist',
      niche: 'solar',
      contactInfo: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
      },
      toolData: {
        completedItems: data.completedItems,
        score: data.score,
      },
    });
    console.log('📋 Solar Checklist - Result:', result);
    if (!result.success) {
      console.warn('⚠️ Solar Checklist lead may not have been saved properly');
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
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <ClipboardCheck className="w-4 h-4" />
            Free Solar Planning Tool
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solar Readiness Checklist
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Prepare for your solar installation with our comprehensive checklist. Track your progress and get ready to go solar.
          </p>
        </div>

        {/* Checklist */}
        <SolarChecklist onComplete={handleComplete} />

        {/* Benefits Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ClipboardCheck className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">15 Key Items</h3>
            <p className="text-slate-400 text-sm">
              Comprehensive checklist covering everything from home assessment to getting quotes.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Track Progress</h3>
            <p className="text-slate-400 text-sm">
              Check off items as you complete them and see your readiness score improve.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Download className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Download & Share</h3>
            <p className="text-slate-400 text-sm">
              Save your checklist to track progress offline and share with family.
            </p>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mt-16 bg-slate-900/50 rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Typical Solar Installation Timeline
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
              <div className="text-2xl font-bold text-yellow-400 mb-2">Week 1-2</div>
              <div className="text-white font-medium">Consultation</div>
              <p className="text-slate-400 text-sm mt-2">Get quotes, compare options, choose installer</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
              <div className="text-2xl font-bold text-yellow-400 mb-2">Week 2-4</div>
              <div className="text-white font-medium">Design & Permits</div>
              <p className="text-slate-400 text-sm mt-2">System design, permit applications</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
              <div className="text-2xl font-bold text-yellow-400 mb-2">Week 4-6</div>
              <div className="text-white font-medium">Installation</div>
              <p className="text-slate-400 text-sm mt-2">Panels installed in 1-3 days</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 text-center border border-slate-700">
              <div className="text-2xl font-bold text-yellow-400 mb-2">Week 6-8</div>
              <div className="text-white font-medium">Activation</div>
              <p className="text-slate-400 text-sm mt-2">Inspection, grid connection, go live!</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/30 border-t border-white/10 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 EliteLeads. This checklist is for informational purposes.</p>
        </div>
      </footer>
    </div>
  );
};

export default SolarChecklistPage;
