import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Industry, NICHE_CONFIGS, ContractorProfile } from '../types';
import { createContractor } from '../services/contractorService';
import { generateText, generateImage, generateAllContent, GenerationType } from '../services/openaiService';
import { sendLandingPageEmails } from '../services/landingEmailService';
import { getNicheImages, generateLandingContent } from '../services/contentGeneratorService';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Default FAQs by niche
const DEFAULT_FAQS: Record<Industry, { question: string; answer: string }[]> = {
  [Industry.ROOFING]: [
    { question: 'How long does a roof replacement take?', answer: 'Most residential roof replacements are completed in 1-3 days, depending on size and complexity.' },
    { question: 'Do you work with insurance companies?', answer: 'Yes! We work directly with all major insurance companies and can help you through the claims process.' },
    { question: 'What warranty do you offer?', answer: 'We offer a lifetime workmanship warranty plus manufacturer warranties on all materials.' },
  ],
  [Industry.POOLS]: [
    { question: 'How long does it take to build a pool?', answer: 'A typical inground pool takes 6-8 weeks from start to finish, depending on design complexity.' },
    { question: 'Do you handle permits?', answer: 'Yes, we handle all permits and HOA approvals as part of our service.' },
    { question: 'Do you offer maintenance services?', answer: 'Yes! We offer weekly, bi-weekly, and monthly pool maintenance packages.' },
  ],
  [Industry.SOLAR]: [
    { question: 'How much can I save with solar?', answer: 'Most homeowners save 50-90% on their electricity bills. We provide a custom savings analysis.' },
    { question: 'What happens during a power outage?', answer: 'With battery storage, you can keep your home powered. Without batteries, the system shuts off for safety.' },
    { question: 'How long does installation take?', answer: 'Most residential solar installations are completed in 1-2 days.' },
  ],
  [Industry.HVAC]: [
    { question: 'How often should I service my HVAC?', answer: 'We recommend professional maintenance twice a year - spring and fall.' },
    { question: 'How long does a new AC installation take?', answer: 'Most installations are completed in a single day.' },
    { question: 'Do you offer emergency service?', answer: 'Yes! We offer 24/7 emergency service for AC and heating breakdowns.' },
  ],
  [Industry.CONSTRUCTION]: [
    { question: 'Do you provide free estimates?', answer: 'Yes, we offer free in-home consultations and detailed written estimates.' },
    { question: 'How long does a typical remodel take?', answer: 'Timeline varies by project. Kitchen remodels typically take 4-8 weeks, bathroom remodels 2-4 weeks.' },
    { question: 'Do you handle permits?', answer: 'Yes, we handle all permits and inspections as part of our service.' },
  ],
  [Industry.LANDSCAPING]: [
    { question: 'Do you offer design services?', answer: 'Yes! We provide complete landscape design with 3D renderings before any work begins.' },
    { question: 'Do you install irrigation systems?', answer: 'Yes, we install smart irrigation systems that save water and keep your plants healthy.' },
    { question: 'Do you offer maintenance services?', answer: 'Yes! We offer weekly, bi-weekly, and monthly maintenance packages.' },
  ],
  [Industry.REMODELING]: [
    { question: 'How do you handle unexpected issues?', answer: 'We communicate immediately if we discover hidden problems and provide options before proceeding.' },
    { question: 'Can we stay home during the remodel?', answer: 'In most cases yes, though larger projects may require temporary relocation. We\'ll advise you beforehand.' },
    { question: 'Do you offer financing?', answer: 'Yes! We offer flexible financing options to help make your dream remodel affordable.' },
  ],
};

