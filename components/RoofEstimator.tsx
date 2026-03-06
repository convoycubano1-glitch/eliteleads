import React, { useState, useRef, useEffect } from 'react';

interface RoofEstimatorProps {
  onLeadCapture?: (lead: RoofLead) => void;
}

export interface RoofLead {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  roofSize: number;
  roofType: string;
  material: string;
  estimatedCost: { min: number; max: number };
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}

// Precios por material (por pie cuadrado)
const MATERIAL_PRICES: Record<string, { min: number; max: number; name: string; durability: string }> = {
  asphalt: { min: 3.5, max: 5.5, name: 'Asphalt Shingles', durability: '15-30 years' },
  metal: { min: 7, max: 14, name: 'Metal Roofing', durability: '40-70 years' },
  tile: { min: 10, max: 18, name: 'Clay/Concrete Tile', durability: '50-100 years' },
  slate: { min: 15, max: 30, name: 'Slate', durability: '75-200 years' },
  wood: { min: 6, max: 9, name: 'Wood Shakes', durability: '20-40 years' },
  flat: { min: 4, max: 8, name: 'Flat/TPO/EPDM', durability: '15-25 years' },
};

// Tamaños típicos de techo por tipo de casa
const ROOF_SIZE_PRESETS: Record<string, { size: number; label: string }> = {
  small: { size: 1000, label: 'Small Home (1,000 sq ft)' },
  medium: { size: 1800, label: 'Medium Home (1,800 sq ft)' },
  large: { size: 2500, label: 'Large Home (2,500 sq ft)' },
  xlarge: { size: 3500, label: 'XL Home (3,500 sq ft)' },
  custom: { size: 0, label: 'Custom Size' },
};

