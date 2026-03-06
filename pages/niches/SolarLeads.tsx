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

// Solar-specific configuration
const NICHE_CONFIG = {
  name: 'Solar Energy',
  tagline: 'Exclusive Leads for Solar Installers',
  headline: 'Get More Solar Installations',
  subheadline: 'Qualified homeowners ready to go solar. Pre-verified for roof condition, energy usage, and financing approval.',
  accentColor: 'yellow',
  stats: {
    avgLeadValue: '$22,000',
    closeRate: '35%',
    leadsDelivered: '28K+'
  },
  services: [
    {
      title: 'Solar Panel Installation',
      description: 'Complete residential solar systems. Homeowners looking to reduce energy bills and go green.',
      icon: '☀️'
    },
    {
      title: 'Battery Storage',
      description: 'Tesla Powerwall, Enphase, and other battery solutions. Energy independence seekers.',
      icon: '🔋'
    },
    {
      title: 'Solar Roof Tiles',
      description: 'Integrated solar roofing solutions. Premium buyers wanting aesthetics and function.',
      icon: '🏠'
    },
    {
      title: 'Grid Connection',
      description: 'Net metering setup and utility coordination. Full-service installation support.',
      icon: '⚡'
    },
    {
      title: 'Energy Audits',
      description: 'Pre-installation assessments and system sizing. Lead-in service for full installs.',
      icon: '📊'
    },
    {
      title: 'Commercial Solar',
      description: 'Small business and commercial installations. Higher ticket, longer sales cycle.',
      icon: '🏢'
    }
  ],
  testimonials: [
    {
      quote: "These leads come with financing pre-approved. We went from 15% close rate to 35% in two months.",
      name: "David Park",
      company: "SunPower Pros",
      location: "San Diego, CA"
    },
    {
      quote: "No more door knocking. Every lead is a homeowner who requested a quote. Quality over quantity.",
      name: "Amanda Foster",
      company: "Green Energy Solutions",
      location: "Austin, TX"
    }
  ],
  faqs: [
    {
      question: 'What types of solar leads do you generate?',
      answer: 'We focus on residential solar installations ($15K-$40K systems), battery storage add-ons, and solar roof replacements. All leads are homeowners actively researching solar.'
    },
    {
      question: 'How are solar leads qualified?',
      answer: 'Every lead is verified for: home ownership, roof condition (age and type), monthly energy bill ($150+), credit score range for financing, and timeline within 6 months.'
    },
    {
      question: 'Do leads have financing arranged?',
      answer: 'Many of our leads come pre-qualified for solar financing. We partner with major solar lenders to pre-screen applicants before they reach you.'
    },
    {
      question: 'What states do you cover?',
      answer: 'We generate leads in top solar markets: California, Texas, Florida, Arizona, Nevada, Colorado, and more. We can expand based on your licensing and service area.'
    }
  ]
};

const SolarLeads: React.FC = () => {
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);
  const [strategyResult, setStrategyResult] = useState<AIStrategyResponse | null>(null);
  const [trackingId, setTrackingId] = useState<string | null>(null);

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsAdvisorLoading(true);
    let newTrackingId = `SL-${Date.now().toString(36).toUpperCase()}`;
    
    try {
      data.industry = Industry.SOLAR;
      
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
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                </span>
                {NICHE_CONFIG.tagline}
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[1.1]">
                Get More{' '}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Solar Installations
                </span>
              </h1>

              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
                {NICHE_CONFIG.subheadline}
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-yellow-400">{NICHE_CONFIG.stats.avgLeadValue}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg. Lead Value</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-yellow-400">{NICHE_CONFIG.stats.closeRate}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Close Rate</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl md:text-3xl font-black text-yellow-400">{NICHE_CONFIG.stats.leadsDelivered}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Leads Delivered</div>
                </div>
              </div>

              {/* Solar Image */}
              <div className="mt-10 rounded-2xl overflow-hidden border border-yellow-500/20 shadow-2xl shadow-yellow-500/10">
                <img 
                  src="/images/solar.png" 
                  alt="Solar panel installation" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div id="capture-form" className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass-morphism rounded-3xl p-8 border border-yellow-500/20">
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
              Solar <span className="text-yellow-400">Lead Types</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We focus on qualified homeowners ready to make the switch to solar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NICHE_CONFIG.services.map((service, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">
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
              How It <span className="text-yellow-400">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Define Your Territory', desc: 'Set your service area and system types' },
              { step: '02', title: 'We Find Homeowners', desc: 'Targeted campaigns reach solar-ready buyers' },
              { step: '03', title: 'Pre-Qualification', desc: 'Roof, credit, and energy bill verified' },
              { step: '04', title: 'Instant Delivery', desc: 'Qualified leads sent to you exclusively' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-yellow-400 font-black text-xl">{item.step}</span>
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
              Solar Installers <span className="text-yellow-400">Love Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NICHE_CONFIG.testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Free Solar Planning Tools */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span>🆓</span>
              100% Free Tools
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Free Solar <span className="text-yellow-400">Planning Tools</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Help homeowners discover their solar potential with our interactive tools. Each completed tool generates a qualified lead for your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link 
              to="/solar-savings-calculator"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all"
            >
              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors">
                <span className="text-3xl">☀️</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">
                Solar Savings Calculator
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Calculate monthly savings, payback period, and environmental impact based on energy usage.
              </p>
              <span className="text-yellow-400 text-sm font-medium flex items-center gap-2">
                Try it free →
              </span>
            </Link>

            <Link 
              to="/solar-quiz"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all"
            >
              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors">
                <span className="text-3xl">❓</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">
                Is Your Home Solar Ready?
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                6-question quiz to assess solar potential based on roof, location, and energy usage.
              </p>
              <span className="text-yellow-400 text-sm font-medium flex items-center gap-2">
                Take the quiz →
              </span>
            </Link>

            <Link 
              to="/solar-checklist"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all"
            >
              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">
                Solar Readiness Checklist
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                15-item checklist covering everything from home assessment to getting quotes.
              </p>
              <span className="text-yellow-400 text-sm font-medium flex items-center gap-2">
                Start checklist →
              </span>
            </Link>

            <Link 
              to="/solar-financing"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 hover:bg-green-500/5 transition-all"
            >
              <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                <span className="text-3xl">💳</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-green-400 transition-colors">
                Solar Financing Pre-Check
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                See solar loan, lease, and PPA options with estimated monthly payments.
              </p>
              <span className="text-green-400 text-sm font-medium flex items-center gap-2">
                Check options →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <ROICalculator
        niche="Solar Energy"
        accentColor="yellow"
        avgLeadValue={22000}
        ourCloseRate={35}
        leadsPerMonth={40}
      />

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Frequently Asked <span className="text-yellow-400">Questions</span>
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
      <section className="py-20 bg-gradient-to-r from-yellow-500/10 to-orange-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Fill Your <span className="text-yellow-400">Pipeline</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Get exclusive solar leads delivered to your phone. Start closing more installations today.
          </p>
          <a 
            href="#capture-form"
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-yellow-500/25"
          >
            GET YOUR FREE GROWTH PLAN
          </a>
        </div>
      </section>
    </div>
  );
};

export default SolarLeads;
