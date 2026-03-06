import React from 'react';
import { useNavigate } from 'react-router-dom';
import RoofEstimatorPro, { RoofLead } from '../components/RoofEstimatorPro';

const FreeRoofEstimate: React.FC = () => {
  const navigate = useNavigate();

  // Note: RoofEstimatorPro already handles saving to Firebase and sending emails
  // via saveToolLead in toolLeadService. This callback is just for additional actions.
  const handleLeadCapture = async (lead: RoofLead) => {
    console.log('📋 Roof estimate lead captured:', {
      name: lead.name,
      email: lead.email,
      roofSize: lead.roofSize,
      material: lead.material,
      estimate: lead.estimatedCost
    });
    // Lead is already saved and emails sent by RoofEstimatorPro
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Free Instant Estimate • No Obligation
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              Get Your <span className="gradient-text">Roof Estimate</span>
              <br />in 60 Seconds
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Use our satellite-powered estimator to see your roof size and get an instant price range. 
              No climbing, no waiting, no sales pitch.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {[
              { icon: '🛡️', text: '100% Free' },
              { icon: '🔒', text: 'No Commitment' },
              { icon: '⚡', text: 'AI-Powered' },
              { icon: '📍', text: 'Satellite Accuracy' },
              { icon: '📐', text: 'Draw to Measure' },
            ].map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-400 text-sm">
                <span className="text-lg">{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>

          {/* Estimator Component */}
          <RoofEstimatorPro onLeadCapture={handleLeadCapture} />

          {/* How It Works */}
          <div className="mt-16 pt-16 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-center mb-8">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                {
                  step: '1',
                  title: 'Enter Address',
                  description: 'We locate your property via satellite',
                  icon: '📍',
                },
                {
                  step: '2',
                  title: 'Draw to Measure',
                  description: 'Trace your roof for precise sq ft',
                  icon: '✏️',
                },
                {
                  step: '3',
                  title: 'Set Details',
                  description: 'Pitch, material, and preferences',
                  icon: '⚙️',
                },
                {
                  step: '4',
                  title: 'Get Estimate',
                  description: 'Instant pricing with breakdown',
                  icon: '💰',
                },
                {
                  step: '5',
                  title: 'AI Analysis',
                  description: 'Professional recommendations',
                  icon: '🤖',
                },
                {
                  step: '6',
                  title: 'Get Quotes',
                  description: 'Connect with local pros',
                  icon: '📞',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-3 text-2xl">
                    {item.icon}
                  </div>
                  <div className="text-amber-500 font-bold text-sm mb-1">Step {item.step}</div>
                  <h3 className="font-bold text-white text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Features Highlight */}
          <div className="mt-16 pt-16 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-center mb-8">Professional-Grade Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="glass-morphism rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">Satellite Measurement</h3>
                <p className="text-sm text-slate-400">Draw directly on satellite imagery to measure your exact roof area with precision.</p>
              </div>
              <div className="glass-morphism rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">AI-Powered Analysis</h3>
                <p className="text-sm text-slate-400">Get professional assessments, material recommendations, and detailed cost breakdowns.</p>
              </div>
              <div className="glass-morphism rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">Detailed Reports</h3>
                <p className="text-sm text-slate-400">Download comprehensive reports with itemized costs, timelines, and contractor questions.</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16 pt-16 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-center mb-8">Common Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  q: 'Is this estimate accurate?',
                  a: 'Our estimates are based on industry-standard pricing and your specific roof details. Actual quotes from contractors may vary by 10-20% based on inspection.',
                },
                {
                  q: 'Will I be contacted by salespeople?',
                  a: 'Only if you choose to submit your info in the final step. Until then, your browsing is completely private.',
                },
                {
                  q: 'How do you measure my roof?',
                  a: 'We use Google satellite imagery combined with your input about roof pitch and home size to calculate square footage.',
                },
                {
                  q: 'What factors affect roofing cost?',
                  a: 'Main factors include roof size, pitch, material choice, location, and any repairs needed. Our estimate accounts for all of these.',
                },
              ].map((faq, idx) => (
                <div key={idx} className="glass-morphism rounded-xl p-6">
                  <h3 className="font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="glass-morphism rounded-3xl p-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-slate-400 mb-6">
                Join thousands of homeowners who've used our estimator to make informed decisions about their roof.
              </p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all"
              >
                Get My Free Estimate →
              </button>
            </div>
          </div>

          {/* Back to Home Link */}
          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to EliteLeads
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
          <p>© 2024 EliteLeads. Free Roof Estimator Tool.</p>
          <p className="mt-2">
            This is an estimate only. Actual costs may vary. Always get multiple quotes from licensed contractors.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default FreeRoofEstimate;
