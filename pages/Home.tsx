import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Results from '../components/Results';
import FAQ from '../components/FAQ';
import LeadForm from '../components/LeadForm';
import SmartAdvisor from '../components/SmartAdvisor';
import { LeadFormData, AIStrategyResponse } from '../types';
import { generateBusinessStrategy } from '../services/geminiService';
import { saveLeadWithTracking, saveAIStrategy } from '../services/firebase';
import { sendWelcomeSequence, sendAdminNewLeadNotification } from '../services/emailSequenceService';
import { LeadTracking } from '../types/tracking';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);
  const [strategyResult, setStrategyResult] = useState<AIStrategyResponse | null>(null);
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const scrollToForm = () => {
    const element = document.getElementById('capture-form');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsAdvisorLoading(true);
    let newTrackingId = `RL-${Date.now().toString(36).toUpperCase()}`;
    
    try {
      // Create lead tracking object for emails first
      const leadForEmail: LeadTracking = {
        id: 'temp-' + Date.now(),
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        industry: data.industry,
        status: 'received',
        createdAt: new Date(),
        updatedAt: new Date(),
        emailSequence: [],
        timeline: []
      };
      
      // Try to save to Firebase (but don't block on failure)
      try {
        const result = await saveLeadWithTracking(data);
        newTrackingId = result.trackingId;
        leadForEmail.id = result.docId;
      } catch (firebaseError) {
        console.warn("Firebase save failed, continuing with emails:", firebaseError);
      }
      
      setTrackingId(newTrackingId);
      
      // Build tracking URL
      const trackingUrl = `${window.location.origin}/tracking/${newTrackingId}`;
      
      // Send welcome email sequence and admin notification
      console.log("📧 Sending emails for:", data.email);
      const emailResult = await sendWelcomeSequence(leadForEmail, trackingUrl);
      console.log("📧 Email result:", emailResult);
      
      // Generate AI strategy
      const result = await generateBusinessStrategy(data.industry, data.monthlyRevenue, data.company);
      setStrategyResult(result);
      
      // Save AI strategy to lead record (only if Firebase worked)
      if (result && result.summary && newTrackingId.startsWith('RL-')) {
        try {
          const fullStrategy = `${result.summary}\n\nKey Steps:\n${result.keySteps.join('\n')}\n\nMarket Insight: ${result.marketInsight}\n\nEstimated Growth: ${result.estimatedGrowth}`;
          await saveAIStrategy(newTrackingId, fullStrategy);
        } catch (e) {
          console.warn("Could not save AI strategy:", e);
        }
      }
    } catch (error) {
      console.error("Error processing form:", error);
    } finally {
      setIsAdvisorLoading(false);
    }
  };

  return (
    <>
      <Hero onCtaClick={scrollToForm} />
      
      <section id="services" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
              Industries We <span className="gradient-text">Dominate</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              We are not a generalist agency. We specialize in high-value industries where every lead counts towards a massive contract.
            </p>
          </div>
          <Services />
        </div>
      </section>

      <section id="results" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Results />
        </div>
      </section>

      {/* Free Tools Section */}
      <section id="free-tools" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              100% FREE Tools for Homeowners
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
              <span className="gradient-text">AI-Powered</span> Roofing Tools
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Give your potential customers instant answers with our free tools.
              <span className="text-amber-400 font-medium"> You capture qualified leads, we deliver the technology.</span>
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Tool 1: Roof Estimator */}
            <div className="group bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-amber-500/50 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-amber-500/10">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">🏠</div>
              <h3 className="text-xl font-bold text-white mb-2">Roof Estimator Pro</h3>
              <p className="text-slate-400 text-sm mb-4">Satellite-powered instant roof measurements with price estimates by material type.</p>
              <ul className="text-sm text-slate-500 space-y-1 mb-6">
                <li>✓ Satellite imagery</li>
                <li>✓ Draw your roof</li>
                <li>✓ Instant pricing</li>
              </ul>
              <button
                onClick={() => navigate('/free-roof-estimate')}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                Try It Free
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Tool 2: Storm Damage Checker */}
            <div className="group bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/10">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">⛈️</div>
              <h3 className="text-xl font-bold text-white mb-2">Storm Damage Check</h3>
              <p className="text-slate-400 text-sm mb-4">Check if your property was affected by recent storms and if you qualify for insurance claims.</p>
              <ul className="text-sm text-slate-500 space-y-1 mb-6">
                <li>✓ Storm history lookup</li>
                <li>✓ Insurance deadline alerts</li>
                <li>✓ Damage assessment</li>
              </ul>
              <button
                onClick={() => navigate('/storm-damage')}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold rounded-xl hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                Check Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Tool 3: Financing Pre-Check */}
            <div className="group bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-green-500/50 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-green-500/10">
              <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">💰</div>
              <h3 className="text-xl font-bold text-white mb-2">Financing Pre-Check</h3>
              <p className="text-slate-400 text-sm mb-4">Pre-qualify for roof financing in 60 seconds. No credit impact guaranteed.</p>
              <ul className="text-sm text-slate-500 space-y-1 mb-6">
                <li>✓ No credit check</li>
                <li>✓ See monthly payments</li>
                <li>✓ Multiple options</li>
              </ul>
              <button
                onClick={() => navigate('/financing')}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                Pre-Qualify
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Tool 4: AI Roof Health Scan */}
            <div className="group bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">📸</div>
              <h3 className="text-xl font-bold text-white mb-2">AI Roof Health Scan</h3>
              <p className="text-slate-400 text-sm mb-4">Upload a photo of your roof and get an instant AI-powered condition analysis.</p>
              <ul className="text-sm text-slate-500 space-y-1 mb-6">
                <li>✓ Photo analysis</li>
                <li>✓ Issue detection</li>
                <li>✓ Repair estimates</li>
              </ul>
              <button
                onClick={() => navigate('/roof-scan')}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-xl hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                Scan Roof
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-slate-400 mb-4">These tools are completely free and help you capture more qualified leads</p>
            <button
              onClick={() => navigate('/industries')}
              className="px-8 py-4 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              See All Industries We Serve
            </button>
          </div>
        </div>
      </section>

      <section id="capture-form" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent -z-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-morphism rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Ready to scale?</h2>
                <p className="text-slate-400 mb-8">
                  Complete the form and instantly receive a personalized marketing strategy generated by our AI specialized in home services and construction.
                </p>
                <ul className="space-y-4">
                  {['Exclusive Leads', 'Phone Pre-Qualified', 'Direct CRM Integration', 'No Long-Term Contracts'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center">
                        <svg className="w-3 h-3 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 14.14L8.707 15.414a1 1 0 01-1.414 0L4.293 11.707a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <LeadForm onSubmit={handleFormSubmit} isLoading={isAdvisorLoading} />
            </div>
          </div>
        </div>
      </section>

      {(strategyResult || isAdvisorLoading) && (
        <section id="ai-advisor" className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SmartAdvisor strategy={strategyResult} isLoading={isAdvisorLoading} />
            
            {/* Tracking Link */}
            {trackingId && !isAdvisorLoading && (
              <div className="mt-12 text-center">
                <div className="inline-block p-6 glass-morphism rounded-2xl border border-amber-500/20">
                  <p className="text-slate-400 mb-3">Track your campaign progress:</p>
                  <div className="flex items-center gap-4 justify-center">
                    <code className="px-4 py-2 bg-slate-900 rounded-lg text-amber-400 font-mono">
                      {trackingId}
                    </code>
                    <button
                      onClick={() => navigate(`/tracking/${trackingId}`)}
                      className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition-colors"
                    >
                      View Progress →
                    </button>
                  </div>
                  <p className="text-slate-500 text-sm mt-3">
                    A tracking link has also been sent to your email
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section id="faq" className="py-24 bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQ />
        </div>
      </section>
    </>
  );
};

export default Home;
