import React, { useState } from 'react';
import { saveToolLead } from '../services/toolLeadService';

interface PoolEstimate {
  basePrice: { min: number; max: number };
  totalPrice: { min: number; max: number };
  breakdown: {
    category: string;
    item: string;
    price: { min: number; max: number };
  }[];
  monthlyPayment: number;
  timeline: string;
}

// Pool size options with base prices
const POOL_SIZES = [
  { id: 'small', label: 'Small (10x20 ft)', sqft: 200, basePrice: { min: 25000, max: 35000 }, icon: '🏊' },
  { id: 'medium', label: 'Medium (15x30 ft)', sqft: 450, basePrice: { min: 40000, max: 55000 }, icon: '🏊‍♂️' },
  { id: 'large', label: 'Large (20x40 ft)', sqft: 800, basePrice: { min: 60000, max: 85000 }, icon: '🌊' },
  { id: 'custom', label: 'Custom/Freeform', sqft: 600, basePrice: { min: 70000, max: 120000 }, icon: '✨' },
];

// Pool types with multipliers
const POOL_TYPES = [
  { id: 'vinyl', label: 'Vinyl Liner', multiplier: 0.7, durability: '5-9 years liner life', icon: '📦' },
  { id: 'fiberglass', label: 'Fiberglass', multiplier: 1.0, durability: '25+ years', icon: '🛡️' },
  { id: 'concrete', label: 'Concrete/Gunite', multiplier: 1.3, durability: '50+ years', icon: '🪨' },
  { id: 'infinity', label: 'Infinity Edge', multiplier: 1.8, durability: '50+ years', icon: '♾️' },
];

// Finish options
const FINISHES = [
  { id: 'plaster', label: 'Standard Plaster', price: 0, icon: '⚪' },
  { id: 'pebble', label: 'Pebble Tech', price: { min: 5000, max: 8000 }, icon: '🪨' },
  { id: 'quartz', label: 'Quartz Aggregate', price: { min: 8000, max: 12000 }, icon: '💎' },
  { id: 'glass', label: 'Glass Tile', price: { min: 15000, max: 30000 }, icon: '✨' },
];

// Add-on features
const FEATURES = [
  { id: 'heating', label: 'Pool Heater', price: { min: 3000, max: 6000 }, icon: '🔥' },
  { id: 'spa', label: 'Attached Spa/Hot Tub', price: { min: 15000, max: 25000 }, icon: '♨️' },
  { id: 'lighting', label: 'LED Lighting Package', price: { min: 1500, max: 4000 }, icon: '💡' },
  { id: 'waterfall', label: 'Waterfall Feature', price: { min: 3000, max: 8000 }, icon: '🌊' },
  { id: 'deck', label: 'Concrete Deck (500 sq ft)', price: { min: 5000, max: 12000 }, icon: '🧱' },
  { id: 'pavers', label: 'Paver Deck Upgrade', price: { min: 8000, max: 18000 }, icon: '🔲' },
  { id: 'cover', label: 'Automatic Pool Cover', price: { min: 8000, max: 15000 }, icon: '🎯' },
  { id: 'salt', label: 'Salt Chlorine System', price: { min: 1500, max: 3000 }, icon: '🧂' },
  { id: 'slides', label: 'Slide/Diving Board', price: { min: 2000, max: 8000 }, icon: '🛝' },
  { id: 'outdoor', label: 'Outdoor Kitchen Area', price: { min: 10000, max: 30000 }, icon: '🍖' },
];