const CreateLanding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    niche: Industry.ROOFING,
    
    // Step 2: Location
    city: '',
    state: '',
    serviceArea: '25 miles',
    serviceCities: [] as string[],
    newCity: '',
    
    // Step 3: Branding & Description
    tagline: '',
    description: '',
    primaryColor: '#f59e0b',
    logoUrl: '',
    
    // Step 4: Services
    services: [] as string[],
    yearsInBusiness: 5,
    isInsured: true,
    isBonded: false,
    licenseNumber: '',
    
    // Step 5: Features & Content
    showCalculator: true,
    showWhatsApp: false,
    whatsappNumber: '',
    showFAQ: true,
    faqs: [] as { question: string; answer: string }[],
    newFaqQuestion: '',
    newFaqAnswer: '',
    showGallery: false,
    galleryImages: [] as string[],
    newGalleryUrl: '',
    showTestimonials: true,
    testimonials: [] as { customerName: string; rating: number; review: string; projectType: string }[],
    newTestimonialName: '',
    newTestimonialRating: 5,
    newTestimonialReview: '',
    newTestimonialProject: '',
    showVideo: false,
    videoUrl: '',
    showBadges: false,
    badges: [] as { name: string }[],
    newBadgeName: '',
    
    // Step 6: Extras
    offerFinancing: false,
    financingText: 'Flexible financing options available. $0 down, low monthly payments!',
    showUrgency: false,
    urgencyText: '',
    spotsAvailable: 5,
    website: '',
    calendlyUrl: '',
    facebookUrl: '',
    instagramUrl: '',
    googleBusinessUrl: ''
  });

  // AI Generation States
  const [isGenerating, setIsGenerating] = useState<Record<string, boolean>>({});
  const [editModal, setEditModal] = useState<{ type: string; index?: number } | null>(null);

  const TOTAL_STEPS = 7; // 6 steps + success

  // AI Generation Handler
  const handleAIGenerate = async (type: GenerationType, field?: string) => {
    const key = field || type;
    setIsGenerating(prev => ({ ...prev, [key]: true }));

    try {
      const result = await generateText({
        type,
        businessName: formData.businessName || 'Your Business',
        niche: formData.niche,
        city: formData.city || 'Your City',
        state: formData.state || 'State',
        services: formData.services,
        yearsInBusiness: formData.yearsInBusiness,
      });

      if (result.success && result.content) {
        switch (type) {
          case 'tagline':
            setFormData(prev => ({ ...prev, tagline: result.content as string }));
            break;
          case 'description':
            setFormData(prev => ({ ...prev, description: result.content as string }));
            break;
          case 'faq':
            const faqs = result.content as { question: string; answer: string }[];
            setFormData(prev => ({ ...prev, faqs: [...prev.faqs, ...faqs] }));
            break;
          case 'testimonial':
            const testimonials = result.content as { customerName: string; rating: number; review: string; projectType: string }[];
            setFormData(prev => ({ ...prev, testimonials: [...prev.testimonials, ...testimonials] }));
            break;
          case 'urgency':
            setFormData(prev => ({ ...prev, urgencyText: result.content as string, showUrgency: true }));
            break;
          case 'financing':
            setFormData(prev => ({ ...prev, financingText: result.content as string, offerFinancing: true }));
            break;
        }
      }
    } catch (error) {
      console.error('AI generation error:', error);
    } finally {
      setIsGenerating(prev => ({ ...prev, [key]: false }));
    }
  };

  // AI Error state
  const [aiError, setAiError] = useState<string | null>(null);

  // Generate all content at once
  const handleGenerateAllContent = async () => {
    setIsGenerating(prev => ({ ...prev, all: true }));
    setAiError(null);

    try {
      const result = await generateAllContent({
        businessName: formData.businessName || 'Your Business',
        niche: formData.niche,
        city: formData.city || 'Your City',
        state: formData.state || 'State',
        services: formData.services,
        yearsInBusiness: formData.yearsInBusiness,
      });

      // Get niche-specific images from Unsplash
      const nicheImages = getNicheImages(formData.niche);
      
      // Also generate enhanced content with Faker for testimonials
      const enhancedContent = generateLandingContent(
        formData.businessName || 'Your Business',
        formData.niche,
        formData.city || 'Your City',
        formData.state || 'State',
        formData.yearsInBusiness || 10,
        formData.services
      );

      if (result.error) {
        setAiError(result.error);
      } else {
        setFormData(prev => ({
          ...prev,
          tagline: result.tagline || prev.tagline,
          description: result.description || prev.description,
          faqs: result.faqs || prev.faqs,
          // Use enhanced testimonials with avatars and locations
          testimonials: enhancedContent.testimonials.slice(0, 3).map((t, i) => ({ 
            customerName: t.customerName,
            rating: t.rating,
            review: t.review,
            projectType: t.projectType,
            id: `ai-${i}`,
            date: t.date
          })) || prev.testimonials,
          // Auto-add gallery images from Unsplash
          galleryImages: nicheImages.gallery.slice(0, 4),
          showGallery: true,
          urgencyText: result.urgencyText || enhancedContent.urgencyText || prev.urgencyText,
          financingText: result.financingText || enhancedContent.financingText || prev.financingText,
          showUrgency: !!result.urgencyText,
          offerFinancing: !!result.financingText,
          showFAQ: true,
          showTestimonials: true,
        }));
      }
    } catch (error) {
      console.error('Generate all error:', error);
      setAiError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsGenerating(prev => ({ ...prev, all: false }));
    }
  };

  // Generate AI Image
  const handleGenerateImage = async () => {
    setIsGenerating(prev => ({ ...prev, image: true }));
    setAiError(null);

    try {
      const result = await generateImage({
        type: 'gallery',
        niche: formData.niche,
        businessName: formData.businessName || 'Your Business',
      });

      if (result.error) {
        setAiError(result.error);
      } else if (result.success && result.imageUrl) {
        setFormData(prev => ({
          ...prev,
          galleryImages: [...prev.galleryImages, result.imageUrl!],
          showGallery: true,
        }));
      }
    } catch (error) {
      console.error('Image generation error:', error);
      setAiError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsGenerating(prev => ({ ...prev, image: false }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (name === 'niche') {
      const config = NICHE_CONFIGS[value as Industry];
      if (config) {
        setFormData(prev => ({
          ...prev,
          niche: value as Industry,
          primaryColor: config.color,
          services: config.services.slice(0, 4),
          faqs: DEFAULT_FAQS[value as Industry] || []
        }));
      }
    }
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const addCity = () => {
    if (formData.newCity.trim()) {
      setFormData(prev => ({
        ...prev,
        serviceCities: [...prev.serviceCities, prev.newCity.trim()],
        newCity: ''
      }));
    }
  };

  const removeCity = (city: string) => {
    setFormData(prev => ({
      ...prev,
      serviceCities: prev.serviceCities.filter(c => c !== city)
    }));
  };

  const addFaq = () => {
    if (formData.newFaqQuestion.trim() && formData.newFaqAnswer.trim()) {
      setFormData(prev => ({
        ...prev,
        faqs: [...prev.faqs, { question: prev.newFaqQuestion.trim(), answer: prev.newFaqAnswer.trim() }],
        newFaqQuestion: '',
        newFaqAnswer: ''
      }));
    }
  };

  const removeFaq = (index: number) => {
    setFormData(prev => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index)
    }));
  };

  const addTestimonial = () => {
    if (formData.newTestimonialName.trim() && formData.newTestimonialReview.trim()) {
      setFormData(prev => ({
        ...prev,
        testimonials: [...prev.testimonials, {
          customerName: prev.newTestimonialName.trim(),
          rating: prev.newTestimonialRating,
          review: prev.newTestimonialReview.trim(),
          projectType: prev.newTestimonialProject.trim()
        }],
        newTestimonialName: '',
        newTestimonialRating: 5,
        newTestimonialReview: '',
        newTestimonialProject: ''
      }));
    }
  };

  const removeTestimonial = (index: number) => {
    setFormData(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== index)
    }));
  };

  const addGalleryImage = () => {
    if (formData.newGalleryUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        galleryImages: [...prev.galleryImages, prev.newGalleryUrl.trim()],
        newGalleryUrl: ''
      }));
    }
  };

  const removeGalleryImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index)
    }));
  };

  const addBadge = () => {
    if (formData.newBadgeName.trim()) {
      setFormData(prev => ({
        ...prev,
        badges: [...prev.badges, { name: prev.newBadgeName.trim() }],
        newBadgeName: ''
      }));
    }
  };

  const removeBadge = (index: number) => {
    setFormData(prev => ({
      ...prev,
      badges: prev.badges.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const profile: Omit<ContractorProfile, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'leadCount' | 'viewCount'> = {
        businessName: formData.businessName,
        ownerName: formData.ownerName,
        email: formData.email,
        phone: formData.phone,
        niche: formData.niche,
        city: formData.city,
        state: formData.state,
        serviceArea: formData.serviceArea,
        serviceCities: formData.serviceCities.length > 0 ? formData.serviceCities : undefined,
        tagline: formData.tagline || `Quality ${formData.niche} Services in ${formData.city}`,
        description: formData.description || `${formData.businessName} provides professional ${formData.niche.toLowerCase()} services to homeowners in ${formData.city} and surrounding areas.`,
        primaryColor: formData.primaryColor,
        logoUrl: formData.logoUrl || undefined,
        services: formData.services,
        yearsInBusiness: formData.yearsInBusiness,
        isInsured: formData.isInsured,
        isBonded: formData.isBonded,
        licenseNumber: formData.licenseNumber || undefined,
        website: formData.website || undefined,
        facebookUrl: formData.facebookUrl || undefined,
        instagramUrl: formData.instagramUrl || undefined,
        googleBusinessUrl: formData.googleBusinessUrl || undefined,
        calendlyUrl: formData.calendlyUrl || undefined,
        showCalculator: formData.showCalculator,
        showWhatsApp: formData.showWhatsApp,
        whatsappNumber: formData.whatsappNumber || undefined,
        showFAQ: formData.showFAQ,
        faqs: formData.faqs.length > 0 ? formData.faqs : undefined,
        showGallery: formData.showGallery,
        galleryImages: formData.galleryImages.length > 0 ? formData.galleryImages : undefined,
        showTestimonials: formData.showTestimonials,
        testimonials: formData.testimonials.length > 0 ? formData.testimonials.map((t, i) => ({ ...t, id: `t${i}`, date: new Date().toISOString() })) : undefined,
        showVideo: formData.showVideo,
        videoUrl: formData.videoUrl || undefined,
        showBadges: formData.showBadges,
        badges: formData.badges.length > 0 ? formData.badges : undefined,
        showServiceAreas: formData.serviceCities.length > 0,
        offerFinancing: formData.offerFinancing,
        financingText: formData.offerFinancing ? formData.financingText : undefined,
        showUrgency: formData.showUrgency,
        urgencyText: formData.showUrgency ? formData.urgencyText : undefined,
        spotsAvailable: formData.showUrgency ? formData.spotsAvailable : undefined,
        isActive: true,
        isPremium: false
      };

      const result = await createContractor(profile);

      if (result.success && result.slug) {
        setCreatedSlug(result.slug);
        setStep(TOTAL_STEPS);
        
        // Send welcome email to contractor and notification to admin
        const landingUrl = `${window.location.origin}/p/${result.slug}`;
        try {
          await sendLandingPageEmails({
            contractor: {
              businessName: formData.businessName,
              ownerName: formData.ownerName,
              email: formData.email,
              phone: formData.phone,
              niche: formData.niche,
              city: formData.city,
              state: formData.state,
              slug: result.slug
            },
            landingUrl
          });
          console.log('Landing page emails sent successfully');
        } catch (emailError) {
          // Don't fail the whole process if email fails
          console.error('Failed to send landing page emails:', emailError);
        }
      } else {
        setError(result.error || 'Failed to create landing page');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const validateStep = (currentStep: number): boolean => {
    switch (currentStep) {
      case 1: return !!(formData.businessName && formData.ownerName && formData.email && formData.phone);
      case 2: return !!(formData.city && formData.state);
      case 3: return true;
      case 4: return formData.services.length > 0;
      case 5: return true;
      case 6: return true;
      default: return true;
    }
  };

  const currentNicheConfig = NICHE_CONFIGS[formData.niche];
  const primaryColor = formData.primaryColor;

  const inputClass = "w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors";
  const labelClass = "block text-sm font-medium text-slate-300 mb-2";

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 mb-4">
              <span className="text-amber-400 text-sm font-medium">🎁 100% FREE - No Credit Card Required</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Create Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Free Landing Page</span>
            </h1>
            <p className="text-lg text-slate-400">Build a professional landing page in minutes</p>
          </div>

          {/* Progress Steps */}
          {step < TOTAL_STEPS && (
            <div className="flex justify-between mb-8 relative px-4">
              <div className="absolute top-5 left-8 right-8 h-0.5 bg-slate-700">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500" style={{ width: `${((step - 1) / 5) * 100}%` }} />
              </div>
              {[1, 2, 3, 4, 5, 6].map((s) => (
                <div key={s} className="relative z-10 flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    s < step ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
                    : s === step ? 'bg-amber-500/20 border-2 border-amber-500 text-amber-400' 
                    : 'bg-slate-800 text-slate-500'
                  }`}>
                    {s < step ? '✓' : s}
                  </div>
                  <span className={`mt-2 text-xs hidden md:block ${s <= step ? 'text-slate-300' : 'text-slate-600'}`}>
                    {s === 1 && 'Basic'}
                    {s === 2 && 'Location'}
                    {s === 3 && 'Brand'}
                    {s === 4 && 'Services'}
                    {s === 5 && 'Content'}
                    {s === 6 && 'Extras'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Form Card */}
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 md:p-8">
            
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">📋 Basic Information</h2>
                  <p className="text-slate-400">Tell us about your business</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Business Name *</label>
                    <input type="text" name="businessName" value={formData.businessName} onChange={handleInputChange} className={inputClass} placeholder="ABC Roofing Co." />
                  </div>
                  <div>
                    <label className={labelClass}>Owner Name *</label>
                    <input type="text" name="ownerName" value={formData.ownerName} onChange={handleInputChange} className={inputClass} placeholder="John Smith" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={inputClass} placeholder="john@abcroofing.com" />
                  </div>
                  <div>
                    <label className={labelClass}>Phone *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className={inputClass} placeholder="(555) 123-4567" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Industry *</label>
                  <select name="niche" value={formData.niche} onChange={handleInputChange} className={inputClass}>
                    {Object.values(Industry).map(industry => (
                      <option key={industry} value={industry}>{NICHE_CONFIGS[industry]?.icon} {industry}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Location */}
            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">📍 Service Location</h2>
                  <p className="text-slate-400">Where do you provide services?</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>City *</label>
                    <input type="text" name="city" value={formData.city} onChange={handleInputChange} className={inputClass} placeholder="Miami" />
                  </div>
                  <div>
                    <label className={labelClass}>State *</label>
                    <input type="text" name="state" value={formData.state} onChange={handleInputChange} className={inputClass} placeholder="FL" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Service Area Radius</label>
                  <select name="serviceArea" value={formData.serviceArea} onChange={handleInputChange} className={inputClass}>
                    <option value="10 miles">10 miles radius</option>
                    <option value="25 miles">25 miles radius</option>
                    <option value="50 miles">50 miles radius</option>
                    <option value="100 miles">100+ miles radius</option>
                    <option value="statewide">Statewide</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Additional Cities Served (Optional)</label>
                  <div className="flex gap-2">
                    <input type="text" name="newCity" value={formData.newCity} onChange={handleInputChange} className={inputClass} placeholder="Add a city..." onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCity())} />
                    <button type="button" onClick={addCity} className="px-4 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-colors">+</button>
                  </div>
                  {formData.serviceCities.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {formData.serviceCities.map((city, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-700 text-white rounded-full text-sm flex items-center gap-2">
                          {city}
                          <button onClick={() => removeCity(city)} className="text-red-400 hover:text-red-300">×</button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Branding */}
            {step === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">🎨 Branding</h2>
                  <p className="text-slate-400">Customize your page appearance</p>
                </div>

                {/* AI Generate All Button */}
                <div className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="text-white font-bold flex items-center gap-2">
                        <span className="text-2xl">✨</span> AI Content Generator
                      </h3>
                      <p className="text-slate-400 text-sm">Generate all text content with one click</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGenerateAllContent}
                      disabled={isGenerating.all}
                      className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {isGenerating.all ? (
                        <>
                          <span className="animate-spin">⏳</span> Generating...
                        </>
                      ) : (
                        <>
                          <span>🚀</span> Generate All Content
                        </>
                      )}
                    </button>
                  </div>
                  
                  {/* AI Error Display */}
                  {aiError && (
                    <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                      <div className="flex items-start gap-3">
                        <span className="text-red-400 text-xl">⚠️</span>
                        <div className="flex-1">
                          <p className="text-red-400 font-medium">AI Generation Error</p>
                          <p className="text-red-300 text-sm mt-1">{aiError}</p>
                          {aiError.includes('dev:netlify') && (
                            <div className="mt-3 p-3 bg-slate-800 rounded-lg">
                              <p className="text-slate-300 text-xs font-mono">
                                💡 Run this command in your terminal:
                              </p>
                              <code className="text-yellow-400 text-sm font-mono mt-1 block">
                                npm run dev:netlify
                              </code>
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setAiError(null)}
                          className="text-slate-400 hover:text-white transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelClass}>Tagline</label>
                    <button
                      type="button"
                      onClick={() => handleAIGenerate('tagline')}
                      disabled={isGenerating.tagline}
                      className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
                    >
                      {isGenerating.tagline ? '⏳' : '✨'} {isGenerating.tagline ? 'Generating...' : 'Generate with AI'}
                    </button>
                  </div>
                  <input type="text" name="tagline" value={formData.tagline} onChange={handleInputChange} className={inputClass} placeholder={`Quality ${formData.niche} Services You Can Trust`} />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelClass}>Business Description</label>
                    <button
                      type="button"
                      onClick={() => handleAIGenerate('description')}
                      disabled={isGenerating.description}
                      className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
                    >
                      {isGenerating.description ? '⏳' : '✨'} {isGenerating.description ? 'Generating...' : 'Generate with AI'}
                    </button>
                  </div>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} rows={4} className={inputClass} placeholder="Tell potential customers about your business, experience, and what makes you different..." />
                </div>

                <div>
                  <label className={labelClass}>Primary Color</label>
                  <div className="flex gap-3 flex-wrap">
                    {['#f59e0b', '#3b82f6', '#22c55e', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#f97316'].map(color => (
                      <button key={color} type="button" onClick={() => setFormData(prev => ({ ...prev, primaryColor: color }))} 
                        className={`w-12 h-12 rounded-xl border-2 transition-all ${formData.primaryColor === color ? 'border-white scale-110' : 'border-transparent'}`} 
                        style={{ backgroundColor: color }} 
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Logo URL (Optional)</label>
                  <input type="url" name="logoUrl" value={formData.logoUrl} onChange={handleInputChange} className={inputClass} placeholder="https://yoursite.com/logo.png" />
                  <p className="text-xs text-slate-500 mt-1">Upload your logo to a service like Imgur or Cloudinary and paste the URL</p>
                </div>
              </div>
            )}

            {/* Step 4: Services */}
            {step === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">🔧 Services & Credentials</h2>
                  <p className="text-slate-400">Select services you offer</p>
                </div>

                <div>
                  <label className={labelClass}>Services Offered *</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {currentNicheConfig?.services.map(service => (
                      <label key={service} className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        formData.services.includes(service) 
                          ? 'border-amber-500 bg-amber-500/10 text-white' 
                          : 'border-slate-600 text-slate-400 hover:border-slate-500'
                      }`}>
                        <input type="checkbox" checked={formData.services.includes(service)} onChange={() => handleServiceToggle(service)} className="hidden" />
                        <span className="text-sm">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Years in Business</label>
                    <input type="number" name="yearsInBusiness" value={formData.yearsInBusiness} onChange={handleInputChange} className={inputClass} min="0" max="100" />
                  </div>
                  <div>
                    <label className={labelClass}>License # (Optional)</label>
                    <input type="text" name="licenseNumber" value={formData.licenseNumber} onChange={handleInputChange} className={inputClass} placeholder="CCC123456" />
                  </div>
                </div>

                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="isInsured" checked={formData.isInsured} onChange={handleInputChange} className="w-5 h-5 rounded" />
                    <span className="text-white">Fully Insured</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="isBonded" checked={formData.isBonded} onChange={handleInputChange} className="w-5 h-5 rounded" />
                    <span className="text-white">Licensed & Bonded</span>
                  </label>
                </div>
              </div>
            )}

            {/* Step 5: Features & Content */}
            {step === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">✨ Page Features</h2>
                  <p className="text-slate-400">Choose what to show on your landing page</p>
                </div>

                {/* Feature Toggles */}
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { key: 'showCalculator', label: '🧮 Price Calculator', desc: 'Let visitors estimate project costs' },
                    { key: 'showFAQ', label: '❓ FAQ Section', desc: 'Answer common questions' },
                    { key: 'showTestimonials', label: '⭐ Customer Reviews', desc: 'Show social proof' },
                    { key: 'showGallery', label: '📸 Photo Gallery', desc: 'Showcase your work' },
                    { key: 'showVideo', label: '🎬 Video Section', desc: 'Embed a YouTube video' },
                    { key: 'showWhatsApp', label: '💬 WhatsApp Button', desc: 'Let customers message you' },
                  ].map(feature => (
                    <label key={feature.key} className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      formData[feature.key as keyof typeof formData] 
                        ? 'border-amber-500 bg-amber-500/10' 
                        : 'border-slate-600 hover:border-slate-500'
                    }`}>
                      <div className="flex items-center gap-3">
                        <input type="checkbox" name={feature.key} checked={formData[feature.key as keyof typeof formData] as boolean} onChange={handleInputChange} className="w-5 h-5 rounded" />
                        <div>
                          <span className="text-white font-medium">{feature.label}</span>
                          <p className="text-slate-400 text-xs">{feature.desc}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                {/* WhatsApp Number */}
                {formData.showWhatsApp && (
                  <div>
                    <label className={labelClass}>WhatsApp Number</label>
                    <input type="tel" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleInputChange} className={inputClass} placeholder="+1 555 123 4567" />
                  </div>
                )}

                {/* Video URL */}
                {formData.showVideo && (
                  <div>
                    <label className={labelClass}>YouTube Video URL</label>
                    <input type="url" name="videoUrl" value={formData.videoUrl} onChange={handleInputChange} className={inputClass} placeholder="https://youtube.com/watch?v=..." />
                  </div>
                )}

                {/* FAQs */}
                {formData.showFAQ && (
                  <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-bold">FAQs ({formData.faqs.length})</h3>
                      <button
                        type="button"
                        onClick={() => handleAIGenerate('faq')}
                        disabled={isGenerating.faq}
                        className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
                      >
                        {isGenerating.faq ? '⏳' : '✨'} {isGenerating.faq ? 'Generating...' : 'Generate FAQs with AI'}
                      </button>
                    </div>
                    
                    {formData.faqs.map((faq, i) => (
                      <div key={i} className="p-3 bg-slate-700/50 rounded-lg mb-2 group">
                        <div className="flex justify-between items-start">
                          <div className="flex-1 cursor-pointer" onClick={() => setEditModal({ type: 'faq', index: i })}>
                            <p className="text-white text-sm font-medium">{faq.question}</p>
                            <p className="text-slate-400 text-xs">{faq.answer}</p>
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => setEditModal({ type: 'faq', index: i })} className="text-blue-400 hover:text-blue-300 p-1">✏️</button>
                            <button onClick={() => removeFaq(i)} className="text-red-400 hover:text-red-300 p-1">×</button>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="space-y-2 mt-4">
                      <input type="text" name="newFaqQuestion" value={formData.newFaqQuestion} onChange={handleInputChange} className={inputClass} placeholder="Question..." />
                      <textarea name="newFaqAnswer" value={formData.newFaqAnswer} onChange={handleInputChange} className={inputClass} rows={2} placeholder="Answer..." />
                      <button type="button" onClick={addFaq} className="px-4 py-2 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition-colors">+ Add FAQ</button>
                    </div>
                  </div>
                )}

                {/* Testimonials */}
                {formData.showTestimonials && (
                  <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-bold">Customer Reviews ({formData.testimonials.length})</h3>
                      <button
                        type="button"
                        onClick={() => handleAIGenerate('testimonial')}
                        disabled={isGenerating.testimonial}
                        className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
                      >
                        {isGenerating.testimonial ? '⏳' : '✨'} {isGenerating.testimonial ? 'Generating...' : 'Generate Reviews with AI'}
                      </button>
                    </div>
                    
                    {formData.testimonials.map((t, i) => (
                      <div key={i} className="p-3 bg-slate-700/50 rounded-lg mb-2 group">
                        <div className="flex justify-between items-start">
                          <div className="flex-1 cursor-pointer" onClick={() => setEditModal({ type: 'testimonial', index: i })}>
                            <p className="text-amber-400">{'⭐'.repeat(t.rating)}</p>
                            <p className="text-white text-sm">"{t.review}"</p>
                            <p className="text-slate-400 text-xs">- {t.customerName} {t.projectType && `(${t.projectType})`}</p>
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => setEditModal({ type: 'testimonial', index: i })} className="text-blue-400 hover:text-blue-300 p-1">✏️</button>
                            <button onClick={() => removeTestimonial(i)} className="text-red-400 hover:text-red-300 p-1">×</button>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="space-y-2 mt-4">
                      <div className="grid grid-cols-2 gap-2">
                        <input type="text" name="newTestimonialName" value={formData.newTestimonialName} onChange={handleInputChange} className={inputClass} placeholder="Customer name" />
                        <select name="newTestimonialRating" value={formData.newTestimonialRating} onChange={handleInputChange} className={inputClass}>
                          <option value={5}>5 Stars ⭐⭐⭐⭐⭐</option>
                          <option value={4}>4 Stars ⭐⭐⭐⭐</option>
                          <option value={3}>3 Stars ⭐⭐⭐</option>
                        </select>
                      </div>
                      <textarea name="newTestimonialReview" value={formData.newTestimonialReview} onChange={handleInputChange} className={inputClass} rows={2} placeholder="Their review..." />
                      <input type="text" name="newTestimonialProject" value={formData.newTestimonialProject} onChange={handleInputChange} className={inputClass} placeholder="Project type (optional)" />
                      <button type="button" onClick={addTestimonial} className="px-4 py-2 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition-colors">+ Add Review</button>
                    </div>
                  </div>
                )}

                {/* Gallery */}
                {formData.showGallery && (
                  <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-bold">Photo Gallery ({formData.galleryImages.length})</h3>
                      <button
                        type="button"
                        onClick={handleGenerateImage}
                        disabled={isGenerating.image}
                        className="text-xs px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 rounded-lg hover:from-purple-500/30 hover:to-pink-500/30 transition-colors disabled:opacity-50 flex items-center gap-1 border border-purple-500/30"
                      >
                        {isGenerating.image ? '⏳' : '🎨'} {isGenerating.image ? 'Generating Image...' : 'Generate AI Image (DALL-E)'}
                      </button>
                    </div>
                    
                    {formData.galleryImages.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                        {formData.galleryImages.map((url, i) => (
                          <div key={i} className="relative aspect-square bg-slate-700 rounded-lg overflow-hidden group">
                            <img src={url} alt={`Gallery ${i+1}`} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button onClick={() => removeGalleryImage(i)} className="w-8 h-8 bg-red-500 text-white rounded-full text-lg hover:bg-red-600 transition-colors">×</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      <input type="url" name="newGalleryUrl" value={formData.newGalleryUrl} onChange={handleInputChange} className={inputClass} placeholder="Or paste an image URL..." />
                      <button type="button" onClick={addGalleryImage} className="px-4 py-2 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition-colors whitespace-nowrap">+ Add</button>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Generate AI images or upload to Imgur and paste URLs</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 6: Extras */}
            {step === 6 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">🚀 Final Touches</h2>
                  <p className="text-slate-400">Add finishing touches to your page</p>
                </div>

                {/* Urgency */}
                <div className={`p-4 rounded-xl border transition-all ${formData.showUrgency ? 'border-amber-500 bg-amber-500/10' : 'border-slate-700'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" name="showUrgency" checked={formData.showUrgency} onChange={handleInputChange} className="w-5 h-5 rounded" />
                      <span className="text-white font-medium">⏰ Add Urgency/Scarcity</span>
                    </label>
                    {formData.showUrgency && (
                      <button
                        type="button"
                        onClick={() => handleAIGenerate('urgency')}
                        disabled={isGenerating.urgency}
                        className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
                      >
                        {isGenerating.urgency ? '⏳' : '✨'} Generate with AI
                      </button>
                    )}
                  </div>
                  {formData.showUrgency && (
                    <div className="space-y-3 mt-3">
                      <input type="text" name="urgencyText" value={formData.urgencyText} onChange={handleInputChange} className={inputClass} placeholder="Limited spots available this month!" />
                      <div>
                        <label className={labelClass}>Spots Available</label>
                        <input type="number" name="spotsAvailable" value={formData.spotsAvailable} onChange={handleInputChange} className={inputClass} min="1" max="20" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Financing */}
                <div className={`p-4 rounded-xl border transition-all ${formData.offerFinancing ? 'border-green-500 bg-green-500/10' : 'border-slate-700'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" name="offerFinancing" checked={formData.offerFinancing} onChange={handleInputChange} className="w-5 h-5 rounded" />
                      <span className="text-white font-medium">💳 Offer Financing</span>
                    </label>
                    {formData.offerFinancing && (
                      <button
                        type="button"
                        onClick={() => handleAIGenerate('financing')}
                        disabled={isGenerating.financing}
                        className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
                      >
                        {isGenerating.financing ? '⏳' : '✨'} Generate with AI
                      </button>
                    )}
                  </div>
                  {formData.offerFinancing && (
                    <textarea name="financingText" value={formData.financingText} onChange={handleInputChange} className={inputClass} rows={2} placeholder="Flexible financing options available..." />
                  )}
                </div>

                {/* Badges/Certifications */}
                <div className={`p-4 rounded-xl border transition-all ${formData.showBadges ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700'}`}>
                  <label className="flex items-center gap-3 cursor-pointer mb-3">
                    <input type="checkbox" name="showBadges" checked={formData.showBadges} onChange={handleInputChange} className="w-5 h-5 rounded" />
                    <span className="text-white font-medium">🏅 Show Certifications/Badges</span>
                  </label>
                  {formData.showBadges && (
                    <div className="space-y-3">
                      {formData.badges.map((badge, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 bg-slate-700/50 rounded-lg">
                          <span className="text-white text-sm">🏅 {badge.name}</span>
                          <button onClick={() => removeBadge(i)} className="text-red-400 hover:text-red-300 ml-auto">×</button>
                        </div>
                      ))}
                      <div className="flex gap-2">
                        <input type="text" name="newBadgeName" value={formData.newBadgeName} onChange={handleInputChange} className={inputClass} placeholder="e.g., BBB A+ Rated, GAF Certified, etc." />
                        <button type="button" onClick={addBadge} className="px-4 py-2 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition-colors whitespace-nowrap">+ Add</button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Social Links */}
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <h3 className="text-white font-bold mb-4">🔗 Social Links (Optional)</h3>
                  <div className="space-y-3">
                    <input type="url" name="website" value={formData.website} onChange={handleInputChange} className={inputClass} placeholder="🌐 Website URL" />
                    <input type="url" name="facebookUrl" value={formData.facebookUrl} onChange={handleInputChange} className={inputClass} placeholder="📘 Facebook URL" />
                    <input type="url" name="instagramUrl" value={formData.instagramUrl} onChange={handleInputChange} className={inputClass} placeholder="📷 Instagram URL" />
                    <input type="url" name="googleBusinessUrl" value={formData.googleBusinessUrl} onChange={handleInputChange} className={inputClass} placeholder="📍 Google Business URL" />
                    <input type="url" name="calendlyUrl" value={formData.calendlyUrl} onChange={handleInputChange} className={inputClass} placeholder="📅 Calendly URL (for scheduling)" />
                  </div>
                </div>
              </div>
            )}

            {/* Success Step */}
            {step === TOTAL_STEPS && createdSlug && (
              <div className="text-center py-8 animate-fadeIn">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                  <svg className="w-12 h-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">🎉 Your Page is Live!</h2>
                <p className="text-slate-400 mb-6">Share this link with your customers</p>
                
                <div className="p-4 bg-slate-800 rounded-xl mb-6">
                  <code className="text-amber-400 text-lg break-all">
                    {window.location.origin}/p/{createdSlug}
                  </code>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href={`/p/${createdSlug}`} target="_blank" className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-lg transition-all">
                    View Your Page →
                  </a>
                  <a href={`/dashboard/${createdSlug}`} className="px-6 py-3 bg-slate-700 text-white font-bold rounded-xl hover:bg-slate-600 transition-colors">
                    Go to Dashboard
                  </a>
                </div>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl mt-6">
                <p className="text-red-400">{error}</p>
              </div>
            )}

            {/* Navigation Buttons */}
            {step < TOTAL_STEPS && (
              <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
                <button
                  type="button"
                  onClick={() => setStep(s => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className={`px-6 py-3 rounded-xl font-medium transition-colors ${step === 1 ? 'opacity-30 cursor-not-allowed' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                >
                  ← Back
                </button>
                
                {step < 6 ? (
                  <button
                    type="button"
                    onClick={() => setStep(s => s + 1)}
                    disabled={!validateStep(step)}
                    className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting || !validateStep(step)}
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Creating...' : '🚀 Create My Page'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setEditModal(null)}>
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 w-full max-w-lg animate-fadeIn" onClick={(e) => e.stopPropagation()}>
            {editModal.type === 'faq' && editModal.index !== undefined && (
              <>
                <h3 className="text-xl font-bold text-white mb-4">✏️ Edit FAQ</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Question</label>
                    <input
                      type="text"
                      value={formData.faqs[editModal.index]?.question || ''}
                      onChange={(e) => {
                        const newFaqs = [...formData.faqs];
                        newFaqs[editModal.index!] = { ...newFaqs[editModal.index!], question: e.target.value };
                        setFormData(prev => ({ ...prev, faqs: newFaqs }));
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Answer</label>
                    <textarea
                      value={formData.faqs[editModal.index]?.answer || ''}
                      onChange={(e) => {
                        const newFaqs = [...formData.faqs];
                        newFaqs[editModal.index!] = { ...newFaqs[editModal.index!], answer: e.target.value };
                        setFormData(prev => ({ ...prev, faqs: newFaqs }));
                      }}
                      rows={4}
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            {editModal.type === 'testimonial' && editModal.index !== undefined && (
              <>
                <h3 className="text-xl font-bold text-white mb-4">✏️ Edit Review</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Customer Name</label>
                      <input
                        type="text"
                        value={formData.testimonials[editModal.index]?.customerName || ''}
                        onChange={(e) => {
                          const newTestimonials = [...formData.testimonials];
                          newTestimonials[editModal.index!] = { ...newTestimonials[editModal.index!], customerName: e.target.value };
                          setFormData(prev => ({ ...prev, testimonials: newTestimonials }));
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Rating</label>
                      <select
                        value={formData.testimonials[editModal.index]?.rating || 5}
                        onChange={(e) => {
                          const newTestimonials = [...formData.testimonials];
                          newTestimonials[editModal.index!] = { ...newTestimonials[editModal.index!], rating: Number(e.target.value) };
                          setFormData(prev => ({ ...prev, testimonials: newTestimonials }));
                        }}
                        className={inputClass}
                      >
                        <option value={5}>5 Stars ⭐⭐⭐⭐⭐</option>
                        <option value={4}>4 Stars ⭐⭐⭐⭐</option>
                        <option value={3}>3 Stars ⭐⭐⭐</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Review</label>
                    <textarea
                      value={formData.testimonials[editModal.index]?.review || ''}
                      onChange={(e) => {
                        const newTestimonials = [...formData.testimonials];
                        newTestimonials[editModal.index!] = { ...newTestimonials[editModal.index!], review: e.target.value };
                        setFormData(prev => ({ ...prev, testimonials: newTestimonials }));
                      }}
                      rows={4}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Project Type (Optional)</label>
                    <input
                      type="text"
                      value={formData.testimonials[editModal.index]?.projectType || ''}
                      onChange={(e) => {
                        const newTestimonials = [...formData.testimonials];
                        newTestimonials[editModal.index!] = { ...newTestimonials[editModal.index!], projectType: e.target.value };
                        setFormData(prev => ({ ...prev, testimonials: newTestimonials }));
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setEditModal(null)}
                className="px-6 py-2 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default CreateLanding;
