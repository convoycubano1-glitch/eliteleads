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

// Pool-specific configuration
const NICHE_CONFIG = {
  name: 'Swimming Pools & Spas',
  tagline: 'Exclusive Leads for Pool Contractors',
  headline: 'Get More Pool & Spa Projects',
  subheadline: 'High-ticket pool construction and renovation leads delivered exclusively to your business. No shared leads. No wasted time.',
  accentColor: 'cyan', // Pool blue theme
  stats: {
    avgLeadValue: '$45,000',
    closeRate: '24%',
    leadsDelivered: '18K+'
  },
  services: [
    {
      title: 'Inground Pool Construction',
      description: 'New pool builds from luxury infinity pools to family backyard retreats. Pre-qualified homeowners with approved budgets.',
      icon: '🏊'
    },
    {
      title: 'Pool Renovation',
      description: 'Complete pool remodels, resurfacing, and modernization projects. Homeowners ready to invest in upgrades.',
      icon: '🔧'
    },
    {
      title: 'Spa & Hot Tub Installation',
      description: 'Standalone spas, integrated hot tubs, and luxury wellness installations. High-margin projects.',
      icon: '♨️'
    },
    {
      title: 'Pool Decking',
      description: 'Concrete, pavers, travertine, and composite decking projects. Often bundled with pool builds.',
      icon: '🪨'
    },
    {
      title: 'Water Features',
      description: 'Waterfalls, fountains, grottos, and custom water features. Premium add-ons for luxury projects.',
      icon: '💧'
    },
    {
      title: 'Pool Equipment',
      description: 'Heaters, pumps, automation systems, and lighting upgrades. Recurring revenue opportunities.',
      icon: '⚙️'
    }
  ],
  testimonials: [
    {
      quote: "We closed 3 inground pools in our first month. Each one was over $60K. The leads are pre-qualified and serious.",
      name: "Marcus Rivera",
      company: "AquaLux Pools",
      location: "Tampa, FL"
    },
    {
      quote: "Finally, leads that aren't just 'getting quotes.' These homeowners have the budget and timeline ready.",
      name: "Jennifer Walsh",
      company: "Crystal Clear Pools",
      location: "Phoenix, AZ"
    }
  ],
  faqs: [
    {
      question: 'What types of pool leads do you generate?',
      answer: 'We focus on high-value projects: new inground pool construction, major renovations, spa installations, and premium water features. We filter out small repair jobs and price shoppers.'
    },
    {
      question: 'How are pool leads qualified?',
      answer: 'Every lead goes through our qualification process: budget verification ($30K+ for new pools), property ownership confirmed, timeline within 6 months, and decision-maker identified.'
    },
    {
      question: 'What areas do you cover?',
      answer: 'We generate leads in high-demand pool markets: Florida, Arizona, Texas, California, and Nevada. We can expand to other warm-climate regions based on your service area.'
    },
    {
      question: 'How quickly do I receive leads?',
      answer: 'Leads are delivered in real-time via SMS and email. You\'ll get the homeowner\'s information within minutes of their inquiry.'
    }
  ]
};