const PoolCostCalculator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [poolSize, setPoolSize] = useState('');
  const [poolType, setPoolType] = useState('');
  const [finish, setFinish] = useState('plaster');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [estimate, setEstimate] = useState<PoolEstimate | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [timeline, setTimeline] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures(prev => 
      prev.includes(featureId) 
        ? prev.filter(f => f !== featureId)
        : [...prev, featureId]
    );
  };

  const calculateEstimate = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const size = POOL_SIZES.find(s => s.id === poolSize)!;
      const type = POOL_TYPES.find(t => t.id === poolType)!;
      const finishOption = FINISHES.find(f => f.id === finish)!;
      
      // Base price with type multiplier
      const baseMin = Math.round(size.basePrice.min * type.multiplier);
      const baseMax = Math.round(size.basePrice.max * type.multiplier);
      
      const breakdown: PoolEstimate['breakdown'] = [
        { category: 'Base', item: `${size.label} ${type.label} Pool`, price: { min: baseMin, max: baseMax } },
      ];
      
      // Add finish cost
      if (typeof finishOption.price === 'object') {
        breakdown.push({ 
          category: 'Finish', 
          item: finishOption.label, 
          price: finishOption.price 
        });
      }
      
      // Add selected features
      selectedFeatures.forEach(featureId => {
        const feature = FEATURES.find(f => f.id === featureId)!;
        breakdown.push({
          category: 'Feature',
          item: feature.label,
          price: feature.price,
        });
      });
      
      // Calculate totals
      const totalMin = breakdown.reduce((sum, item) => sum + item.price.min, 0);
      const totalMax = breakdown.reduce((sum, item) => sum + item.price.max, 0);
      
      // Monthly payment (assuming 10-year loan at 7%)
      const avgTotal = (totalMin + totalMax) / 2;
      const monthlyPayment = Math.round((avgTotal * 0.07 / 12) / (1 - Math.pow(1 + 0.07/12, -120)) * (avgTotal / 10000));
      
      // Timeline based on pool type and features
      let timelineWeeks = type.id === 'vinyl' ? 4 : type.id === 'fiberglass' ? 3 : 10;
      if (selectedFeatures.includes('spa')) timelineWeeks += 2;
      if (selectedFeatures.includes('outdoor')) timelineWeeks += 3;
      
      setEstimate({
        basePrice: { min: baseMin, max: baseMax },
        totalPrice: { min: totalMin, max: totalMax },
        breakdown,
        monthlyPayment,
        timeline: `${timelineWeeks}-${timelineWeeks + 4} weeks`,
      });
      
      setIsCalculating(false);
      setStep(4);
    }, 1500);
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone) return;
    setIsSubmitting(true);
    
    try {
      const size = POOL_SIZES.find(s => s.id === poolSize);
      const type = POOL_TYPES.find(t => t.id === poolType);
      
      await saveToolLead({
        name,
        email,
        phone,
        address: address || undefined,
        toolType: 'pool_cost_calculator' as any,
        toolName: 'Pool Cost Calculator',
        poolSize: size?.label || poolSize,
        poolSqft: size?.sqft || 0,
        poolType: type?.label || poolType,
        finish: FINISHES.find(f => f.id === finish)?.label || finish,
        features: selectedFeatures.map(f => FEATURES.find(feat => feat.id === f)?.label || f),
        estimatedCost: estimate?.totalPrice || { min: 0, max: 0 },
        monthlyPayment: estimate?.monthlyPayment || 0,
        projectTimeline: timeline,
      } as any).then(result => {
        console.log('📋 Pool Cost Calculator lead result:', {
          trackingId: result.trackingId,
          emailSent: result.emailSent,
          success: result.success
        });
        if (!result.emailSent) {
          console.warn('⚠️ Email was not sent for Pool Cost Calculator lead');
        }
      });
      
      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error saving Pool Cost Calculator lead:', error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
          <span>🏊</span>
          <span>Pool Cost Calculator</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          How Much Does a Pool Cost?
        </h2>
        <p className="text-slate-400 text-lg">
          Get an instant estimate for your dream pool in under 2 minutes.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {['Size', 'Type', 'Features', 'Estimate', 'Quote'].map((label, idx) => (
            <div key={label} className={`flex items-center ${idx < 4 ? 'flex-1' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step > idx + 1 ? 'bg-cyan-500 text-slate-900' :
                step === idx + 1 ? 'bg-cyan-500/20 border-2 border-cyan-500 text-cyan-400' :
                'bg-slate-700 text-slate-400'
              }`}>
                {step > idx + 1 ? '✓' : idx + 1}
              </div>
              {idx < 4 && (
                <div className={`flex-1 h-1 mx-2 rounded ${step > idx + 1 ? 'bg-cyan-500' : 'bg-slate-700'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Pool Size */}
      {step === 1 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-6">What size pool are you considering?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {POOL_SIZES.map((size) => (
              <button
                key={size.id}
                onClick={() => setPoolSize(size.id)}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  poolSize === size.id
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{size.icon}</span>
                  <div>
                    <div className={`font-semibold ${poolSize === size.id ? 'text-cyan-400' : 'text-white'}`}>
                      {size.label}
                    </div>
                    <div className="text-sm text-slate-400">{size.sqft} sq ft</div>
                  </div>
                </div>
                <div className="text-sm text-slate-400 mt-2">
                  Starting at {formatCurrency(size.basePrice.min)}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!poolSize}
            className="w-full mt-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:from-cyan-400 hover:to-blue-400 transition-all"
          >
            Continue to Pool Type →
          </button>
        </div>
      )}

      {/* Step 2: Pool Type */}
      {step === 2 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-6">What type of pool construction?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {POOL_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => setPoolType(type.id)}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  poolType === type.id
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{type.icon}</span>
                  <div className={`font-semibold ${poolType === type.id ? 'text-cyan-400' : 'text-white'}`}>
                    {type.label}
                  </div>
                </div>
                <div className="text-sm text-slate-400">{type.durability}</div>
              </button>
            ))}
          </div>

          <h4 className="text-lg font-medium text-white mb-4">Interior Finish</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {FINISHES.map((f) => (
              <button
                key={f.id}
                onClick={() => setFinish(f.id)}
                className={`p-4 rounded-xl border transition-all text-center ${
                  finish === f.id
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <span className="text-2xl">{f.icon}</span>
                <div className={`text-sm font-medium mt-1 ${finish === f.id ? 'text-cyan-400' : 'text-white'}`}>
                  {f.label}
                </div>
                <div className="text-xs text-slate-400">
                  {typeof f.price === 'object' ? `+${formatCurrency(f.price.min)}` : 'Included'}
                </div>
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-4 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!poolType}
              className="flex-1 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:from-cyan-400 hover:to-blue-400 transition-all"
            >
              Continue to Features →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Features */}
      {step === 3 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-2">Select additional features</h3>
          <p className="text-slate-400 mb-6">Choose any extras you'd like to include.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            {FEATURES.map((feature) => (
              <button
                key={feature.id}
                onClick={() => toggleFeature(feature.id)}
                className={`p-4 rounded-xl border transition-all text-left ${
                  selectedFeatures.includes(feature.id)
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{feature.icon}</span>
                  <span className={`font-medium text-sm ${
                    selectedFeatures.includes(feature.id) ? 'text-cyan-400' : 'text-white'
                  }`}>
                    {feature.label}
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  +{formatCurrency(feature.price.min)} - {formatCurrency(feature.price.max)}
                </div>
              </button>
            ))}
          </div>

          {selectedFeatures.length > 0 && (
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Selected features:</span>
                <span className="text-cyan-400 font-semibold">{selectedFeatures.length} items</span>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-4 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all"
            >
              ← Back
            </button>
            <button
              onClick={calculateEstimate}
              disabled={isCalculating}
              className="flex-1 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:from-cyan-400 hover:to-blue-400 transition-all"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Calculating...
                </span>
              ) : (
                'Calculate My Estimate →'
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Estimate Results */}
      {step === 4 && estimate && (
        <div className="space-y-6">
          {/* Main Estimate Card */}
          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl p-6 border border-cyan-500/30">
            <div className="text-center mb-6">
              <p className="text-slate-400 mb-2">Your Estimated Pool Investment</p>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {formatCurrency(estimate.totalPrice.min)} - {formatCurrency(estimate.totalPrice.max)}
              </div>
              <div className="text-cyan-400">
                As low as {formatCurrency(estimate.monthlyPayment)}/month with financing
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-slate-900/50 rounded-xl">
                <div className="text-2xl mb-1">📏</div>
                <div className="font-semibold text-white">{POOL_SIZES.find(s => s.id === poolSize)?.sqft} sq ft</div>
                <div className="text-xs text-slate-400">Pool Size</div>
              </div>
              <div className="text-center p-3 bg-slate-900/50 rounded-xl">
                <div className="text-2xl mb-1">{POOL_TYPES.find(t => t.id === poolType)?.icon}</div>
                <div className="font-semibold text-white">{POOL_TYPES.find(t => t.id === poolType)?.label}</div>
                <div className="text-xs text-slate-400">Construction</div>
              </div>
              <div className="text-center p-3 bg-slate-900/50 rounded-xl">
                <div className="text-2xl mb-1">🛠️</div>
                <div className="font-semibold text-white">{selectedFeatures.length}</div>
                <div className="text-xs text-slate-400">Add-ons</div>
              </div>
              <div className="text-center p-3 bg-slate-900/50 rounded-xl">
                <div className="text-2xl mb-1">📅</div>
                <div className="font-semibold text-white">{estimate.timeline}</div>
                <div className="text-xs text-slate-400">Timeline</div>
              </div>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Cost Breakdown</h4>
            <div className="space-y-3">
              {estimate.breakdown.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-700 last:border-0">
                  <div>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      item.category === 'Base' ? 'bg-cyan-500/20 text-cyan-400' :
                      item.category === 'Finish' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-white ml-2">{item.item}</span>
                  </div>
                  <span className="text-slate-300">
                    {formatCurrency(item.price.min)} - {formatCurrency(item.price.max)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          {!submitted ? (
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30">
              <h4 className="text-xl font-semibold text-white mb-2">
                🎯 Get Exact Pricing from Local Pool Builders
              </h4>
              <p className="text-slate-400 mb-6">
                Receive 2-3 free quotes from vetted pool contractors in your area.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Property Address"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm text-slate-400 mb-2">When are you looking to start?</label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
                >
                  <option value="">Select timeline</option>
                  <option value="asap">As soon as possible</option>
                  <option value="1-3months">Within 1-3 months</option>
                  <option value="3-6months">Within 3-6 months</option>
                  <option value="6-12months">Within 6-12 months</option>
                  <option value="justlooking">Just researching</option>
                </select>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!name || !email || !phone || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Free Quotes →'}
              </button>

              <div className="text-xs text-slate-500 text-center mt-4 space-y-1">
                <p>
                  By submitting, you agree to our{' '}
                  <a href="/terms-of-service" target="_blank" className="text-cyan-500 hover:underline">Terms of Service</a>
                  {' '}and{' '}
                  <a href="/privacy-policy" target="_blank" className="text-cyan-500 hover:underline">Privacy Policy</a>.
                </p>
                <p className="text-slate-600 italic">
                  ⚠️ Estimates are approximate and for informational purposes only. 
                  Actual costs depend on site conditions and contractor pricing.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h4 className="text-2xl font-bold text-white mb-2">Quote Request Sent!</h4>
              <p className="text-slate-300">
                Local pool builders will contact you within 24 hours with personalized quotes.
              </p>
            </div>
          )}

          <button
            onClick={() => { setStep(1); setEstimate(null); setPoolSize(''); setPoolType(''); setSelectedFeatures([]); }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ← Start Over
          </button>
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🏊</div>
          <div className="text-xs text-slate-400">Accurate Pricing</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🔒</div>
          <div className="text-xs text-slate-400">No Obligation</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-xs text-slate-400">Instant Results</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-xs text-slate-400">Vetted Contractors</div>
        </div>
      </div>
    </div>
  );
};

export default PoolCostCalculator;
