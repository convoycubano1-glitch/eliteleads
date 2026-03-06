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

// HVAC-specific configuration
const NICHE_CONFIG = {
  name: 'HVAC Services',
  tagline: 'Exclusive Leads for HVAC Contractors',
  headline: 'Get More HVAC Jobs',
  subheadline: 'Complete system installations, replacements, and emergency repairs. High-intent homeowners ready to buy, not just get quotes.',
  accentColor: 'blue',
  stats: {
    avgLeadValue: '$7,500',
    closeRate: '38%',
    leadsDelivered: '52K+'
  },
  services: [
    {
      title: 'AC Installation',
      description: 'New central air systems, mini-splits, and ductless units. Homeowners upgrading or replacing old systems.',
      icon: '❄️'
    },
    {
      title: 'Heating Systems',
      description: 'Furnace installations, heat pumps, and boiler replacements. Seasonal demand with high urgency.',
      icon: '🔥'
    },
    {
      title: 'Duct Work',
      description: 'New duct installation, repairs, and cleaning. Often bundled with system replacements.',
      icon: '🌀'
    },
    {
      title: 'HVAC Replacement',
      description: 'Full system upgrades and modernization. High-ticket jobs with financing available.',
      icon: '🔄'
    },
    {
      title: 'Emergency Repairs',
      description: 'Urgent AC and heating repairs. High-intent leads needing immediate service.',
      icon: '🚨'
    },
    {
      title: 'Maintenance Plans',
      description: 'Annual service contracts and tune-ups. Recurring revenue opportunities.',
      icon: '🛠️'
    }
  ],
  testimonials: [
    {
      quote: "The emergency leads are gold. Homeowners with broken AC in July don't shop around - they buy.",
      name: "Mike Thompson",
      company: "Arctic Air HVAC",
      location: "Phoenix, AZ"
    },
    {
      quote: "We went from 5 installs a month to 12. The leads come pre-qualified with budget confirmed.",
      name: "Lisa Rodriguez",
      company: "Comfort Zone Heating & Cooling",
      location: "Dallas, TX"
    }
  ],
  faqs: [
    {
      question: 'What types of HVAC leads do you generate?',
      answer: 'We focus on high-value jobs: complete system replacements ($5K-$15K), new installations, and emergency repairs. We filter out minor repairs and maintenance calls unless requested.'
    },
    {
      question: 'How are HVAC leads qualified?',
      answer: 'Every lead is verified for: system age and condition, type of service needed, budget range, home ownership, and timeline urgency. Emergency leads are flagged for immediate follow-up.'
    },
    {
      question: 'Do you generate leads year-round?',
      answer: 'Yes! We generate AC leads in summer and heating leads in winter. We also capture off-season buyers planning ahead, giving you a steady pipeline all year.'
    },
    {
      question: 'How quickly do I receive leads?',
      answer: 'Leads are delivered in real-time via SMS and email. Emergency leads are flagged for immediate attention. You get the homeowner\'s details within minutes.'
    }
  ]
};

const HVACLeads: React.FC = () => {
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);
  const [strategyResult, setStrategyResult] = useState<AIStrategyResponse | null>(null);
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsAdvisorLoading(true);
    let newTrackingId = `HL-${Date.now().toString(36).toUpperCase()}`;
    
    try {
      data.industry = Industry.HVAC;
      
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
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                {NICHE_CONFIG.tagline}
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[1.1]">
                Get More{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                  HVAC Jobs
                </span>
              </h1>

              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
                {NICHE_CONFIG.subheadline}
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-blue-400">{NICHE_CONFIG.stats.avgLeadValue}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg. Lead Value</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-blue-400">{NICHE_CONFIG.stats.closeRate}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Close Rate</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-blue-400">{NICHE_CONFIG.stats.leadsDelivered}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Leads Delivered</div>
                </div>
              </div>
            </div>

            <div id="capture-form" className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass-morphism rounded-3xl p-8 border border-blue-500/20">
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
              HVAC <span className="text-blue-400">Lead Types</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We focus on installation and replacement jobs that maximize your revenue
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NICHE_CONFIG.services.map((service, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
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
              How It <span className="text-blue-400">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Set Your Services', desc: 'Tell us what HVAC work you handle' },
              { step: '02', title: 'We Generate Leads', desc: 'Targeted campaigns find homeowners in need' },
              { step: '03', title: 'Leads Are Qualified', desc: 'System type, budget, and urgency verified' },
              { step: '04', title: 'Instant Delivery', desc: 'Exclusive leads sent to your phone' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-400 font-black text-xl">{item.step}</span>
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free HVAC Planning Tools Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
              Free Resources
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Free HVAC <span className="text-blue-400">Planning Tools</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Help homeowners plan their HVAC upgrade with these free tools. Each one captures qualified leads for contractors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/tools/hvac-cost"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all hover:bg-blue-500/5"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🌡️</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">HVAC Cost Calculator</h3>
              <p className="text-slate-400 text-sm mb-4">Get instant estimates for AC, heating, or full system replacement.</p>
              <span className="text-blue-400 text-sm font-semibold flex items-center gap-1">
                Try it free →
              </span>
            </Link>

            <Link
              to="/tools/hvac-quiz"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all hover:bg-cyan-500/5"
            >
              <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">❄️</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">HVAC Replacement Quiz</h3>
              <p className="text-slate-400 text-sm mb-4">Find out if it's time to replace your HVAC system.</p>
              <span className="text-cyan-400 text-sm font-semibold flex items-center gap-1">
                Take the quiz →
              </span>
            </Link>

            <Link
              to="/tools/hvac-checklist"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all hover:bg-blue-500/5"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">📋</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">HVAC Prep Checklist</h3>
              <p className="text-slate-400 text-sm mb-4">Everything to prepare before your HVAC installation.</p>
              <span className="text-blue-400 text-sm font-semibold flex items-center gap-1">
                Get checklist →
              </span>
            </Link>

            <Link
              to="/tools/hvac-financing"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 transition-all hover:bg-green-500/5"
            >
              <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-green-400 transition-colors">HVAC Financing Check</h3>
              <p className="text-slate-400 text-sm mb-4">See if you qualify for 0% financing on your HVAC project.</p>
              <span className="text-green-400 text-sm font-semibold flex items-center gap-1">
                Check rates →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              HVAC Contractors <span className="text-blue-400">Love Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NICHE_CONFIG.testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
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
        niche="HVAC Services"
        accentColor="blue"
        avgLeadValue={7500}
        ourCloseRate={38}
        leadsPerMonth={50}
      />

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Frequently Asked <span className="text-blue-400">Questions</span>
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
      <section className="py-20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Fill Your <span className="text-blue-400">Schedule</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Get exclusive HVAC leads delivered to your phone. Start closing more installs today.
          </p>
          <a 
            href="#capture-form"
            className="inline-block bg-blue-500 hover:bg-blue-400 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-blue-500/25"
          >
            GET YOUR FREE GROWTH PLAN
          </a>
        </div>
      </section>
    </div>
  );
};

export default HVACLeads;