const PoolLeads: React.FC = () => {
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);
  const [strategyResult, setStrategyResult] = useState<AIStrategyResponse | null>(null);
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsAdvisorLoading(true);
    let newTrackingId = `PL-${Date.now().toString(36).toUpperCase()}`;
    
    try {
      // Override industry to pools
      data.industry = Industry.POOLS;
      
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
      
      // Try to save to Firebase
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
      
      // Send welcome email
      await sendWelcomeSequence(leadForEmail, trackingUrl);
      
      // Generate AI strategy
      const result = await generateBusinessStrategy(data.industry, data.monthlyRevenue, data.company);
      setStrategyResult(result);
      
      // Save AI strategy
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
        {/* Background Effects - Cyan theme for pools */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                {NICHE_CONFIG.tagline}
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[1.1]">
                {NICHE_CONFIG.headline.split(' ').slice(0, -2).join(' ')}{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {NICHE_CONFIG.headline.split(' ').slice(-2).join(' ')}
                </span>
              </h1>

              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
                {NICHE_CONFIG.subheadline}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-cyan-400">{NICHE_CONFIG.stats.avgLeadValue}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg. Lead Value</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-cyan-400">{NICHE_CONFIG.stats.closeRate}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Close Rate</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-cyan-400">{NICHE_CONFIG.stats.leadsDelivered}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Leads Delivered</div>
                </div>
              </div>

              {/* Pool Image */}
              <div className="mt-10 rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
                <img 
                  src="/images/pool.png" 
                  alt="Luxury pool construction" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right Column - Form */}
            <div id="capture-form" className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass-morphism rounded-3xl p-8 border border-cyan-500/20">
                <h3 className="text-xl font-bold mb-6 text-center">Get Your Free Growth Plan</h3>
                <LeadForm onSubmit={handleFormSubmit} isLoading={isAdvisorLoading} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Advisor Result */}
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
              Pool & Spa <span className="text-cyan-400">Lead Types</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We focus on high-value pool projects that maximize your ROI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NICHE_CONFIG.services.map((service, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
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
              How It <span className="text-cyan-400">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'You Tell Us Your Area', desc: 'Define your service radius and ideal project types' },
              { step: '02', title: 'We Generate Leads', desc: 'Targeted campaigns find homeowners ready to build' },
              { step: '03', title: 'Leads Are Qualified', desc: 'Budget, timeline, and decision-maker verified' },
              { step: '04', title: 'Delivered To You Only', desc: 'Exclusive leads sent instantly via SMS & email' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-cyan-400 font-black text-xl">{item.step}</span>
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
              Pool Contractors <span className="text-cyan-400">Love Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NICHE_CONFIG.testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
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
        niche="Swimming Pools & Spas"
        accentColor="cyan"
        avgLeadValue={45000}
        ourCloseRate={24}
        leadsPerMonth={25}
      />

      {/* Free Tools Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">
              <span>🎁</span>
              Herramientas Gratuitas
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Free Pool <span className="text-cyan-400">Planning Tools</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Help your customers plan their dream pool with these interactive calculators and guides
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pool Cost Calculator */}
            <Link 
              to="/tools/pool-cost-calculator"
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all group hover:bg-cyan-500/5"
            >
              <div className="text-5xl mb-4">🏊</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                Pool Cost Calculator
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Get instant pool pricing estimates based on size, type, and features.
              </p>
              <span className="inline-flex items-center text-cyan-400 text-sm font-medium group-hover:gap-2 transition-all">
                Try it Free <span className="ml-1">→</span>
              </span>
            </Link>

            {/* Pool Quiz */}
            <Link 
              to="/tools/pool-quiz"
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all group hover:bg-cyan-500/5"
            >
              <div className="text-5xl mb-4">🌊</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                Pool Dream Quiz
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Interactive quiz to discover your ideal pool type and budget range.
              </p>
              <span className="inline-flex items-center text-cyan-400 text-sm font-medium group-hover:gap-2 transition-all">
                Take Quiz <span className="ml-1">→</span>
              </span>
            </Link>

            {/* Pool Checklist */}
            <Link 
              to="/tools/pool-checklist"
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all group hover:bg-cyan-500/5"
            >
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                Pre-Construction Checklist
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                10 essential things to check before building. Download PDF guide.
              </p>
              <span className="inline-flex items-center text-cyan-400 text-sm font-medium group-hover:gap-2 transition-all">
                Get Checklist <span className="ml-1">→</span>
              </span>
            </Link>

            {/* Maintenance Savings */}
            <Link 
              to="/tools/pool-savings"
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all group hover:bg-cyan-500/5"
            >
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                Savings Calculator
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Find out how much you can save on pool maintenance with smart upgrades.
              </p>
              <span className="inline-flex items-center text-cyan-400 text-sm font-medium group-hover:gap-2 transition-all">
                Calculate Savings <span className="ml-1">→</span>
              </span>
            </Link>
          </div>

          <div className="text-center mt-10">
            <p className="text-slate-500 text-sm">
              All tools are free and designed to help homeowners plan their pool projects.
              <br />
              Leads captured are delivered exclusively to partner contractors.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Frequently Asked <span className="text-cyan-400">Questions</span>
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
      <section className="py-20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Fill Your <span className="text-cyan-400">Pipeline</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Get exclusive pool & spa leads delivered to your phone. Start closing more high-ticket projects today.
          </p>
          <a 
            href="#capture-form"
            className="inline-block bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-cyan-500/25"
          >
            GET YOUR FREE GROWTH PLAN
          </a>
        </div>
      </section>
    </div>
  );
};

export default PoolLeads;
