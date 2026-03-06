import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, HelpCircle, CheckCircle, Zap } from 'lucide-react';
import { SolarQuiz } from '../components/SolarQuiz';
import { submitToolLead } from '../services/toolLeadService';

const SolarQuizPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    console.log('📋 Solar Quiz - Submitting lead:', data.email);
    const result = await submitToolLead({
      toolType: 'solar_quiz',
      niche: 'solar',
      contactInfo: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
      },
      toolData: {
        answers: data.answers,
        result: data.result,
      },
    });
    console.log('📋 Solar Quiz - Result:', result);
    if (!result.success) {
      console.warn('⚠️ Solar Quiz lead may not have been saved properly');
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
            <HelpCircle className="w-4 h-4" />
            Free Solar Assessment Quiz
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Is Your Home Solar Ready?
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Take this quick quiz to find out if solar is right for your home. Get your personalized readiness score in 2 minutes.
          </p>
        </div>

        {/* Quiz */}
        <SolarQuiz onComplete={handleComplete} />

        {/* Benefits Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Quick Assessment</h3>
            <p className="text-slate-400 text-sm">
              Just 6 simple questions to determine if your home is a good candidate for solar.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Personalized Score</h3>
            <p className="text-slate-400 text-sm">
              Get a solar readiness score with specific recommendations for your situation.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Sun className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Expert Guidance</h3>
            <p className="text-slate-400 text-sm">
              Connect with qualified solar installers who can answer all your questions.
            </p>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-slate-900/50 rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            What Makes a Home Solar Ready?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Roof in Good Condition</h3>
                <p className="text-slate-400 text-sm">
                  Your roof should have at least 15 years of life remaining before installation.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Good Sun Exposure</h3>
                <p className="text-slate-400 text-sm">
                  South-facing roof with minimal shade produces the most energy.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Adequate Energy Bills</h3>
                <p className="text-slate-400 text-sm">
                  Higher electric bills mean greater savings potential with solar.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Homeownership</h3>
                <p className="text-slate-400 text-sm">
                  You need to own your home to install solar panels (community solar available for renters).
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/30 border-t border-white/10 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 EliteLeads. This quiz provides general guidance only.</p>
        </div>
      </footer>
    </div>
  );
};

export default SolarQuizPage;
