import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ClipboardCheck, Home } from 'lucide-react';
import { ConstructionChecklist } from '../components/ConstructionChecklist';
import { saveToolLead } from '../services/toolLeadService';

const ConstructionChecklistPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleComplete = async (data: any) => {
    console.log('🏗️ [ConstructionChecklistPage] handleComplete called with data:', data);
    try {
      const result = await saveToolLead({
        toolType: 'construction_checklist',
        niche: 'construction',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
        },
        toolResults: {
          projectType: data.projectType,
          completedItems: data.completedItems,
          totalItems: 15,
          readinessScore: data.score,
        },
      });
      console.log('✅ [ConstructionChecklistPage] Lead saved successfully:', result);
      console.log('📧 [ConstructionChecklistPage] Email sent:', result?.emailSent);
    } catch (error) {
      console.error('❌ [ConstructionChecklistPage] Error saving lead:', error);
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
            <ClipboardCheck className="w-4 h-4" />
            Free Planning Tool
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Pre-Construction Checklist
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Make sure you're fully prepared before breaking ground. 
            This 15-point checklist covers everything you need to start your project right.
          </p>
        </div>

        <ConstructionChecklist onComplete={handleComplete} />

        {/* Tips Section */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">💡 Pro Tips for a Successful Project</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Get everything in writing</strong> - Verbal agreements lead to disputes. Document all changes and decisions.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Budget 15-20% contingency</strong> - Unexpected issues always arise. Be prepared financially.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Verify insurance before work begins</strong> - Don't skip this step. Protect yourself from liability.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Never pay more than 10% upfront</strong> - Legitimate contractors don't require large deposits.</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ConstructionChecklistPage;
