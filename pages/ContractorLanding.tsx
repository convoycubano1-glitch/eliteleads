import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ContractorProfile, NICHE_CONFIGS, ContractorLead, Industry } from '../types';
import { getContractorBySlug, incrementViewCount, submitContractorLead, sendLeadNotification } from '../services/contractorService';

// Niche-specific images and content
const NICHE_CONTENT: Record<Industry, {
  heroImage: string;
  icon: string;
  benefits: { icon: string; title: string; description: string }[];
  processSteps: { number: string; title: string; description: string }[];
  stats: { value: string; label: string }[];
  testimonialText: string;
  urgencyText: string;
  guaranteeText: string;
}> = {
  [Industry.ROOFING]: {
    heroImage: '/images/adc37ea1-c228-4730-a4a7-a7442a6ae4bc.png',
    icon: '🏠',
    benefits: [
      { icon: '🛡️', title: 'Storm Damage Experts', description: 'We work directly with insurance companies to maximize your claim' },
      { icon: '⚡', title: '24-Hour Emergency Service', description: 'Leaking roof? We respond fast to prevent further damage' },
      { icon: '🔧', title: 'Premium Materials', description: 'We use only top-tier shingles with 50-year warranties' },
      { icon: '✅', title: 'Licensed & Insured', description: 'Full liability coverage and manufacturer certifications' }
    ],
    processSteps: [
      { number: '01', title: 'Free Inspection', description: 'We thoroughly assess your roof and document all findings with photos' },
      { number: '02', title: 'Detailed Quote', description: 'Receive a transparent, itemized estimate with no hidden fees' },
      { number: '03', title: 'Professional Installation', description: 'Our certified crew completes the job with minimal disruption' },
      { number: '04', title: 'Final Walkthrough', description: 'We ensure you\'re 100% satisfied before we leave' }
    ],
    stats: [
      { value: '500+', label: 'Roofs Installed' },
      { value: '15+', label: 'Years Experience' },
      { value: '4.9★', label: 'Customer Rating' },
      { value: '100%', label: 'Satisfaction Rate' }
    ],
    testimonialText: 'They replaced my entire roof in just 2 days. Professional, clean, and the price was exactly what they quoted. Highly recommend!',
    urgencyText: '⚠️ Storm season is here! Get your free roof inspection before it\'s too late.',
    guaranteeText: 'Lifetime Workmanship Warranty'
  },
  [Industry.POOLS]: {
    heroImage: '/images/pool.png',
    icon: '🏊',
    benefits: [
      { icon: '🎨', title: 'Custom Designs', description: 'From modern infinity edges to classic lagoon styles' },
      { icon: '💧', title: 'Smart Pool Technology', description: 'Automated cleaning, heating, and chemical balance systems' },
      { icon: '🌿', title: 'Complete Landscaping', description: 'We create the full backyard oasis, not just the pool' },
      { icon: '🔧', title: 'Ongoing Maintenance', description: 'Keep your pool pristine with our service packages' }
    ],
    processSteps: [
      { number: '01', title: 'Design Consultation', description: 'Share your vision and we\'ll create 3D renderings of your dream pool' },
      { number: '02', title: 'Permits & Planning', description: 'We handle all paperwork and HOA approvals' },
      { number: '03', title: 'Construction', description: 'Expert crews bring your pool to life in 6-8 weeks' },
      { number: '04', title: 'Grand Reveal', description: 'Dive into your new backyard paradise!' }
    ],
    stats: [
      { value: '200+', label: 'Pools Built' },
      { value: '20+', label: 'Years Experience' },
      { value: '4.9★', label: 'Customer Rating' },
      { value: '$0', label: 'Design Fee' }
    ],
    testimonialText: 'Our pool exceeded every expectation. The design process was fun and the construction team was incredibly professional. Best investment we ever made!',
    urgencyText: '☀️ Summer is coming! Start now to be swimming by Memorial Day.',
    guaranteeText: '10-Year Structural Warranty'
  },
  [Industry.SOLAR]: {
    heroImage: '/images/solar.png',
    icon: '☀️',
    benefits: [
      { icon: '💰', title: 'Slash Your Bills', description: 'Most homeowners save 50-90% on electricity costs' },
      { icon: '🏛️', title: 'Federal Tax Credit', description: 'Get 30% back with the federal solar investment tax credit' },
      { icon: '📈', title: 'Increase Home Value', description: 'Homes with solar sell for 4% more on average' },
      { icon: '🌱', title: 'Go Green', description: 'Reduce your carbon footprint by 80% or more' }
    ],
    processSteps: [
      { number: '01', title: 'Energy Analysis', description: 'We analyze your usage to design the perfect system' },
      { number: '02', title: 'Custom Proposal', description: 'See exactly how much you\'ll save over 25 years' },
      { number: '03', title: 'Hassle-Free Install', description: 'Our certified team handles everything in 1-2 days' },
      { number: '04', title: 'Power On', description: 'Watch your meter run backwards!' }
    ],
    stats: [
      { value: '1,000+', label: 'Systems Installed' },
      { value: '$2M+', label: 'Customer Savings' },
      { value: '4.9★', label: 'Customer Rating' },
      { value: '25yr', label: 'Panel Warranty' }
    ],
    testimonialText: 'My electric bill went from $300/month to $12! The installation was fast and the team explained everything clearly. Wish I did this years ago!',
    urgencyText: '⚡ Tax credit expires soon! Lock in your 30% savings before rates change.',
    guaranteeText: '25-Year Performance Guarantee'
  },
  [Industry.HVAC]: {
    heroImage: '/images/1825e22f-e2ab-49a6-9344-38ee484bfb68.png',
    icon: '❄️',
    benefits: [
      { icon: '🌡️', title: '24/7 Emergency Service', description: 'No AC in summer? We\'ll be there within hours' },
      { icon: '💨', title: 'Energy Efficiency', description: 'Cut your energy bills by up to 40% with modern systems' },
      { icon: '🔇', title: 'Quiet Operation', description: 'Today\'s units are whisper-quiet compared to old systems' },
      { icon: '📱', title: 'Smart Thermostats', description: 'Control your comfort from anywhere with WiFi thermostats' }
    ],
    processSteps: [
      { number: '01', title: 'Home Assessment', description: 'We evaluate your current system and home layout' },
      { number: '02', title: 'Size Calculation', description: 'Proper sizing is crucial for efficiency and comfort' },
      { number: '03', title: 'Professional Install', description: 'Most installations completed in a single day' },
      { number: '04', title: 'Comfort Training', description: 'We show you how to maximize your new system' }
    ],
    stats: [
      { value: '3,000+', label: 'Systems Installed' },
      { value: '15+', label: 'Years Experience' },
      { value: '4.9★', label: 'Customer Rating' },
      { value: '2hr', label: 'Avg Response Time' }
    ],
    testimonialText: 'They installed a new AC unit the same day our old one died. In Florida heat! The team was professional and the price was fair. Absolute lifesavers!',
    urgencyText: '🌡️ Don\'t wait for your AC to fail! Schedule maintenance now.',
    guaranteeText: '10-Year Parts & Labor Warranty'
  },
  [Industry.CONSTRUCTION]: {
    heroImage: '/images/construction.png',
    icon: '🏗️',
    benefits: [
      { icon: '📐', title: 'Design-Build Experts', description: 'One team from concept to completion saves time and money' },
      { icon: '📋', title: 'Transparent Pricing', description: 'Detailed bids with no surprise change orders' },
      { icon: '⏰', title: 'On-Time Delivery', description: 'We stick to our timelines with military precision' },
      { icon: '🏆', title: 'Award-Winning Quality', description: 'Recognized for excellence in craftsmanship' }
    ],
    processSteps: [
      { number: '01', title: 'Vision Meeting', description: 'Share your ideas and we\'ll explore possibilities' },
      { number: '02', title: 'Plans & Permits', description: 'Our team handles all design and approvals' },
      { number: '03', title: 'Quality Build', description: 'Skilled craftsmen bring your project to life' },
      { number: '04', title: 'Final Inspection', description: 'A thorough walkthrough ensures perfection' }
    ],
    stats: [
      { value: '$50M+', label: 'Projects Completed' },
      { value: '25+', label: 'Years Experience' },
      { value: '4.8★', label: 'Customer Rating' },
      { value: '98%', label: 'On-Time Completion' }
    ],
    testimonialText: 'They turned our cramped kitchen into a chef\'s dream. The attention to detail was incredible and they finished a week early. We love our new home!',
    urgencyText: '📅 Spring schedules filling fast! Book your project now.',
    guaranteeText: '5-Year Craftsmanship Warranty'
  },
  [Industry.LANDSCAPING]: {
    heroImage: '/images/pool.png',
    icon: '🌳',
    benefits: [
      { icon: '🎨', title: 'Custom Design', description: 'Every landscape is unique, designed for your lifestyle' },
      { icon: '💧', title: 'Smart Irrigation', description: 'Efficient systems that save water and keep plants thriving' },
      { icon: '🌺', title: 'Native Plants', description: 'Low-maintenance, drought-resistant plant selections' },
      { icon: '💡', title: 'Outdoor Lighting', description: 'Extend your outdoor living into the evening hours' }
    ],
    processSteps: [
      { number: '01', title: 'Site Analysis', description: 'We study your property\'s unique conditions' },
      { number: '02', title: 'Design Presentation', description: 'See your new landscape in stunning 3D' },
      { number: '03', title: 'Installation', description: 'Our crews transform your outdoor space' },
      { number: '04', title: 'Maintenance Plan', description: 'Keep your landscape looking perfect year-round' }
    ],
    stats: [
      { value: '800+', label: 'Properties Transformed' },
      { value: '18+', label: 'Years Experience' },
      { value: '4.9★', label: 'Customer Rating' },
      { value: '40%', label: 'Water Savings' }
    ],
    testimonialText: 'Our backyard went from an embarrassment to the envy of the neighborhood. The design was exactly what we wanted and the installation was flawless!',
    urgencyText: '🌷 Spring planting season is here! Get on our schedule.',
    guaranteeText: '1-Year Plant Replacement Guarantee'
  },
  [Industry.REMODELING]: {
    heroImage: '/images/construction.png',
    icon: '🔨',
    benefits: [
      { icon: '📐', title: 'Custom Designs', description: 'Your vision brought to life with expert craftsmanship' },
      { icon: '🏆', title: 'Quality Materials', description: 'Only the finest materials for lasting results' },
      { icon: '⏰', title: 'On-Time Completion', description: 'We respect your time and stick to schedules' },
      { icon: '💰', title: 'Transparent Pricing', description: 'No hidden costs or surprise change orders' }
    ],
    processSteps: [
      { number: '01', title: 'Free Consultation', description: 'Discuss your ideas and explore possibilities' },
      { number: '02', title: 'Design & Planning', description: 'Detailed plans and 3D visualizations' },
      { number: '03', title: 'Expert Execution', description: 'Skilled craftsmen transform your space' },
      { number: '04', title: 'Final Reveal', description: 'Walk through your stunning new space' }
    ],
    stats: [
      { value: '300+', label: 'Projects Completed' },
      { value: '15+', label: 'Years Experience' },
      { value: '4.9★', label: 'Customer Rating' },
      { value: '100%', label: 'Satisfaction Rate' }
    ],
    testimonialText: 'They transformed our outdated kitchen into a modern masterpiece. The attention to detail and communication throughout the project was exceptional!',
    urgencyText: '📅 Book now for summer completion! Limited spots available.',
    guaranteeText: '5-Year Craftsmanship Warranty'
  }
};

