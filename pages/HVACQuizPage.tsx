import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Thermometer, Clock, CheckCircle, Award } from 'lucide-react';
import { HVACQuiz } from '../components/HVACQuiz';
import { submitToolLead } from '../services/toolLeadService';

const HVACQuizPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    try {
      console.log('📋 HVAC Quiz - Submitting lead:', data.email);
      const result = await submitToolLead({
        toolType: 'hvac_quiz',
        niche: 'hvac',
        contactInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
        },
        toolData: {
          quizAnswers: data.answers,
          resultScore: data.result.score,
          resultUrgency: data.result.urgency,
          resultTitle: data.result.title,
          estimatedSavings: data.result.estimatedSavings,
          recommendations: data.result.recommendations,
        },
      });
      console.log('📋 HVAC Quiz - Result:', result);
      if (!result.success) {
        console.warn('⚠️ HVAC Quiz lead may not have been saved properly');
      }
    } catch (error) {
      console.error('❌ Error submitting HVAC Quiz lead:', error);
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
              <Thermometer className="w-4 h-4" />
              Free HVAC Assessment
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Is It Time to Replace Your HVAC?
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Take our 2-minute quiz to find out if your system needs replacement 
              or if maintenance can extend its life.
            </p>
          </div>

          {/* Quiz Component */}
          <HVACQuiz onComplete={handleComplete} />

          {/* Benefits */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Clock className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Just 2 Minutes</h3>
              <p className="text-sm text-slate-400">Quick assessment gets you answers fast</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <Award className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Expert-Designed</h3>
              <p className="text-sm text-slate-400">Quiz developed with certified HVAC technicians</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 text-center border border-white/10">
              <CheckCircle className="w-10 h-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-2">Personalized Results</h3>
              <p className="text-sm text-slate-400">Get recommendations tailored to your situation</p>
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-16 bg-slate-900 rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Signs Your HVAC May Need Replacement</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'System is over 10-15 years old',
                'Energy bills keep increasing',
                'Frequent and costly repairs',
                'Uneven temperatures in rooms',
                'Strange noises or smells',
                'Poor humidity control',
                'Excessive dust in your home',
                'System runs constantly',
              ].map((sign, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span className="text-slate-300">{sign}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HVACQuizPage;
