import React, { useState } from 'react';
import { Calculator, Home, ArrowRight, ArrowLeft, CheckCircle, DollarSign, Ruler, Paintbrush } from 'lucide-react';

interface FormData {
  projectType: string;
  squareFootage: string;
  finishLevel: string;
  features: string[];
  timeline: string;
  name: string;
  email: string;
  phone: string;
  zipCode: string;
}

interface EstimateResult {
  lowEstimate: number;
  highEstimate: number;
  breakdown: { item: string; cost: number }[];
  timeline: string;
}

interface ConstructionEstimatorProps {
  onComplete?: (data: FormData & { estimate: EstimateResult }) => void;
}

const PROJECT_TYPES = [
  { id: 'kitchen', label: 'Kitchen Remodel', icon: '🍳', basePrice: 150 },
  { id: 'bathroom', label: 'Bathroom Renovation', icon: '🚿', basePrice: 200 },
  { id: 'addition', label: 'Home Addition', icon: '🏠', basePrice: 250 },
  { id: 'basement', label: 'Basement Finishing', icon: '🏗️', basePrice: 80 },
  { id: 'whole-house', label: 'Whole House Remodel', icon: '🔨', basePrice: 175 },
  { id: 'structural', label: 'Structural Repairs', icon: '🧱', basePrice: 120 },
];

const FINISH_LEVELS = [
  { id: 'budget', label: 'Budget-Friendly', multiplier: 0.7, description: 'Basic finishes, standard materials' },
  { id: 'mid-range', label: 'Mid-Range', multiplier: 1.0, description: 'Quality materials, popular upgrades' },
  { id: 'upscale', label: 'Upscale', multiplier: 1.5, description: 'Premium materials, custom features' },
  { id: 'luxury', label: 'Luxury', multiplier: 2.2, description: 'Top-tier finishes, designer selections' },
];

const FEATURES = [
  { id: 'permits', label: 'Permit Assistance', cost: 1500 },
  { id: 'design', label: 'Professional Design', cost: 3500 },
  { id: 'electrical', label: 'Electrical Upgrades', cost: 4000 },
  { id: 'plumbing', label: 'Plumbing Updates', cost: 3500 },
  { id: 'hvac', label: 'HVAC Modifications', cost: 5000 },
  { id: 'flooring', label: 'New Flooring', cost: 8 }, // per sq ft
  { id: 'windows', label: 'Window Replacement', cost: 800 }, // per window avg
  { id: 'insulation', label: 'Insulation Upgrade', cost: 2500 },
];

const TIMELINES = [
  { id: 'asap', label: 'ASAP (Rush)', premium: 1.15 },
  { id: '1-3months', label: '1-3 Months', premium: 1.0 },
  { id: '3-6months', label: '3-6 Months', premium: 0.95 },
  { id: '6plus', label: '6+ Months', premium: 0.9 },
];

