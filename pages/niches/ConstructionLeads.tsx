import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LeadForm from '../../components/LeadForm';
import SmartAdvisor from '../../components/SmartAdvisor';
import ROICalculator from '../../components/ROICalculator';
import { LeadFormData, AIStrategyResponse, Industry } from '../../types';
import { generateBusinessStrategy } from '../../services/geminiService';
import { saveLeadWithTracking, saveAIStrategy } from '../../services/firebase';
import { sendWelcomeSequence } from '../../services/emailSequenceService';
import { LeadTracking } from '../../types/tracking';

// Construction-specific configuration
const NICHE_CONFIG = {
  name: 'General Construction',
  tagline: 'Exclusive Leads for General Contractors',
  headline: 'Get More Construction Projects',
  subheadline: 'High-value home additions, renovations, and new construction leads delivered exclusively to your business. Projects $15K and above.',
  accentColor: 'orange',
  stats: {
    avgLeadValue: '$28,000',
    closeRate: '28%',
    leadsDelivered: '32K+'
  },
  services: [
    {
      title: 'Home Additions',
      description: 'Room additions, second stories, and garage conversions. Homeowners expanding their living space.',
      icon: '🏗️'
    },
    {
      title: 'Kitchen Remodeling',
      description: 'Complete kitchen renovations, cabinet installations, and layout changes. High-margin projects.',
      icon: '🍳'
    },
    {
      title: 'Bathroom Renovation',
      description: 'Master bath remodels, shower conversions, and accessibility upgrades. Quick turnaround projects.',
      icon: '🚿'
    },
    {
      title: 'Basement Finishing',
      description: 'Unfinished to finished basement conversions. Entertainment rooms, home offices, and guest suites.',
      icon: '🏠'
    },
    {
      title: 'Structural Repairs',
      description: 'Foundation work, load-bearing modifications, and structural reinforcement. Essential repairs.',
      icon: '🔨'
    },
    {
      title: 'New Construction',
      description: 'Custom home builds and spec homes. Large-scale projects with serious buyers.',
      icon: '📐'
    }
  ],
  testimonials: [
    {
      quote: "We closed a $75K addition in our second week. These leads are serious homeowners, not tire-kickers.",
      name: "Robert Chen",
      company: "Summit Builders",
      location: "Denver, CO"
    },
    {
      quote: "The pre-qualification is real. Every lead has budget, timeline, and knows what they want. Game changer.",
      name: "Maria Santos",
      company: "Santos Construction Group",
      location: "Houston, TX"
    }
  ],
  faqs: [
    {
      question: 'What types of construction leads do you generate?',
      answer: 'We focus on high-value projects: home additions ($25K+), full kitchen/bath remodels ($15K+), basement finishing, and new construction. We filter out handyman jobs and small repairs.'
    },
    {
      question: 'How are construction leads qualified?',
      answer: 'Every lead is verified for: project scope and budget ($15K minimum), property ownership, timeline within 3-6 months, financing status, and decision-maker availability.'
    },
    {
      question: 'What geographic areas do you cover?',
      answer: 'We generate leads in major metro areas across the US. We can target specific zip codes, cities, or counties based on your service area and licensing.'
    },
    {
      question: 'How quickly do I receive leads?',
      answer: 'Leads are delivered in real-time via SMS and email. You get the homeowner\'s project details within minutes of their inquiry.'
    }
  ]
};