const RoofEstimator: React.FC<RoofEstimatorProps> = ({ onLeadCapture }) => {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [roofSizePreset, setRoofSizePreset] = useState('medium');
  const [customRoofSize, setCustomRoofSize] = useState(1800);
  const [selectedMaterial, setSelectedMaterial] = useState('asphalt');
  const [roofPitch, setRoofPitch] = useState('medium'); // low, medium, steep
  const [showMap, setShowMap] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [estimate, setEstimate] = useState<{ min: number; max: number } | null>(null);
  
  // Lead capture
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mapRef = useRef<HTMLDivElement>(null);

  // Calcular tamaño real del techo (con pitch factor)
  const getPitchMultiplier = () => {
    switch (roofPitch) {
      case 'low': return 1.0;
      case 'medium': return 1.12;
      case 'steep': return 1.3;
      default: return 1.12;
    }
  };

  const getActualRoofSize = () => {
    const baseSize = roofSizePreset === 'custom' 
      ? customRoofSize 
      : ROOF_SIZE_PRESETS[roofSizePreset].size;
    return Math.round(baseSize * getPitchMultiplier());
  };

  const calculateEstimate = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const actualSize = getActualRoofSize();
      const material = MATERIAL_PRICES[selectedMaterial];
      
      // Precio base del material
      let minCost = actualSize * material.min;
      let maxCost = actualSize * material.max;
      
      // Añadir costos adicionales (labor, waste, etc.)
      const laborMultiplier = 1.5; // Labor típicamente es 50% adicional
      minCost *= laborMultiplier;
      maxCost *= laborMultiplier;
      
      // Añadir margen por complejidad
      if (roofPitch === 'steep') {
        minCost *= 1.15;
        maxCost *= 1.15;
      }
      
      setEstimate({
        min: Math.round(minCost / 100) * 100,
        max: Math.round(maxCost / 100) * 100,
      });
      
      setIsCalculating(false);
      setStep(3);
    }, 1500);
  };

  const handleAddressSearch = () => {
    if (address && city && state) {
      setShowMap(true);
      setStep(2);
    }
  };

  const handleSubmitLead = async () => {
    if (!name || !email || !phone) return;
    
    setIsSubmitting(true);
    
    const lead: RoofLead = {
      address,
      city,
      state,
      zipCode,
      roofSize: getActualRoofSize(),
      roofType: roofPitch,
      material: selectedMaterial,
      estimatedCost: estimate!,
      name,
      email,
      phone,
      createdAt: new Date(),
    };
    
    try {
      // Llamar al callback si existe
      if (onLeadCapture) {
        onLeadCapture(lead);
      }
      
      setSubmitted(true);
    } catch (error) {
      console.error('Error saving lead:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getGoogleMapsEmbedUrl = () => {
    const fullAddress = `${address}, ${city}, ${state} ${zipCode}`;
    const encoded = encodeURIComponent(fullAddress);
    return `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encoded}&maptype=satellite&zoom=20`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`flex items-center ${s < 4 ? 'flex-1' : ''}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s
                    ? 'bg-amber-500 text-slate-900'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {step > s ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  s
                )}
              </div>
              {s < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded ${
                    step > s ? 'bg-amber-500' : 'bg-slate-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-slate-400">
          <span>Address</span>
          <span>Roof Details</span>
          <span>Estimate</span>
          <span>Get Quote</span>
        </div>
      </div>

      {/* Step 1: Address */}
      {step === 1 && (
        <div className="glass-morphism rounded-3xl p-8 animate-fadeIn">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Enter Your Property Address</h3>
            <p className="text-slate-400">We'll use satellite imagery to view your roof</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123 Main Street"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-2">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Miami"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">State</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value.toUpperCase())}
                  placeholder="FL"
                  maxLength={2}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">ZIP Code</label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="33101"
                  maxLength={5}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
                />
              </div>
            </div>

            <button
              onClick={handleAddressSearch}
              disabled={!address || !city || !state}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              <span className="flex items-center justify-center gap-2">
                View My Roof
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Roof Details */}
      {step === 2 && (
        <div className="glass-morphism rounded-3xl p-8 animate-fadeIn">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Your Property</h3>
            <p className="text-slate-400">{address}, {city}, {state} {zipCode}</p>
          </div>

          {/* Map View */}
          <div className="relative rounded-2xl overflow-hidden mb-6 bg-slate-800">
            <div className="aspect-video">
              {showMap ? (
                <iframe
                  src={getGoogleMapsEmbedUrl()}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Property satellite view"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
                </div>
              )}
            </div>
            <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs text-slate-300">
              🛰️ Satellite View
            </div>
          </div>

          {/* Roof Size Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Approximate Roof Size</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {Object.entries(ROOF_SIZE_PRESETS).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setRoofSizePreset(key)}
                  className={`p-3 rounded-xl border transition-all text-sm ${
                    roofSizePreset === key
                      ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                      : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {value.label}
                </button>
              ))}
            </div>
            
            {roofSizePreset === 'custom' && (
              <div className="mt-4">
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={customRoofSize}
                  onChange={(e) => setCustomRoofSize(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
                <div className="text-center text-amber-400 font-bold mt-2">
                  {customRoofSize.toLocaleString()} sq ft
                </div>
              </div>
            )}
          </div>

          {/* Roof Pitch */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Roof Pitch (Steepness)</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { key: 'low', label: 'Low/Flat', icon: '▁' },
                { key: 'medium', label: 'Medium', icon: '△' },
                { key: 'steep', label: 'Steep', icon: '▲' },
              ].map((pitch) => (
                <button
                  key={pitch.key}
                  onClick={() => setRoofPitch(pitch.key)}
                  className={`p-4 rounded-xl border transition-all ${
                    roofPitch === pitch.key
                      ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                      : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{pitch.icon}</div>
                  <div className="text-sm">{pitch.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Material Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Roofing Material</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(MATERIAL_PRICES).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setSelectedMaterial(key)}
                  className={`p-4 rounded-xl border transition-all text-left ${
                    selectedMaterial === key
                      ? 'bg-amber-500/20 border-amber-500'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className={`font-medium ${selectedMaterial === key ? 'text-amber-400' : 'text-white'}`}>
                    {value.name}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    ${value.min}-${value.max}/sq ft • {value.durability}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Calculate Button */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-4 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={calculateEstimate}
              disabled={isCalculating}
              className="flex-1 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-50"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-900"></div>
                  Calculating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Calculate My Estimate
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Estimate Results */}
      {step === 3 && estimate && (
        <div className="glass-morphism rounded-3xl p-8 animate-fadeIn">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Your Roof Estimate</h3>
            <p className="text-slate-400">{address}, {city}, {state}</p>
          </div>

          {/* Estimate Card */}
          <div className="bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-2xl p-6 mb-6 border border-amber-500/30">
            <div className="text-center">
              <p className="text-slate-400 mb-2">Estimated Cost Range</p>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {formatCurrency(estimate.min)} - {formatCurrency(estimate.max)}
              </div>
              <p className="text-amber-400 text-sm">
                Based on {getActualRoofSize().toLocaleString()} sq ft with {MATERIAL_PRICES[selectedMaterial].name}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-800/50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">📐</div>
              <div className="text-xl font-bold text-white">{getActualRoofSize().toLocaleString()}</div>
              <div className="text-xs text-slate-400">Square Feet</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">🏠</div>
              <div className="text-xl font-bold text-white capitalize">{roofPitch}</div>
              <div className="text-xs text-slate-400">Roof Pitch</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">🔨</div>
              <div className="text-lg font-bold text-white">{MATERIAL_PRICES[selectedMaterial].name.split(' ')[0]}</div>
              <div className="text-xs text-slate-400">Material</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">⏱️</div>
              <div className="text-xl font-bold text-white">{MATERIAL_PRICES[selectedMaterial].durability.split('-')[0]}+</div>
              <div className="text-xs text-slate-400">Year Lifespan</div>
            </div>
          </div>

          {/* What's Included */}
          <div className="bg-slate-800/30 rounded-xl p-4 mb-6">
            <h4 className="font-medium text-white mb-3">Estimate Includes:</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-slate-300">
              {[
                'Material costs',
                'Professional labor',
                'Tear-off & disposal',
                'Permits & inspection',
                'Underlayment',
                'Flashing & vents',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-4 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="flex-1 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Get Free Quotes from Local Roofers
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Lead Capture */}
      {step === 4 && !submitted && (
        <div className="glass-morphism rounded-3xl p-8 animate-fadeIn">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Get Your Free Detailed Report</h3>
            <p className="text-slate-400">Connect with top-rated local roofers and receive exact quotes</p>
          </div>

          {/* Summary */}
          <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Your Estimate</p>
                <p className="text-xl font-bold text-amber-400">
                  {formatCurrency(estimate!.min)} - {formatCurrency(estimate!.max)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">{getActualRoofSize().toLocaleString()} sq ft</p>
                <p className="text-sm text-slate-400">{MATERIAL_PRICES[selectedMaterial].name}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Smith"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@email.com"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 123-4567"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-slate-500"
              />
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-4 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleSubmitLead}
                disabled={!name || !email || !phone || isSubmitting}
                className="flex-1 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-900"></div>
                    Submitting...
                  </span>
                ) : (
                  'Get My Free Quotes →'
                )}
              </button>
            </div>

            <p className="text-xs text-slate-500 text-center mt-4">
              By submitting, you agree to receive quotes from licensed roofing contractors.
              We respect your privacy and never sell your information.
            </p>
          </div>
        </div>
      )}

      {/* Success */}
      {submitted && (
        <div className="glass-morphism rounded-3xl p-8 text-center animate-fadeIn">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2">Request Submitted!</h3>
          <p className="text-slate-400 mb-6">
            We've received your estimate request. Local roofing professionals will contact you within 24 hours with detailed quotes.
          </p>
          <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
            <p className="text-sm text-slate-400 mb-1">Your Estimate Reference</p>
            <p className="text-xl font-mono text-amber-400">
              RF-{Date.now().toString(36).toUpperCase()}
            </p>
          </div>
          <div className="text-sm text-slate-400">
            <p>📧 Check your email for your detailed roof report</p>
            <p className="mt-2">📞 Expect calls from 2-3 qualified roofers</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoofEstimator;
