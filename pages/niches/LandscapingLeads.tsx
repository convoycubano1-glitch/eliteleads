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

// Landscaping-specific configuration
const NICHE_CONFIG = {
  name: 'Landscaping & Hardscape',
  tagline: 'Exclusive Leads for Landscaping Contractors',
  headline: 'Get More Landscaping Jobs',
  subheadline: 'High-value outdoor living projects: patios, driveways, retaining walls, and full landscape designs. Homeowners ready to invest in their property.',
  accentColor: 'emerald',
  stats: {
    avgLeadValue: '$12,000',
    closeRate: '30%',
    leadsDelivered: '24K+'
  },
  services: [
    {
      title: 'Landscape Design',
      description: 'Full yard transformations, planting plans, and outdoor living spaces. High-budget projects.',
      icon: '🌳'
    },
    {
      title: 'Patio Construction',
      description: 'Pavers, flagstone, concrete patios. Popular outdoor living upgrades.',
      icon: '🏡'
    },
    {
      title: 'Driveway Installation',
      description: 'Concrete, asphalt, paver driveways. Curb appeal projects with great margins.',
      icon: '🚗'
    },
    {
      title: 'Retaining Walls',
      description: 'Structural and decorative walls. Functional projects with premium pricing.',
      icon: '🧱'
    },
    {
      title: 'Outdoor Kitchens',
      description: 'BBQ islands, fire pits, pergolas. Luxury outdoor living installations.',
      icon: '🔥'
    },
    {
      title: 'Irrigation Systems',
      description: 'Sprinkler installation and smart irrigation. Add-on sales opportunities.',
      icon: '💧'
    }
  ],
  testimonials: [
    {
      quote: "These leads come ready to buy. Last month I closed a $35K backyard renovation from my first call.",
      name: "Carlos Mendez",
      company: "Mendez Landscaping",
      location: "Austin, TX"
    },
    {
      quote: "The quality is unmatched. These are homeowners with real budgets, not tire kickers.",
      name: "Sarah Williams",
      company: "Evergreen Outdoor Living",
      location: "Denver, CO"
    }
  ],
  faqs: [
    {
      question: 'What types of landscaping leads do you generate?',
      answer: 'We focus on high-value projects: full landscape designs, patio and hardscape installations, outdoor living spaces, and driveway projects. Average project value is $12,000+.'
    },
    {
      question: 'How are landscaping leads qualified?',
      answer: 'Every lead is verified for: project scope and type, budget range ($5K minimum), property ownership, and timeline. We filter out basic lawn care requests.'
    },
    {
      question: 'What areas do you cover?',
      answer: 'We generate leads nationwide, with strong volume in suburban markets. You select your service area and we only send leads within your coverage zone.'
    },
    {
      question: 'Do you offer seasonal flexibility?',
      answer: 'Yes! You can pause or adjust your lead volume based on season. Many contractors ramp up in spring and slow down in winter.'
    }
  ]
};

const LandscapingLeads: React.FC = () => {
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);
  const [strategyResult, setStrategyResult] = useState<AIStrategyResponse | null>(null);
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsAdvisorLoading(true);
    let newTrackingId = `HL-${Date.now().toString(36).toUpperCase()}`;
    
    try {
      data.industry = Industry.LANDSCAPING;
      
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
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {NICHE_CONFIG.tagline}
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[1.1]">
                Get More{' '}
                <span className="bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
                  Landscaping Jobs
                </span>
              </h1>

              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
                {NICHE_CONFIG.subheadline}
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-emerald-400">{NICHE_CONFIG.stats.avgLeadValue}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg. Lead Value</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-emerald-400">{NICHE_CONFIG.stats.closeRate}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Close Rate</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-emerald-400">{NICHE_CONFIG.stats.leadsDelivered}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Leads Delivered</div>
                </div>
              </div>
            </div>

            <div id="capture-form" className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-green-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass-morphism rounded-3xl p-8 border border-emerald-500/20">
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
              Landscaping <span className="text-emerald-400">Lead Types</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              High-value outdoor projects that maximize your revenue per job
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NICHE_CONFIG.services.map((service, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">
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
              How It <span className="text-emerald-400">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Choose Services', desc: 'Tell us what landscaping work you specialize in' },
              { step: '02', title: 'We Find Clients', desc: 'Targeted ads find homeowners planning projects' },
              { step: '03', title: 'Leads Qualified', desc: 'Budget, scope, and timeline verified' },
              { step: '04', title: 'Instant Delivery', desc: 'Exclusive leads sent to your phone' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-emerald-400 font-black text-xl">{item.step}</span>
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Landscaping Planning Tools */}
      <section className="py-20 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Free Planning Tools
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Free Landscaping <span className="text-emerald-400">Planning Tools</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Attract high-intent homeowners with these free tools. Each tool captures qualified leads ready for outdoor projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/tools/landscaping-estimator" className="group">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all h-full">
                <div className="w-14 h-14 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors">
                  <span className="text-2xl">🌳</span>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-emerald-400 transition-colors">Project Estimator</h3>
                <p className="text-slate-400 text-sm mb-4">Instant cost estimates for patios, driveways, outdoor kitchens, and landscape design.</p>
                <span className="text-emerald-400 text-sm font-semibold flex items-center gap-1">
                  Try Free Tool →
                </span>
              </div>
            </Link>

            <Link to="/tools/landscaping-quiz" className="group">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all h-full">
                <div className="w-14 h-14 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-emerald-400 transition-colors">Style Quiz</h3>
                <p className="text-slate-400 text-sm mb-4">Discover your outdoor living style with personalized design recommendations.</p>
                <span className="text-emerald-400 text-sm font-semibold flex items-center gap-1">
                  Take Quiz →
                </span>
              </div>
            </Link>

            <Link to="/tools/landscaping-checklist" className="group">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all h-full">
                <div className="w-14 h-14 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover:bg-emerald-500/30 transition-colors">
                  <span className="text-2xl">✅</span>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-emerald-400 transition-colors">Project Checklist</h3>
                <p className="text-slate-400 text-sm mb-4">15-point checklist to prepare for your landscaping project.</p>
                <span className="text-emerald-400 text-sm font-semibold flex items-center gap-1">
                  Get Checklist →
                </span>
              </div>
            </Link>

            <Link to="/tools/landscaping-financing" className="group">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 transition-all h-full">
                <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/30 transition-colors">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-green-400 transition-colors">Financing Check</h3>
                <p className="text-slate-400 text-sm mb-4">Pre-qualify for 0% APR financing on your outdoor project.</p>
                <span className="text-green-400 text-sm font-semibold flex items-center gap-1">
                  Check Options →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Landscapers <span className="text-emerald-400">Love Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NICHE_CONFIG.testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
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
        niche="Landscaping"
        accentColor="emerald"
        avgLeadValue={12000}
        ourCloseRate={30}
        leadsPerMonth={35}
      />

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Frequently Asked <span className="text-emerald-400">Questions</span>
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
      <section className="py-20 bg-gradient-to-r from-emerald-500/10 to-green-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Land More <span className="text-emerald-400">Projects</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Get exclusive landscaping leads delivered to your phone. Start closing more outdoor living projects today.
          </p>
          <a 
            href="#capture-form"
            className="inline-block bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-emerald-500/25"
          >
            GET YOUR FREE GROWTH PLAN
          </a>
        </div>
      </section>
    </div>
  );
};

export default LandscapingLeads;
