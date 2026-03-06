import React, { useState, useRef, useCallback } from 'react';
import RoofDrawingTool from './RoofDrawingTool';
import AIRoofAnalysis from './AIRoofAnalysis';
import { saveToolLead, RoofEstimatorLead } from '../services/toolLeadService';
import { analyzeRoofWithAI } from '../services/aiRoofService';

interface RoofEstimatorProProps {
  onLeadCapture?: (lead: RoofLead) => void;
}

export interface RoofLead {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  roofSize: number;
  measuredSize?: number;
  roofType: string;
  material: string;
  estimatedCost: { min: number; max: number };
  name: string;
  email: string;
  phone: string;
  aiAnalysis?: string;
  createdAt: Date;
}

// Precios por material (por pie cuadrado) - incluye labor
const MATERIAL_PRICES: Record<string, { 
  min: number; 
  max: number; 
  name: string; 
  durability: string;
  description: string;
  icon: string;
}> = {
  asphalt: { 
    min: 5, max: 8, 
    name: 'Asphalt Shingles', 
    durability: '15-30 years',
    description: 'Most popular, cost-effective option',
    icon: '🏠'
  },
  metal: { 
    min: 10, max: 18, 
    name: 'Metal Roofing', 
    durability: '40-70 years',
    description: 'Durable, energy efficient, modern look',
    icon: '🔩'
  },
  tile: { 
    min: 15, max: 25, 
    name: 'Clay/Concrete Tile', 
    durability: '50-100 years',
    description: 'Classic Mediterranean style, very durable',
    icon: '🧱'
  },
  slate: { 
    min: 20, max: 40, 
    name: 'Slate', 
    durability: '75-200 years',
    description: 'Premium natural stone, lifetime warranty',
    icon: '💎'
  },
  wood: { 
    min: 8, max: 14, 
    name: 'Wood Shakes', 
    durability: '20-40 years',
    description: 'Natural rustic appearance',
    icon: '🌲'
  },
  flat: { 
    min: 6, max: 12, 
    name: 'Flat/TPO/EPDM', 
    durability: '15-25 years',
    description: 'Ideal for low-slope roofs',
    icon: '📦'
  },
};

// Regional price multipliers
const REGIONAL_MULTIPLIERS: Record<string, number> = {
  'CA': 1.35, 'NY': 1.30, 'MA': 1.25, 'CT': 1.20, 'NJ': 1.25,
  'HI': 1.45, 'AK': 1.40, 'WA': 1.15, 'CO': 1.10, 'MD': 1.15,
  'FL': 1.0, 'TX': 0.95, 'AZ': 1.0, 'GA': 0.95, 'NC': 0.95,
  'VA': 1.05, 'IL': 1.05, 'PA': 1.0, 'OH': 0.90, 'MI': 0.95,
  'AL': 0.85, 'MS': 0.80, 'AR': 0.85, 'OK': 0.85, 'KS': 0.85,
};

// Pitch multipliers for actual roof area
const PITCH_MULTIPLIERS: Record<string, { factor: number; label: string; description: string }> = {
  flat: { factor: 1.0, label: 'Flat (0-2/12)', description: 'Near flat, minimal slope' },
  low: { factor: 1.05, label: 'Low (3-4/12)', description: 'Slight slope, easy to walk' },
  medium: { factor: 1.12, label: 'Medium (5-7/12)', description: 'Standard residential pitch' },
  steep: { factor: 1.25, label: 'Steep (8-10/12)', description: 'Noticeable slope, walkable with care' },
  verysteep: { factor: 1.4, label: 'Very Steep (11+/12)', description: 'Requires special equipment' },
};

