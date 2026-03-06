import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trees, Clock, CheckCircle, Award } from 'lucide-react';
import { LandscapingQuiz } from '../components/LandscapingQuiz';
import { submitToolLead } from '../services/toolLeadService';

const LandscapingQuizPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    try {
      console.log('📋 Landscaping Quiz - Submitting lead:', data.email);
      const result = await submitToolLead({
        toolType: 'landscaping_quiz',
        niche: 'landscaping',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
        },
        toolData: {
          quizAnswers: data.answers,
          styleResult: data.result.style,
          styleTitle: data.result.title,
          budgetRange: data.result.budgetRange,
          recommendations: data.result.recommendations,
        },
      });
      console.log('📋 Landscaping Quiz - Result:', result);
      if (!result.success) {
        console.warn('⚠️ Landscaping Quiz lead may not have been saved properly');
      }
    } catch (error) {
      console.error('❌ Error submitting Landscaping Quiz lead:', error);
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
              Free Style Quiz
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Discover Your Outdoor Style
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Take our 2-minute quiz to find your perfect landscape design style 
              and get personalized recommendations.
            </p>
          </div>

          {/* Quiz Component */}
          <LandscapingQuiz onComplete={handleComplete} />

          {/* Benefits */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Clock className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Just 2 Minutes</h3>
              <p className="text-sm text-slate-400">Quick quiz gets you personalized results fast</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Award className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Expert-Designed</h3>
              <p className="text-sm text-slate-400">Quiz created with professional landscape designers</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Personalized Results</h3>
              <p className="text-sm text-slate-400">Get recommendations tailored to your preferences</p>
            </div>
          </div>

          {/* Style Preview */}
          <div className="mt-16 bg-slate-900 rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Popular Landscape Styles</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { style: '🌟 Luxury Outdoor Living', desc: 'Premium materials, outdoor kitchens, and entertainment spaces' },
                { style: '🔲 Modern Minimalist', desc: 'Clean lines, low maintenance, architectural plantings' },
                { style: '🌸 Garden Paradise', desc: 'Colorful plantings, perennial beds, natural beauty' },
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                  <h3 className="font-semibold text-white mb-2">{item.style}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandscapingQuizPage;