const ContractorLanding: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [contractor, setContractor] = useState<ContractorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    projectDescription: '',
    estimatedBudget: '',
    preferredContactMethod: 'phone' as 'phone' | 'email' | 'whatsapp',
    city: '',
    zipCode: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [calculatorValues, setCalculatorValues] = useState<Record<string, number | string>>({});
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const loadContractor = async () => {
      if (!slug) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      const data = await getContractorBySlug(slug);
      if (data) {
        setContractor(data);
        if (data.id) incrementViewCount(data.id);
        const config = NICHE_CONFIGS[data.niche];
        if (config) {
          const defaults: Record<string, number | string> = {};
          config.calculatorFields.forEach(field => {
            defaults[field.id] = field.defaultValue;
          });
          setCalculatorValues(defaults);
        }
      } else {
        setNotFound(true);
      }
      setLoading(false);
    };
    loadContractor();
  }, [slug]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [contractor]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contractor || !slug) return;
    setIsSubmitting(true);
    setFormError(null);
    try {
      const lead: Omit<ContractorLead, 'id' | 'createdAt' | 'status'> = {
        contractorId: contractor.id || '',
        contractorSlug: slug,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectType: formData.projectType,
        projectDescription: formData.projectDescription,
        estimatedBudget: formData.estimatedBudget,
        preferredContactMethod: formData.preferredContactMethod,
        city: formData.city,
        zipCode: formData.zipCode,
        source: estimatedPrice ? 'calculator' : 'contact_form'
      };
      const result = await submitContractorLead(lead);
      if (result.success) {
        await sendLeadNotification(contractor, lead as ContractorLead);
        setSubmitted(true);
      } else {
        setFormError('Failed to submit. Please try again.');
      }
    } catch {
      setFormError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateEstimate = () => {
    if (!contractor) return;
    const config = NICHE_CONFIGS[contractor.niche];
    if (!config) return;
    let basePrice = config.avgTicket;
    config.calculatorFields.forEach(field => {
      const value = calculatorValues[field.id];
      if (field.type === 'select' && field.options) {
        const option = field.options.find(o => o.value === value);
        if (option) basePrice *= option.multiplier;
      } else if (field.type === 'range' || field.type === 'number') {
        const ratio = Number(value) / Number(field.defaultValue);
        basePrice *= Math.sqrt(ratio);
      }
    });
    setEstimatedPrice(Math.round(basePrice / 100) * 100);
    setFormData(prev => ({ ...prev, estimatedBudget: `$${(Math.round(basePrice / 100) * 100).toLocaleString()}` }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-400 animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  if (notFound || !contractor) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-slate-400 mb-8 max-w-md">This contractor page doesn't exist or has been deactivated.</p>
          <Link to="/create-landing" className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all hover:scale-105">
            Create Your Own Free Page →
          </Link>
        </div>
      </div>
    );
  }

  const config = NICHE_CONFIGS[contractor.niche];
  const content = NICHE_CONTENT[contractor.niche];
  const primaryColor = contractor.primaryColor || config?.color || '#f59e0b';

  return (
    <div className="min-h-screen bg-slate-900 overflow-x-hidden">
      {/* Floating CTA Bar Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 p-3">
        <div className="flex gap-2">
          <a href={`tel:${contractor.phone}`} className="flex-1 py-3 text-center text-white font-bold rounded-xl" style={{ backgroundColor: primaryColor }}>📞 Call Now</a>
          <a href="#quote-form" className="flex-1 py-3 text-center bg-white/10 text-white font-bold rounded-xl">Get Quote</a>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={content.heroImage} alt={contractor.niche} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl animate-pulse" style={{ backgroundColor: primaryColor }} />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: `${primaryColor}20`, border: `1px solid ${primaryColor}40` }}>
                <span className="text-sm font-medium" style={{ color: primaryColor }}>{content.urgencyText}</span>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {contractor.yearsInBusiness > 0 && (
                  <span className="px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm text-white/90 border border-white/10">⭐ {contractor.yearsInBusiness}+ Years Experience</span>
                )}
                {contractor.isInsured && (
                  <span className="px-4 py-2 bg-green-500/10 backdrop-blur rounded-full text-sm text-green-400 border border-green-500/20">✓ Fully Insured</span>
                )}
                {contractor.isBonded && (
                  <span className="px-4 py-2 bg-blue-500/10 backdrop-blur rounded-full text-sm text-blue-400 border border-blue-500/20">✓ Licensed & Bonded</span>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">{contractor.businessName}</h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-4">{contractor.tagline || `Professional ${contractor.niche} Services You Can Trust`}</p>
              <p className="text-lg text-slate-400 mb-8">📍 Proudly Serving {contractor.city}, {contractor.state} and {contractor.serviceArea}</p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`tel:${contractor.phone}`} className="group relative px-8 py-5 text-white font-bold rounded-2xl text-lg transition-all hover:scale-105 overflow-hidden" style={{ backgroundColor: primaryColor }}>
                  <span className="relative z-10 flex items-center justify-center gap-2"><span className="text-2xl">📞</span><span>Call Now: {contractor.phone}</span></span>
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                </a>
                <a href="#quote-form" className="px-8 py-5 bg-white/10 backdrop-blur text-white font-bold rounded-2xl text-lg hover:bg-white/20 transition-all border border-white/10 text-center">Get Free Quote →</a>
              </div>
              
              <div className="mt-8 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: `${primaryColor}20` }}>🛡️</div>
                <div>
                  <p className="text-white font-bold">{content.guaranteeText}</p>
                  <p className="text-slate-400 text-sm">Your satisfaction guaranteed</p>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl border p-8 animate-fadeInUp" style={{ borderColor: `${primaryColor}30`, animationDelay: '0.2s', boxShadow: `0 20px 60px ${primaryColor}20` }}>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Get Your Free Quote</h3>
                  <p className="text-slate-400">No obligation • Response within 24 hours</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Your Name" className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="Phone Number" className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Email Address" className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <select name="projectType" value={formData.projectType} onChange={handleInputChange} required className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors">
                    <option value="">Select Service Needed</option>
                    {contractor.services.map((service, idx) => (<option key={idx} value={service}>{service}</option>))}
                  </select>
                  <button type="submit" disabled={isSubmitting || submitted} className="w-full py-4 font-bold rounded-xl text-white transition-all hover:opacity-90 disabled:opacity-50 text-lg" style={{ backgroundColor: primaryColor }}>
                    {submitted ? '✓ Request Submitted!' : isSubmitting ? 'Sending...' : 'Get My Free Quote →'}
                  </button>
                </form>
                <div className="text-center text-slate-500 text-xs mt-4 space-y-1">
                  <p>🔒 Your information is secure and shared only with {contractor.businessName}.</p>
                  <p>
                    By submitting, you agree to our{' '}
                    <a href="/terms-of-service" target="_blank" className="text-amber-400 hover:underline">Terms</a>
                    {' '}and{' '}
                    <a href="/privacy-policy" target="_blank" className="text-amber-400 hover:underline">Privacy Policy</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <section className="py-8 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {content.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold mb-1" style={{ color: primaryColor }}>{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" data-animate className={`py-20 px-4 transition-all duration-700 ${visibleSections.has('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Professional Services</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">We provide comprehensive {contractor.niche.toLowerCase()} solutions tailored to your specific needs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {contractor.services.map((service, index) => (
              <div key={index} className="group p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-opacity-100 transition-all hover:scale-105 hover:shadow-lg cursor-pointer" style={{ borderColor: `${primaryColor}30`, transitionDelay: `${index * 50}ms` }}>
                <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform" style={{ backgroundColor: `${primaryColor}20` }}>{content.icon}</div>
                <span className="text-white font-medium group-hover:text-amber-400 transition-colors">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" data-animate className={`py-20 px-4 bg-slate-800/30 transition-all duration-700 ${visibleSections.has('benefits') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The {contractor.businessName} Difference</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Here's why homeowners in {contractor.city} trust us with their {contractor.niche.toLowerCase()} projects</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.benefits.map((benefit, index) => (
              <div key={index} className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-amber-500/30 transition-all group" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform" style={{ backgroundColor: `${primaryColor}15` }}>{benefit.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" data-animate className={`py-20 px-4 transition-all duration-700 ${visibleSections.has('process') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>How It Works</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple 4-Step Process</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">From first call to project completion, we make it easy</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.processSteps.map((step, index) => (
              <div key={index} className="relative" style={{ transitionDelay: `${index * 150}ms` }}>
                {index < 3 && <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-slate-600 to-transparent"></div>}
                <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 relative z-10">
                  <div className="text-4xl font-bold mb-4 opacity-30" style={{ color: primaryColor }}>{step.number}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Tools Section - Only for Roofing */}
      {contractor.niche === 'Roofing' && (
        <section id="free-tools" data-animate className={`py-20 px-4 bg-gradient-to-b from-slate-800/30 to-slate-900/50 transition-all duration-700 ${visibleSections.has('free-tools') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4 bg-green-500/20 text-green-400">
                🎁 FREE Homeowner Tools
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Helpful Resources for You</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Use our free AI-powered tools to learn more about your roof before making any decisions</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Tool 1: Roof Estimator */}
              <a href="/free-roof-estimate" className="group bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 hover:border-amber-500/50 transition-all hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">🏠</div>
                <h3 className="text-lg font-bold text-white mb-1">Roof Estimator</h3>
                <p className="text-slate-400 text-sm mb-3">Get instant roof measurements and price estimates using satellite imagery.</p>
                <span className="text-amber-400 text-sm font-medium group-hover:underline">Try Free →</span>
              </a>

              {/* Tool 2: Storm Damage Check */}
              <a href="/storm-damage" className="group bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 hover:border-blue-500/50 transition-all hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">⛈️</div>
                <h3 className="text-lg font-bold text-white mb-1">Storm Damage Check</h3>
                <p className="text-slate-400 text-sm mb-3">Check if your area was hit by recent storms and if you qualify for insurance.</p>
                <span className="text-blue-400 text-sm font-medium group-hover:underline">Check Now →</span>
              </a>

              {/* Tool 3: Financing Pre-Check */}
              <a href="/financing" className="group bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 hover:border-green-500/50 transition-all hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">💰</div>
                <h3 className="text-lg font-bold text-white mb-1">Financing Pre-Check</h3>
                <p className="text-slate-400 text-sm mb-3">Pre-qualify for roof financing in 60 seconds. No credit impact.</p>
                <span className="text-green-400 text-sm font-medium group-hover:underline">Pre-Qualify →</span>
              </a>

              {/* Tool 4: AI Roof Scan */}
              <a href="/roof-scan" className="group bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 hover:border-purple-500/50 transition-all hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">📸</div>
                <h3 className="text-lg font-bold text-white mb-1">AI Roof Health Scan</h3>
                <p className="text-slate-400 text-sm mb-3">Upload a photo of your roof for instant AI condition analysis.</p>
                <span className="text-purple-400 text-sm font-medium group-hover:underline">Scan Now →</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Calculator Section */}
      {contractor.showCalculator && config && (
        <section id="calculator" data-animate className={`py-20 px-4 bg-slate-800/30 transition-all duration-700 ${visibleSections.has('calculator') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl border p-8" style={{ borderColor: `${primaryColor}30`, boxShadow: `0 20px 60px ${primaryColor}10` }}>
              <div className="text-center mb-8">
                <span className="text-5xl mb-4 block">{content.icon}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Instant Price Calculator</h2>
                <p className="text-slate-400">Get a quick estimate for your project in seconds</p>
              </div>
              <div className="space-y-6">
                {config.calculatorFields.map(field => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-slate-300 mb-3">{field.label}</label>
                    {field.type === 'select' && field.options && (
                      <select value={calculatorValues[field.id] || field.defaultValue} onChange={(e) => setCalculatorValues(prev => ({ ...prev, [field.id]: e.target.value }))} className="w-full px-5 py-4 bg-slate-900/50 border rounded-xl text-white focus:outline-none transition-colors" style={{ borderColor: `${primaryColor}50` }}>
                        {field.options.map(option => (<option key={option.value} value={option.value}>{option.label}</option>))}
                      </select>
                    )}
                    {field.type === 'range' && (
                      <div className="space-y-3">
                        <input type="range" min={field.min} max={field.max} step={field.step} value={calculatorValues[field.id] || field.defaultValue} onChange={(e) => setCalculatorValues(prev => ({ ...prev, [field.id]: Number(e.target.value) }))} className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer" style={{ accentColor: primaryColor }} />
                        <div className="text-center">
                          <span className="text-3xl font-bold" style={{ color: primaryColor }}>{field.unit === '$' && '$'}{calculatorValues[field.id] || field.defaultValue}{field.unit !== '$' && ` ${field.unit}`}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <button onClick={calculateEstimate} className="w-full py-5 font-bold rounded-xl text-white text-lg transition-all hover:opacity-90 hover:scale-[1.02]" style={{ backgroundColor: primaryColor }}>Calculate My Estimate →</button>
                {estimatedPrice && (
                  <div className="p-8 rounded-2xl text-center animate-fadeIn" style={{ backgroundColor: `${primaryColor}15`, border: `2px solid ${primaryColor}40` }}>
                    <p className="text-slate-400 text-sm mb-2">Your Estimated Price Range:</p>
                    <p className="text-4xl md:text-5xl font-bold mb-4" style={{ color: primaryColor }}>${(estimatedPrice * 0.85).toLocaleString()} - ${(estimatedPrice * 1.15).toLocaleString()}</p>
                    <p className="text-slate-400 text-sm mb-6">*Final price depends on specific project requirements</p>
                    <a href="#quote-form" className="inline-block px-8 py-4 text-white font-bold rounded-xl transition-all hover:scale-105" style={{ backgroundColor: primaryColor }}>Lock In This Price →</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {contractor.showTestimonials && (
        <section id="testimonials" data-animate className={`py-20 px-4 transition-all duration-700 ${visibleSections.has('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>Customer Reviews</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
            </div>
            
            {/* Custom Testimonials */}
            {contractor.testimonials && contractor.testimonials.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {contractor.testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 rounded-2xl p-6 border relative" style={{ borderColor: `${primaryColor}20` }}>
                    <div className="flex mb-4">{[...Array(testimonial.rating)].map((_, i) => (<span key={i} className="text-xl">⭐</span>))}</div>
                    <blockquote className="text-white italic mb-4 leading-relaxed">"{testimonial.review}"</blockquote>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: `${primaryColor}20` }}>👤</div>
                      <div>
                        <p className="text-white font-bold">{testimonial.customerName}</p>
                        {testimonial.projectType && <p className="text-slate-400 text-sm">{testimonial.projectType}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Default testimonial */
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 rounded-3xl p-8 md:p-12 border relative overflow-hidden" style={{ borderColor: `${primaryColor}20` }}>
                  <div className="absolute top-4 left-4 text-8xl opacity-10" style={{ color: primaryColor }}>"</div>
                  <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-6">{[...Array(5)].map((_, i) => (<span key={i} className="text-2xl">⭐</span>))}</div>
                    <blockquote className="text-xl md:text-2xl text-white italic mb-8 leading-relaxed">"{content.testimonialText}"</blockquote>
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: `${primaryColor}20` }}>👤</div>
                      <div className="text-left">
                        <p className="text-white font-bold">Happy Homeowner</p>
                        <p className="text-slate-400 text-sm">{contractor.city}, {contractor.state}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Video Section */}
      {contractor.showVideo && contractor.videoUrl && (
        <section id="video" data-animate className={`py-20 px-4 bg-slate-800/30 transition-all duration-700 ${visibleSections.has('video') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>Watch Our Work</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">See Us In Action</h2>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-800 border" style={{ borderColor: `${primaryColor}30` }}>
              <iframe 
                src={contractor.videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/')} 
                className="w-full h-full" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen 
                title="Company Video"
              />
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {contractor.showGallery && contractor.galleryImages && contractor.galleryImages.length > 0 && (
        <section id="gallery" data-animate className={`py-20 px-4 transition-all duration-700 ${visibleSections.has('gallery') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>Our Work</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Project Gallery</h2>
              <p className="text-slate-400">See some of our recent completed projects</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {contractor.galleryImages.map((image, index) => (
                <div key={index} className="aspect-square rounded-2xl overflow-hidden border border-slate-700/50 hover:border-opacity-100 transition-all hover:scale-105 cursor-pointer" style={{ borderColor: `${primaryColor}30` }}>
                  <img src={image} alt={`Project ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {contractor.showFAQ && (
        <section id="faq" data-animate className={`py-20 px-4 bg-slate-800/30 transition-all duration-700 ${visibleSections.has('faq') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>FAQ</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {(contractor.faqs && contractor.faqs.length > 0 ? contractor.faqs : [
                { question: `How long does a typical ${contractor.niche.toLowerCase()} project take?`, answer: `Project timelines vary based on scope. Contact us for a detailed estimate for your specific project.` },
                { question: 'Do you offer free estimates?', answer: 'Yes! We offer free in-home consultations and detailed written estimates with no obligation.' },
                { question: 'Are you licensed and insured?', answer: `Yes, ${contractor.businessName} is fully licensed${contractor.licenseNumber ? ` (License #${contractor.licenseNumber})` : ''} and insured for your protection.` }
              ]).map((faq, index) => (
                <div key={index} className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer">
                      <span className="text-white font-medium pr-4">{faq.question}</span>
                      <span className="text-2xl transition-transform group-open:rotate-45" style={{ color: primaryColor }}>+</span>
                    </summary>
                    <div className="px-6 pb-6 text-slate-400">{faq.answer}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Badges Section */}
      {contractor.showBadges && contractor.badges && contractor.badges.length > 0 && (
        <section id="badges" data-animate className={`py-12 px-4 transition-all duration-700 ${visibleSections.has('badges') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {contractor.badges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 rounded-full border border-slate-700/50">
                  <span className="text-xl">🏅</span>
                  <span className="text-white font-medium">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Financing Banner */}
      {contractor.offerFinancing && contractor.financingText && (
        <section className="py-8 px-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-y border-green-500/20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="text-3xl">💳</span>
              <p className="text-lg text-white font-medium">{contractor.financingText}</p>
              <a href="#quote-form" className="px-4 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors">Learn More</a>
            </div>
          </div>
        </section>
      )}

      {/* Urgency Banner */}
      {contractor.showUrgency && contractor.urgencyText && (
        <section className="py-6 px-4" style={{ backgroundColor: `${primaryColor}15` }}>
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="text-2xl">⏰</span>
              <p className="text-lg font-bold" style={{ color: primaryColor }}>{contractor.urgencyText}</p>
              {contractor.spotsAvailable && (
                <span className="px-4 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-bold animate-pulse">Only {contractor.spotsAvailable} spots left!</span>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Service Areas */}
      {contractor.showServiceAreas && contractor.serviceCities && contractor.serviceCities.length > 0 && (
        <section id="areas" data-animate className={`py-16 px-4 bg-slate-800/30 transition-all duration-700 ${visibleSections.has('areas') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-6">Areas We Serve</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 rounded-full text-white font-medium" style={{ backgroundColor: primaryColor }}>{contractor.city}</span>
              {contractor.serviceCities.map((city, index) => (
                <span key={index} className="px-4 py-2 bg-slate-700 rounded-full text-slate-300">{city}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      {contractor.description && (
        <section id="about" data-animate className={`py-20 px-4 bg-slate-800/30 transition-all duration-700 ${visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>About Us</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Meet {contractor.businessName}</h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">{contractor.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  {contractor.yearsInBusiness > 0 && (
                    <div className="bg-slate-800/50 rounded-xl p-4">
                      <p className="text-2xl font-bold" style={{ color: primaryColor }}>{contractor.yearsInBusiness}+</p>
                      <p className="text-slate-400 text-sm">Years in Business</p>
                    </div>
                  )}
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <p className="text-2xl font-bold" style={{ color: primaryColor }}>100%</p>
                    <p className="text-slate-400 text-sm">Customer Satisfaction</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800/50 rounded-3xl p-8 border" style={{ borderColor: `${primaryColor}20` }}>
                <h3 className="text-xl font-bold text-white mb-4">Our Credentials</h3>
                <ul className="space-y-3">
                  {contractor.isInsured && (<li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">✓</span><span className="text-slate-300">Fully Insured & Liability Coverage</span></li>)}
                  {contractor.isBonded && (<li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">✓</span><span className="text-slate-300">Licensed & Bonded</span></li>)}
                  {contractor.licenseNumber && (<li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">📋</span><span className="text-slate-300">License #{contractor.licenseNumber}</span></li>)}
                  <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">🏆</span><span className="text-slate-300">{content.guaranteeText}</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mobile Contact Form */}
      <section id="quote-form" data-animate className={`py-20 px-4 lg:hidden transition-all duration-700 ${visibleSections.has('quote-form') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-lg mx-auto">
          <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl border p-8" style={{ borderColor: `${primaryColor}30` }}>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}20` }}>
                  <svg className="w-12 h-12" style={{ color: primaryColor }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
                <p className="text-slate-300 mb-6">We've received your request and will contact you within 24 hours.</p>
                <a href={`tel:${contractor.phone}`} className="inline-block px-6 py-3 rounded-xl font-bold text-white" style={{ backgroundColor: primaryColor }}>📞 Call Now for Faster Response</a>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">Get Your Free Quote</h2>
                  <p className="text-slate-400">Fill out the form and we'll contact you within 24 hours</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Your Name *" className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="Phone Number *" className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Email Address *" className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <select name="projectType" value={formData.projectType} onChange={handleInputChange} required className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors">
                    <option value="">Select Service Needed *</option>
                    {contractor.services.map((service, idx) => (<option key={idx} value={service}>{service}</option>))}
                  </select>
                  <textarea name="projectDescription" value={formData.projectDescription} onChange={handleInputChange} rows={3} placeholder="Tell us about your project..." className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none" />
                  {formError && (<div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl"><p className="text-red-400 text-sm">{formError}</p></div>)}
                  <button type="submit" disabled={isSubmitting} className="w-full py-5 font-bold rounded-xl text-white text-lg transition-all hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: primaryColor }}>{isSubmitting ? 'Sending...' : 'Get My Free Quote →'}</button>
                  <div className="text-center text-slate-500 text-xs space-y-1">
                    <p>🔒 Your information is secure and shared only with {contractor.businessName}.</p>
                    <p>
                      By submitting, you agree to our{' '}
                      <a href="/terms-of-service" target="_blank" className="text-amber-400 hover:underline">Terms</a>
                      {' '}and{' '}
                      <a href="/privacy-policy" target="_blank" className="text-amber-400 hover:underline">Privacy Policy</a>.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}dd 100%)`, boxShadow: `0 20px 60px ${primaryColor}40` }}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">Join hundreds of satisfied homeowners who chose {contractor.businessName} for their {contractor.niche.toLowerCase()} needs.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={`tel:${contractor.phone}`} className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl text-lg hover:bg-white/90 transition-all hover:scale-105">📞 Call: {contractor.phone}</a>
                <a href="#quote-form" className="px-8 py-4 bg-white/20 backdrop-blur text-white font-bold rounded-xl text-lg hover:bg-white/30 transition-all border border-white/30">Request Free Quote</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-slate-800 mb-20 md:mb-0">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{contractor.businessName}</h3>
              <p className="text-slate-400 mb-4">{contractor.tagline}</p>
              <p className="text-slate-500">📍 {contractor.city}, {contractor.state}</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                {contractor.services.slice(0, 4).map((service, idx) => (<li key={idx} className="text-slate-400 hover:text-white transition-colors cursor-pointer">{service}</li>))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <div className="space-y-3">
                <a href={`tel:${contractor.phone}`} className="flex items-center gap-2 text-lg font-bold hover:opacity-80 transition-opacity" style={{ color: primaryColor }}>📞 {contractor.phone}</a>
                <a href={`mailto:${contractor.email}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">✉️ {contractor.email}</a>
                {contractor.showWhatsApp && contractor.whatsappNumber && (<a href={`https://wa.me/${contractor.whatsappNumber.replace(/\D/g, '')}`} className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors">💬 WhatsApp</a>)}
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()} {contractor.businessName}. All rights reserved.</p>
            <p className="text-slate-600 text-sm flex items-center gap-1">Powered by <a href="/" className="hover:text-amber-500 transition-colors font-medium">EliteLeads</a> ⚡</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fadeIn { animation: fadeInUp 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default ContractorLanding;