const ConstructionLeads: React.FC = () => {
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);
  const [strategyResult, setStrategyResult] = useState<AIStrategyResponse | null>(null);
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsAdvisorLoading(true);
    let newTrackingId = `CL-${Date.now().toString(36).toUpperCase()}`;
    
    try {
      data.industry = Industry.CONSTRUCTION;
      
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
      
      try {
        const result = await saveLeadWithTracking(data);
        newTrackingId = result.trackingId;
        leadForEmail.id = result.docId;
      } catch (firebaseError) {
        console.warn("Firebase save failed:", firebaseError);
      }
      
      setTrackingId(newTrackingId);
      const trackingUrl = `${window.location.origin}/tracking/${newTrackingId}`;
      await sendWelcomeSequence(leadForEmail, trackingUrl);
      
      const result = await generateBusinessStrategy(data.industry, data.monthlyRevenue, data.company);
      setStrategyResult(result);
      
      if (result && result.summary) {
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
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                {NICHE_CONFIG.tagline}
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[1.1]">
                Get More{' '}
                <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                  Construction Projects
                </span>
              </h1>

              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
                {NICHE_CONFIG.subheadline}
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-orange-400">{NICHE_CONFIG.stats.avgLeadValue}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg. Lead Value</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-orange-400">{NICHE_CONFIG.stats.closeRate}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Close Rate</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-orange-400">{NICHE_CONFIG.stats.leadsDelivered}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Leads Delivered</div>
                </div>
              </div>

              {/* Construction Image */}
              <div className="mt-10 rounded-2xl overflow-hidden border border-orange-500/20 shadow-2xl shadow-orange-500/10">
                <img 
                  src="/images/construction.png" 
                  alt="Construction project" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div id="capture-form" className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass-morphism rounded-3xl p-8 border border-orange-500/20">
                <h3 className="text-xl font-bold mb-6 text-center">Get Your Free Growth Plan</h3>
                <LeadForm onSubmit={handleFormSubmit} isLoading={isAdvisorLoading} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {(strategyResult || isAdvisorLoading) && (
        <section className="py-20 bg-slate-900/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SmartAdvisor strategy={strategyResult} isLoading={isAdvisorLoading} />
          </div>
        </section>
      )}

      {/* Services Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Construction <span className="text-orange-400">Lead Types</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We focus on high-value projects that maximize your ROI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NICHE_CONFIG.services.map((service, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-orange-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              How It <span className="text-orange-400">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Define Your Services', desc: 'Tell us what projects you specialize in' },
              { step: '02', title: 'We Generate Leads', desc: 'Targeted campaigns find homeowners ready to build' },
              { step: '03', title: 'Leads Are Qualified', desc: 'Budget, scope, and timeline verified' },
              { step: '04', title: 'Delivered To You Only', desc: 'Exclusive leads sent instantly' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-400 font-black text-xl">{item.step}</span>
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              General Contractors <span className="text-orange-400">Love Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NICHE_CONFIG.testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-slate-300 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-slate-500 text-sm">{testimonial.company} • {testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <ROICalculator
        niche="General Construction"
        accentColor="orange"
        avgLeadValue={28000}
        ourCloseRate={28}
        leadsPerMonth={30}
      />

      {/* Free Construction Tools Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-6">
              🛠️ Free Planning Tools
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Free Construction <span className="text-orange-400">Planning Tools</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Help your clients plan their projects with our free estimation and planning tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Tool 1: Construction Cost Estimator */}
            <Link 
              to="/tools/construction-estimator"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors">
                <span className="text-2xl">🏗️</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-orange-400 transition-colors">
                Project Cost Estimator
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Get instant ballpark estimates for any renovation or construction project.
              </p>
              <span className="text-orange-400 text-sm font-semibold flex items-center gap-1">
                Try Now 
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            {/* Tool 2: Renovation ROI Calculator */}
            <Link 
              to="/tools/renovation-roi"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-emerald-400 transition-colors">
                Renovation ROI Calculator
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                See how much value your renovation will add to your home.
              </p>
              <span className="text-emerald-400 text-sm font-semibold flex items-center gap-1">
                Calculate ROI 
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            {/* Tool 3: Pre-Construction Checklist */}
            <Link 
              to="/tools/construction-checklist"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4 group-hover:bg-amber-500/30 transition-colors">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-amber-400 transition-colors">
                Pre-Construction Checklist
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                15-point checklist to ensure you're ready before breaking ground.
              </p>
              <span className="text-amber-400 text-sm font-semibold flex items-center gap-1">
                Get Checklist 
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            {/* Tool 4: Financing Pre-Check */}
            <Link 
              to="/tools/construction-financing"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                <span className="text-2xl">💳</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">
                Financing Pre-Check
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Explore HELOC, home equity, and loan options for your project.
              </p>
              <span className="text-blue-400 text-sm font-semibold flex items-center gap-1">
                Check Options 
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Frequently Asked <span className="text-orange-400">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {NICHE_CONFIG.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-bold mb-2">{faq.question}</h4>
                <p className="text-slate-400 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500/10 to-amber-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Fill Your <span className="text-orange-400">Pipeline</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Get exclusive construction leads delivered to your phone. Start closing more high-value projects today.
          </p>
          <a 
            href="#capture-form"
            className="inline-block bg-orange-500 hover:bg-orange-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-orange-500/25"
          >
            GET YOUR FREE GROWTH PLAN
          </a>
        </div>
      </section>
    </div>
  );
};

export default ConstructionLeads;