const RoofEstimatorPro: React.FC<RoofEstimatorProProps> = ({ onLeadCapture }) => {
  // Steps: 1=Address, 2=Map+Drawing, 3=Details, 4=Estimate, 5=AI Analysis, 6=Lead Capture
  const [step, setStep] = useState(1);
  
  // Address
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  
  // Measurement mode: 'manual' | 'auto'
  const [measurementMode, setMeasurementMode] = useState<'manual' | 'auto'>('manual');
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [aiRoofData, setAiRoofData] = useState<{
    estimatedSquareFootage: { min: number; max: number };
    roofType: string;
    roofPitch: string;
    material: string;
    materialConfidence: number;
    condition: string;
    conditionScore: number;
    issues: string[];
    recommendations: string[];
    complexity: string;
    stories: number;
    features: string[];
  } | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Roof measurements
  const [estimatedSize, setEstimatedSize] = useState(1800);
  const [measuredSize, setMeasuredSize] = useState<number | null>(null);
  const [measuredPerimeter, setMeasuredPerimeter] = useState<number | null>(null);
  const [isDrawingActive, setIsDrawingActive] = useState(false);
  
  // Roof details
  const [roofPitch, setRoofPitch] = useState('medium');
  const [selectedMaterial, setSelectedMaterial] = useState('asphalt');
  const [roofAge, setRoofAge] = useState<number | null>(null);
  const [roofCondition, setRoofCondition] = useState<string>('unknown');
  const [concerns, setConcerns] = useState<string[]>([]);
  
  // Map
  const [showMap, setShowMap] = useState(false);
  const [mapZoom, setMapZoom] = useState(20);
  
  // Calculations
  const [isCalculating, setIsCalculating] = useState(false);
  const [estimate, setEstimate] = useState<{ min: number; max: number } | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  
  // AI Analysis
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  
  // Lead capture
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Get effective roof size (measured or estimated)
  const getEffectiveRoofSize = useCallback(() => {
    const baseSize = measuredSize || estimatedSize;
    const pitchFactor = PITCH_MULTIPLIERS[roofPitch]?.factor || 1.12;
    return Math.round(baseSize * pitchFactor);
  }, [measuredSize, estimatedSize, roofPitch]);

  // Get regional multiplier
  const getRegionalMultiplier = useCallback(() => {
    return REGIONAL_MULTIPLIERS[state.toUpperCase()] || 1.0;
  }, [state]);

  // Calculate estimate
  const calculateEstimate = useCallback(() => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const actualSize = getEffectiveRoofSize();
      const material = MATERIAL_PRICES[selectedMaterial];
      const regionalMultiplier = getRegionalMultiplier();
      
      // Base cost
      let minCost = actualSize * material.min;
      let maxCost = actualSize * material.max;
      
      // Apply regional adjustment
      minCost *= regionalMultiplier;
      maxCost *= regionalMultiplier;
      
      // Complexity adjustment for steep roofs
      if (roofPitch === 'steep') {
        minCost *= 1.1;
        maxCost *= 1.1;
      } else if (roofPitch === 'verysteep') {
        minCost *= 1.25;
        maxCost *= 1.25;
      }
      
      // Age/condition adjustment
      if (roofAge && roofAge > 20) {
        minCost *= 1.05; // Likely needs more deck repair
        maxCost *= 1.1;
      }
      
      setEstimate({
        min: Math.round(minCost / 100) * 100,
        max: Math.round(maxCost / 100) * 100,
      });
      
      setIsCalculating(false);
      setStep(4);
    }, 1200);
  }, [getEffectiveRoofSize, selectedMaterial, getRegionalMultiplier, roofPitch, roofAge]);

  // Handle measurement from drawing tool
  const handleMeasurementComplete = (area: number, perimeter: number, points: any[]) => {
    setMeasuredSize(Math.round(area));
    setMeasuredPerimeter(Math.round(perimeter));
    setIsDrawingActive(false);
  };

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setAiError(null);
      setAiRoofData(null);
    }
  };

  // AI Auto-Analyze roof
  const handleAIAnalysis = async () => {
    if (!uploadedImage) {
      setAiError('Please upload a satellite image of the roof first');
      return;
    }

    setIsAIAnalyzing(true);
    setAiError(null);
    setAiRoofData(null);

    try {
      const fullAddress = `${address}, ${city}, ${state} ${zipCode}`;
      console.log('🤖 [RoofEstimatorPro] Starting AI analysis for:', fullAddress);

      // Use the AI service with the uploaded image
      const result = await analyzeRoofWithAI(fullAddress, uploadedImage);

      if (!result.success || !result.analysis) {
        throw new Error(result.error || 'AI analysis failed');
      }

      console.log('✅ [RoofEstimatorPro] AI analysis complete:', result.analysis);
      setAiRoofData(result.analysis);

      // Auto-fill values from AI
      const avgSqFt = Math.round((result.analysis.estimatedSquareFootage.min + result.analysis.estimatedSquareFootage.max) / 2);
      setMeasuredSize(avgSqFt);
      setEstimatedSize(avgSqFt);

      // Map AI pitch to our pitch options
      const pitchMap: Record<string, string> = {
        'flat': 'flat',
        'low': 'low',
        'medium': 'medium',
        'steep': 'steep',
        'very_steep': 'verysteep',
      };
      if (result.analysis.roofPitch && pitchMap[result.analysis.roofPitch]) {
        setRoofPitch(pitchMap[result.analysis.roofPitch]);
      }

      // Map AI material to our material options
      const materialMap: Record<string, string> = {
        'asphalt_shingles': 'asphalt',
        'metal': 'metal',
        'tile': 'tile',
        'slate': 'slate',
        'wood_shake': 'wood',
        'flat_membrane': 'flat',
      };
      if (result.analysis.material && materialMap[result.analysis.material]) {
        setSelectedMaterial(materialMap[result.analysis.material]);
      }

      // Set condition
      setRoofCondition(result.analysis.condition);

    } catch (err: any) {
      console.error('❌ [RoofEstimatorPro] AI analysis error:', err);
      setAiError(err.message || 'Failed to analyze. Try manual measurement.');
    } finally {
      setIsAIAnalyzing(false);
    }
  };

  // Get Google Maps embed URL for manual mode
  const getGoogleMapsEmbedUrl = () => {
    const fullAddress = `${address}, ${city}, ${state} ${zipCode}`;
    const encoded = encodeURIComponent(fullAddress);
    return `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encoded}&maptype=satellite&zoom=${mapZoom}`;
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Handle address search
  const handleAddressSearch = () => {
    if (address && city && state) {
      setShowMap(true);
      setStep(2);
    }
  };

  // Handle lead submission - saves to CRM and triggers email sequence
  const handleSubmitLead = async () => {
    if (!name || !email || !phone) return;
    
    setIsSubmitting(true);
    
    const lead: RoofLead = {
      address,
      city,
      state,
      zipCode,
      roofSize: getEffectiveRoofSize(),
      measuredSize: measuredSize || undefined,
      roofType: roofPitch,
      material: selectedMaterial,
      estimatedCost: estimate!,
      name,
      email,
      phone,
      aiAnalysis: aiAnalysis || undefined,
      createdAt: new Date(),
    };
    
    try {
      // Save to CRM (Firebase) and trigger email sequence
      const toolLead: RoofEstimatorLead = {
        name,
        email,
        phone,
        address,
        city,
        state,
        zipCode,
        toolType: 'roof_estimator',
        toolName: 'Roof Estimator Pro',
        roofSize: getEffectiveRoofSize(),
        measuredSize: measuredSize || undefined,
        roofPitch,
        material: MATERIAL_PRICES[selectedMaterial].name,
        estimatedCost: estimate!,
        roofAge: roofAge || undefined,
        concerns: concerns.length > 0 ? concerns : undefined,
        aiAnalysis: aiAnalysis || undefined,
      };
      
      const result = await saveToolLead(toolLead);
      console.log('Lead saved to CRM:', result.trackingId);
      
      if (onLeadCapture) {
        onLeadCapture(lead);
      }
      setSubmitted(true);
    } catch (error) {
      console.error('Error saving lead:', error);
      // Still show success to user - lead might have saved
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Common concern options
  const concernOptions = [
    'Leaking', 'Missing shingles', 'Storm damage', 'Age/wear', 
    'Energy efficiency', 'Appearance', 'Insurance claim', 'Selling home'
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[
            { num: 1, label: 'Address' },
            { num: 2, label: 'Measure' },
            { num: 3, label: 'Details' },
            { num: 4, label: 'Estimate' },
            { num: 5, label: 'Analysis' },
            { num: 6, label: 'Quote' },
          ].map((s, idx) => (
            <div key={s.num} className={`flex items-center ${idx < 5 ? 'flex-1' : ''}`}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s.num
                    ? 'bg-amber-500 text-slate-900'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {step > s.num ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  s.num
                )}
              </div>
              {idx < 5 && (
                <div className={`flex-1 h-1 mx-2 rounded ${step > s.num ? 'bg-amber-500' : 'bg-slate-700'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-slate-400 px-1">
          <span>Address</span>
          <span>Measure</span>
          <span>Details</span>
          <span>Estimate</span>
          <span>AI Analysis</span>
          <span>Quote</span>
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
            <p className="text-slate-400">We'll use satellite imagery for precise measurements</p>
          </div>

          <div className="space-y-4 max-w-xl mx-auto">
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
            
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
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
                <label className="block text-sm font-medium text-slate-300 mb-2">ZIP</label>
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
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              <span className="flex items-center justify-center gap-2">
                View Satellite Image
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Map & Measurement */}
      {step === 2 && (
        <div className="glass-morphism rounded-3xl p-6 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">Measure Your Roof</h3>
              <p className="text-sm text-slate-400">{address}, {city}, {state}</p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-xs text-slate-400 hover:text-white px-3 py-1 bg-slate-800 rounded-lg border border-slate-700"
            >
              ✏️ Change Address
            </button>
          </div>

          {/* Measurement Mode Toggle */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => setMeasurementMode('manual')}
              className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                measurementMode === 'manual'
                  ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                  : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <span className="font-semibold">Manual</span>
              <span className="text-xs opacity-70">Draw on map</span>
            </button>
            <button
              onClick={() => {
                setMeasurementMode('auto');
                setShowMap(true);
              }}
              className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 relative ${
                measurementMode === 'auto'
                  ? 'border-violet-500 bg-violet-500/10 text-violet-400'
                  : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600'
              }`}
            >
              <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-gradient-to-r from-violet-500 to-purple-500 text-white text-xs font-bold rounded-full">
                AI
              </span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span className="font-semibold">Automatic</span>
              <span className="text-xs opacity-70">GPT-4 Vision</span>
            </button>
          </div>

          {/* AI Analysis Loading/Results */}
          {measurementMode === 'auto' && (
            <div className="mb-4">
              {/* Upload Instructions */}
              {!uploadedImagePreview && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-4">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-violet-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">AI Roof Analysis</h3>
                    <p className="text-slate-400">
                      Upload a satellite or aerial image of your roof for instant AI analysis
                    </p>
                  </div>

                  {/* How to get satellite image */}
                  <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
                    <p className="text-sm text-amber-400 font-semibold mb-2">📍 How to get a satellite image:</p>
                    <ol className="text-sm text-slate-400 space-y-2 list-decimal list-inside">
                      <li>Go to <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline">Google Maps</a></li>
                      <li>Search for: <span className="text-white font-mono bg-slate-800 px-2 py-0.5 rounded">{address}, {city}, {state} {zipCode}</span></li>
                      <li>Click "Satellite" view in bottom-left</li>
                      <li>Zoom in on your roof</li>
                      <li>Take a screenshot (Windows: Win+Shift+S / Mac: Cmd+Shift+4)</li>
                      <li>Upload the screenshot below</li>
                    </ol>
                  </div>
                  
                  {/* Upload Button */}
                  <div className="flex flex-col gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-4 px-6 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-3"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Upload Satellite Image
                    </button>

                    <p className="text-xs text-slate-500 text-center">
                      Supports JPG, PNG, WebP • Max 10MB
                    </p>
                  </div>
                </div>
              )}

              {/* Image Preview */}
              {uploadedImagePreview && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mb-4">
                  <p className="text-xs text-slate-500 mb-2">Captured Image:</p>
                  <div className="relative rounded-lg overflow-hidden border border-slate-600">
                    <img 
                      src={uploadedImagePreview} 
                      alt="Captured roof" 
                      className="w-full h-64 object-cover"
                    />
                    <button
                      onClick={() => {
                        setUploadedImage(null);
                        setUploadedImagePreview(null);
                        setAiRoofData(null);
                      }}
                      className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-500 rounded-full text-white"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Analyze Button */}
                  {!aiRoofData && !isAIAnalyzing && (
                    <button
                      onClick={handleAIAnalysis}
                      className="w-full mt-3 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      🤖 Analyze with GPT-4 Vision
                    </button>
                  )}
                </div>
              )}

              {isAIAnalyzing && (
                <div className="bg-violet-500/10 border border-violet-500/30 rounded-xl p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-violet-500/20 rounded-full mb-3 animate-pulse">
                    <svg className="w-6 h-6 text-violet-400 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </div>
                  <p className="text-violet-300 font-medium">AI is analyzing your roof...</p>
                  <p className="text-sm text-slate-400 mt-1">Detecting size, material, condition & more</p>
                </div>
              )}

              {aiError && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3">
                  <svg className="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-red-400 font-medium">{aiError}</p>
                    <button 
                      onClick={handleAIAnalysis}
                      className="text-sm text-red-300 underline mt-1"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              )}

              {aiRoofData && !isAIAnalyzing && (
                <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-violet-300 font-medium">AI Analysis Complete</span>
                    <button 
                      onClick={handleAIAnalysis}
                      className="ml-auto text-xs text-slate-400 hover:text-violet-300"
                    >
                      Re-analyze
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <span className="text-slate-500 text-xs">Size</span>
                      <div className="text-white font-bold">
                        {Math.round((aiRoofData.estimatedSquareFootage.min + aiRoofData.estimatedSquareFootage.max) / 2).toLocaleString()} sq ft
                      </div>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <span className="text-slate-500 text-xs">Material</span>
                      <div className="text-white font-bold capitalize">
                        {aiRoofData.material.replace('_', ' ')}
                      </div>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <span className="text-slate-500 text-xs">Condition</span>
                      <div className={`font-bold capitalize ${
                        aiRoofData.condition === 'excellent' || aiRoofData.condition === 'good' ? 'text-green-400' :
                        aiRoofData.condition === 'fair' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {aiRoofData.condition}
                      </div>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <span className="text-slate-500 text-xs">Type</span>
                      <div className="text-white font-bold capitalize">
                        {aiRoofData.roofType}
                      </div>
                    </div>
                  </div>
                  {aiRoofData.issues && aiRoofData.issues.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <span className="text-xs text-orange-400 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        Issues detected: {aiRoofData.issues.slice(0, 2).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Map Container with Drawing Tool */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-800 mb-4" style={{ height: '550px' }}>
            {showMap && (
              <>
                <iframe
                  src={getGoogleMapsEmbedUrl()}
                  width="100%"
                  height="120%"
                  style={{ 
                    border: 0,
                    marginTop: '-40px',
                    pointerEvents: isDrawingActive ? 'none' : 'auto'
                  }}
                  allowFullScreen
                  loading="lazy"
                  title="Property satellite view"
                  className="absolute inset-0 z-0"
                />
                {/* Hint overlay when not drawing */}
                {!isDrawingActive && (
                  <div className="absolute bottom-2 left-2 z-5 bg-slate-900/80 backdrop-blur rounded-lg px-3 py-2 text-xs text-slate-300">
                    💡 You can drag & zoom the map. Click "Draw Roof Outline" to start measuring.
                  </div>
                )}
              </>
            )}
            
            {/* Drawing Tool Overlay */}
            <RoofDrawingTool
              onMeasurementComplete={handleMeasurementComplete}
              isActive={isDrawingActive}
              onToggle={() => setIsDrawingActive(!isDrawingActive)}
              mapZoom={mapZoom}
            />
          </div>

          {/* Measurement Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Measured Area</span>
                {measuredSize && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Measured</span>
                )}
              </div>
              <div className="text-2xl font-bold text-amber-400">
                {measuredSize ? `${measuredSize.toLocaleString()} sq ft` : '-- sq ft'}
              </div>
              {measuredPerimeter && (
                <div className="text-sm text-slate-500 mt-1">
                  Perimeter: {measuredPerimeter} ft
                </div>
              )}
            </div>
            
            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-400 mb-2">Or enter estimated size</div>
              <input
                type="range"
                min="500"
                max="6000"
                step="100"
                value={estimatedSize}
                onChange={(e) => setEstimatedSize(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
              <div className="text-center text-lg font-semibold text-white mt-2">
                {estimatedSize.toLocaleString()} sq ft
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm">
                <p className="text-blue-400 font-medium">Pro Tip: Draw for accuracy</p>
                <p className="text-slate-400">Click "Draw Roof Outline" to trace your roof on the satellite image. This gives the most accurate measurement.</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              Continue to Details →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Roof Details */}
      {step === 3 && (
        <div className="glass-morphism rounded-3xl p-8 animate-fadeIn">
          <h3 className="text-2xl font-bold text-center mb-6">Roof Details</h3>
          
          {/* Roof Pitch */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Roof Pitch</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {Object.entries(PITCH_MULTIPLIERS).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setRoofPitch(key)}
                  className={`p-3 rounded-xl border transition-all text-center ${
                    roofPitch === key
                      ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                      : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="font-medium text-sm">{value.label}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              {PITCH_MULTIPLIERS[roofPitch]?.description}
            </p>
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
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{value.icon}</span>
                    <span className={`font-medium ${selectedMaterial === key ? 'text-amber-400' : 'text-white'}`}>
                      {value.name}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    {value.description}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    ${value.min}-${value.max}/sq ft • {value.durability}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Roof Age */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Current Roof Age (optional)</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="40"
                value={roofAge || 0}
                onChange={(e) => setRoofAge(Number(e.target.value) || null)}
                className="flex-1 accent-amber-500"
              />
              <span className="text-lg font-semibold text-white w-24 text-center">
                {roofAge ? `${roofAge} years` : 'Unknown'}
              </span>
            </div>
          </div>

          {/* Concerns */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Any concerns? (optional)</label>
            <div className="flex flex-wrap gap-2">
              {concernOptions.map((concern) => (
                <button
                  key={concern}
                  onClick={() => {
                    setConcerns(prev => 
                      prev.includes(concern) 
                        ? prev.filter(c => c !== concern)
                        : [...prev, concern]
                    );
                  }}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    concerns.includes(concern)
                      ? 'bg-amber-500/20 border border-amber-500 text-amber-400'
                      : 'bg-slate-800/50 border border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {concern}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={calculateEstimate}
              disabled={isCalculating}
              className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-50"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-900"></div>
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

          {/* Main Estimate Card */}
          <div className="bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-2xl p-6 mb-6 border border-amber-500/30">
            <div className="text-center">
              <p className="text-slate-400 mb-2">Estimated Cost Range</p>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {formatCurrency(estimate.min)} - {formatCurrency(estimate.max)}
              </div>
              <div className="flex items-center justify-center gap-4 text-sm">
                <span className="text-amber-400">
                  {getEffectiveRoofSize().toLocaleString()} sq ft
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-amber-400">
                  {MATERIAL_PRICES[selectedMaterial].name}
                </span>
                {measuredSize && (
                  <>
                    <span className="text-slate-500">•</span>
                    <span className="text-green-400 text-xs">📐 Measured</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <div className="text-lg mb-1">📐</div>
              <div className="text-lg font-bold text-white">{getEffectiveRoofSize().toLocaleString()}</div>
              <div className="text-xs text-slate-400">Sq Ft (with pitch)</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <div className="text-lg mb-1">{MATERIAL_PRICES[selectedMaterial].icon}</div>
              <div className="text-lg font-bold text-white">{MATERIAL_PRICES[selectedMaterial].name.split(' ')[0]}</div>
              <div className="text-xs text-slate-400">Material</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <div className="text-lg mb-1">⏱️</div>
              <div className="text-lg font-bold text-white">{MATERIAL_PRICES[selectedMaterial].durability.split('-')[0]}+</div>
              <div className="text-xs text-slate-400">Year Lifespan</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3 text-center">
              <div className="text-lg mb-1">💳</div>
              <div className="text-lg font-bold text-white">
                ${Math.round((estimate.min + estimate.max) / 2 / 60).toLocaleString()}
              </div>
              <div className="text-xs text-slate-400">~Monthly (60mo)</div>
            </div>
          </div>

          {/* Cost Breakdown Toggle */}
          <button
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="w-full flex items-center justify-between p-4 bg-slate-800/50 rounded-xl mb-4 hover:bg-slate-800 transition-colors"
          >
            <span className="font-medium text-white">View Cost Breakdown</span>
            <svg 
              className={`w-5 h-5 text-slate-400 transition-transform ${showBreakdown ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showBreakdown && (
            <div className="bg-slate-800/30 rounded-xl p-4 mb-6 animate-fadeIn">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-slate-700">
                  <tr>
                    <td className="py-2 text-slate-400">Materials</td>
                    <td className="py-2 text-right text-white">{formatCurrency(estimate.min * 0.4)} - {formatCurrency(estimate.max * 0.4)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-slate-400">Labor</td>
                    <td className="py-2 text-right text-white">{formatCurrency(estimate.min * 0.35)} - {formatCurrency(estimate.max * 0.35)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-slate-400">Tear-off & Disposal</td>
                    <td className="py-2 text-right text-white">{formatCurrency(estimate.min * 0.1)} - {formatCurrency(estimate.max * 0.1)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-slate-400">Permits & Inspection</td>
                    <td className="py-2 text-right text-white">{formatCurrency(estimate.min * 0.05)} - {formatCurrency(estimate.max * 0.05)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-slate-400">Underlayment & Accessories</td>
                    <td className="py-2 text-right text-white">{formatCurrency(estimate.min * 0.1)} - {formatCurrency(estimate.max * 0.1)}</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-slate-500 mt-3">
                * Regional pricing adjusted for {state} ({Math.round(getRegionalMultiplier() * 100)}% of national average)
              </p>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={() => setStep(3)}
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(5)}
              className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Get AI Analysis
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Step 5: AI Analysis */}
      {step === 5 && estimate && (
        <div className="animate-fadeIn">
          <AIRoofAnalysis
            roofData={{
              roofSize: getEffectiveRoofSize(),
              roofPitch,
              material: MATERIAL_PRICES[selectedMaterial].name,
              address,
              city,
              state,
              estimatedCost: estimate,
              roofAge: roofAge || undefined,
              currentCondition: roofCondition !== 'unknown' ? roofCondition : undefined,
              concerns: concerns.length > 0 ? concerns : undefined,
            }}
            onAnalysisComplete={setAiAnalysis}
          />
          
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => setStep(4)}
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(6)}
              className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              Get Free Quotes from Local Pros →
            </button>
          </div>
        </div>
      )}

      {/* Step 6: Lead Capture */}
      {step === 6 && !submitted && (
        <div className="glass-morphism rounded-3xl p-8 animate-fadeIn">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Get Your Free Detailed Report</h3>
            <p className="text-slate-400">Connect with top-rated local roofers and receive your full analysis</p>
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
                <p className="text-sm text-slate-400">{getEffectiveRoofSize().toLocaleString()} sq ft</p>
                <p className="text-sm text-slate-400">{MATERIAL_PRICES[selectedMaterial].name}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 max-w-md mx-auto">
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
                onClick={() => setStep(5)}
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

            <div className="text-xs text-slate-500 text-center mt-4 space-y-2">
              <p>
                By submitting, you agree to our{' '}
                <a href="/terms-of-service" target="_blank" className="text-amber-500 hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="/privacy-policy" target="_blank" className="text-amber-500 hover:underline">Privacy Policy</a>.
              </p>
              <p className="text-slate-600 italic">
                ⚠️ All estimates are approximate and for informational purposes only. 
                We provide access to opportunities, not guaranteed outcomes. 
                Actual costs may vary based on inspection and market conditions.
              </p>
            </div>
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
          <div className="bg-slate-800/50 rounded-xl p-4 mb-6 max-w-md mx-auto">
            <p className="text-sm text-slate-400 mb-1">Your Estimate Reference</p>
            <p className="text-xl font-mono text-amber-400">
              RF-{Date.now().toString(36).toUpperCase()}
            </p>
          </div>
          <div className="text-sm text-slate-400 space-y-2">
            <p>📧 Check your email for your detailed roof report</p>
            <p>📞 Expect calls from 2-3 qualified roofers</p>
            {aiAnalysis && <p>📊 Your AI analysis has been saved</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoofEstimatorPro;