export const ConstructionEstimator: React.FC<ConstructionEstimatorProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    projectType: '',
    squareFootage: '',
    finishLevel: '',
    features: [],
    timeline: '',
    name: '',
    email: '',
    phone: '',
    zipCode: '',
  });
  const [estimate, setEstimate] = useState<EstimateResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateEstimate = (): EstimateResult => {
    const projectType = PROJECT_TYPES.find(p => p.id === formData.projectType);
    const finishLevel = FINISH_LEVELS.find(f => f.id === formData.finishLevel);
    const timeline = TIMELINES.find(t => t.id === formData.timeline);
    const sqft = parseInt(formData.squareFootage) || 0;

    const basePrice = (projectType?.basePrice || 150) * sqft;
    const adjustedPrice = basePrice * (finishLevel?.multiplier || 1) * (timeline?.premium || 1);

    const breakdown: { item: string; cost: number }[] = [
      { item: `${projectType?.label || 'Project'} Base Cost`, cost: Math.round(basePrice) },
    ];

    if (finishLevel && finishLevel.multiplier !== 1) {
      breakdown.push({
        item: `${finishLevel.label} Finish Adjustment`,
        cost: Math.round(basePrice * (finishLevel.multiplier - 1)),
      });
    }

    let featuresCost = 0;
    formData.features.forEach(featureId => {
      const feature = FEATURES.find(f => f.id === featureId);
      if (feature) {
        let cost = feature.cost;
        if (featureId === 'flooring') {
          cost = feature.cost * sqft;
        } else if (featureId === 'windows') {
          cost = feature.cost * Math.ceil(sqft / 150); // Estimate 1 window per 150 sqft
        }
        featuresCost += cost;
        breakdown.push({ item: feature.label, cost: Math.round(cost) });
      }
    });

    if (timeline && timeline.premium !== 1) {
      const timelineAdjust = (adjustedPrice + featuresCost) * (timeline.premium - 1);
      breakdown.push({
        item: `${timeline.label} Timeline Adjustment`,
        cost: Math.round(timelineAdjust),
      });
    }

    const total = breakdown.reduce((sum, item) => sum + item.cost, 0);
    const lowEstimate = Math.round(total * 0.85);
    const highEstimate = Math.round(total * 1.15);

    const timelineMap: Record<string, string> = {
      'kitchen': '4-8 weeks',
      'bathroom': '2-4 weeks',
      'addition': '8-16 weeks',
      'basement': '6-10 weeks',
      'whole-house': '12-24 weeks',
      'structural': '2-6 weeks',
    };

    return {
      lowEstimate,
      highEstimate,
      breakdown,
      timeline: timelineMap[formData.projectType] || '4-12 weeks',
    };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const result = calculateEstimate();
    setEstimate(result);
    
    if (onComplete) {
      onComplete({ ...formData, estimate: result });
    }
    
    setIsSubmitting(false);
    setStep(6);
  };

  const toggleFeature = (featureId: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId],
    }));
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.projectType !== '';
      case 2: return formData.squareFootage !== '' && parseInt(formData.squareFootage) > 0;
      case 3: return formData.finishLevel !== '';
      case 4: return formData.timeline !== '';
      case 5: return formData.name && formData.email && formData.phone && formData.zipCode;
      default: return true;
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
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Calculator className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Construction Cost Estimator</h2>
          </div>
          <p className="text-orange-100">Get an instant estimate for your project</p>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Step {step} of 6</span>
              <span>{Math.round((step / 6) * 100)}%</span>
            </div>
            <div className="h-2 bg-orange-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${(step / 6) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Project Type */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                What type of project are you planning?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {PROJECT_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setFormData({ ...formData, projectType: type.id })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.projectType === type.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{type.icon}</span>
                    <span className="font-medium text-gray-800">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Square Footage */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <Ruler className="inline w-5 h-5 mr-2 text-orange-600" />
                What's the approximate size of your project?
              </h3>
              <div className="relative">
                <input
                  type="number"
                  value={formData.squareFootage}
                  onChange={(e) => setFormData({ ...formData, squareFootage: e.target.value })}
                  placeholder="Enter square footage"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none text-lg"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">sq ft</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {[100, 200, 500, 1000, 2000].map(size => (
                  <button
                    key={size}
                    onClick={() => setFormData({ ...formData, squareFootage: size.toString() })}
                    className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-orange-100 transition-colors text-sm"
                  >
                    {size} sq ft
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Finish Level */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <Paintbrush className="inline w-5 h-5 mr-2 text-orange-600" />
                What finish level are you looking for?
              </h3>
              <div className="space-y-3">
                {FINISH_LEVELS.map(level => (
                  <button
                    key={level.id}
                    onClick={() => setFormData({ ...formData, finishLevel: level.id })}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      formData.finishLevel === level.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="font-medium text-gray-800">{level.label}</div>
                    <div className="text-sm text-gray-600">{level.description}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Features & Timeline */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Select additional features (optional)
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {FEATURES.map(feature => (
                    <button
                      key={feature.id}
                      onClick={() => toggleFeature(feature.id)}
                      className={`p-3 rounded-lg border-2 text-left text-sm transition-all ${
                        formData.features.includes(feature.id)
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <CheckCircle className={`w-4 h-4 inline mr-2 ${
                        formData.features.includes(feature.id) ? 'text-orange-600' : 'text-gray-300'
                      }`} />
                      {feature.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  When do you want to start?
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {TIMELINES.map(timeline => (
                    <button
                      key={timeline.id}
                      onClick={() => setFormData({ ...formData, timeline: timeline.id })}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        formData.timeline === timeline.id
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      {timeline.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Contact Info */}
          {step === 5 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Where should we send your estimate?
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="ZIP Code"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
              />
              <p className="text-xs text-gray-500">
                By submitting, you agree to receive your free estimate and connect with qualified contractors. 
                Your information is secure and never shared without permission.
              </p>
            </div>
          )}

          {/* Step 6: Results */}
          {step === 6 && estimate && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Estimate is Ready!</h3>
                <p className="text-gray-600">Based on your project details</p>
              </div>

              <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-6 text-white text-center">
                <div className="text-sm opacity-90 mb-1">Estimated Project Cost</div>
                <div className="text-3xl font-bold">
                  {formatCurrency(estimate.lowEstimate)} - {formatCurrency(estimate.highEstimate)}
                </div>
                <div className="text-sm opacity-90 mt-2">
                  Timeline: {estimate.timeline}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-orange-600" />
                  Cost Breakdown
                </h4>
                <div className="space-y-2">
                  {estimate.breakdown.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.item}</span>
                      <span className="font-medium text-gray-800">{formatCurrency(item.cost)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2">What's Next?</h4>
                <p className="text-sm text-orange-700">
                  A qualified contractor in your area will contact you within 24 hours to discuss your project 
                  and provide a detailed, personalized quote.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          {step < 6 && (
            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}
              
              {step < 5 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    canProceed()
                      ? 'bg-orange-600 text-white hover:bg-orange-700'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed() || isSubmitting}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    canProceed() && !isSubmitting
                      ? 'bg-orange-600 text-white hover:bg-orange-700'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Calculating...' : 'Get My Estimate'}
                  <Calculator className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConstructionEstimator;
