import React, { useState } from 'react';
import { Trees, DollarSign, ArrowRight, ArrowLeft, CheckCircle, Home, Ruler } from 'lucide-react';

interface FormData {
  projectType: string;
  projectSize: string;
  features: string[];
  timeline: string;
  propertyType: string;
  name: string;
  email: string;
  phone: string;
  zipCode: string;
}

interface EstimateResult {
  lowEstimate: number;
  highEstimate: number;
  projectName: string;
  timeline: string;
  monthlyPayment: number;
  valueIncrease: number;
}

interface LandscapingEstimatorProps {
  onComplete?: (data: FormData & { result: EstimateResult }) => void;
}

const PROJECT_TYPES = [
  { id: 'landscape_design', label: 'Full Landscape Design', icon: '🌳', baseMin: 8000, baseMax: 25000 },
  { id: 'patio', label: 'Patio Installation', icon: '🏡', baseMin: 4000, baseMax: 15000 },
  { id: 'driveway', label: 'Driveway Installation', icon: '🚗', baseMin: 5000, baseMax: 18000 },
  { id: 'retaining_wall', label: 'Retaining Wall', icon: '🧱', baseMin: 3000, baseMax: 12000 },
  { id: 'outdoor_kitchen', label: 'Outdoor Kitchen', icon: '🔥', baseMin: 8000, baseMax: 30000 },
  { id: 'irrigation', label: 'Irrigation System', icon: '💧', baseMin: 2500, baseMax: 8000 },
];

const PROJECT_SIZES = [
  { id: 'small', label: 'Small (under 500 sq ft)', multiplier: 0.7 },
  { id: 'medium', label: 'Medium (500-1,000 sq ft)', multiplier: 1.0 },
  { id: 'large', label: 'Large (1,000-2,000 sq ft)', multiplier: 1.5 },
  { id: 'xlarge', label: 'Extra Large (2,000+ sq ft)', multiplier: 2.2 },
];

const FEATURES = [
  { id: 'pavers', label: 'Premium Pavers', cost: 2500 },
  { id: 'lighting', label: 'Outdoor Lighting', cost: 2000 },
  { id: 'fire_pit', label: 'Fire Pit', cost: 3000 },
  { id: 'water_feature', label: 'Water Feature', cost: 4000 },
  { id: 'pergola', label: 'Pergola/Shade Structure', cost: 5000 },
  { id: 'plants', label: 'Premium Plantings', cost: 3000 },
];

const TIMELINES = [
  { id: 'asap', label: 'As soon as possible', urgency: 1.1 },
  { id: '1month', label: 'Within 1 month', urgency: 1.05 },
  { id: '3months', label: 'Within 1-3 months', urgency: 1.0 },
  { id: 'planning', label: 'Just planning ahead', urgency: 0.95 },
];

export const LandscapingEstimator: React.FC<LandscapingEstimatorProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    projectType: '',
    projectSize: '',
    features: [],
    timeline: '',
    propertyType: '',
    name: '',
    email: '',
    phone: '',
    zipCode: '',
  });
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFeature = (featureId: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId]
    }));
  };

  const calculateEstimate = (): EstimateResult => {
    const project = PROJECT_TYPES.find(p => p.id === formData.projectType);
    const size = PROJECT_SIZES.find(s => s.id === formData.projectSize);
    const timeline = TIMELINES.find(t => t.id === formData.timeline);
    
    let lowBase = project?.baseMin || 8000;
    let highBase = project?.baseMax || 20000;
    
    // Apply size multiplier
    const sizeMultiplier = size?.multiplier || 1.0;
    lowBase *= sizeMultiplier;
    highBase *= sizeMultiplier;
    
    // Apply timeline urgency
    const urgencyMultiplier = timeline?.urgency || 1.0;
    lowBase *= urgencyMultiplier;
    highBase *= urgencyMultiplier;
    
    // Add feature costs
    const featureCost = formData.features.reduce((sum, featureId) => {
      const feature = FEATURES.find(f => f.id === featureId);
      return sum + (feature?.cost || 0);
    }, 0);
    
    lowBase += featureCost * 0.8;
    highBase += featureCost * 1.2;
    
    // Calculate monthly payment (60 months, 8.99% APR)
    const avgCost = (lowBase + highBase) / 2;
    const monthlyPayment = Math.round(avgCost / 60 * 1.15);
    
    // Estimate property value increase (landscaping adds 10-15% value)
    const valueIncrease = Math.round(avgCost * 1.5);
    
    // Estimate timeline based on project size
    const timelineWeeks = formData.projectSize === 'xlarge' ? '4-6 weeks' :
                          formData.projectSize === 'large' ? '2-4 weeks' :
                          formData.projectSize === 'medium' ? '1-2 weeks' : '3-5 days';
    
    return {
      lowEstimate: Math.round(lowBase / 100) * 100,
      highEstimate: Math.round(highBase / 100) * 100,
      projectName: project?.label || 'Landscaping Project',
      timeline: timelineWeeks,
      monthlyPayment,
      valueIncrease,
    };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const estimateResult = calculateEstimate();
    setResult(estimateResult);
    
    if (onComplete) {
      onComplete({ ...formData, result: estimateResult });
    }
    
    setIsSubmitting(false);
    setStep(5);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.projectType !== '';
      case 2: return formData.projectSize !== '';
      case 3: return formData.timeline !== '';
      case 4: return formData.name && formData.email && formData.phone && formData.zipCode;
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
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Trees className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Landscaping Cost Estimator</h2>
          </div>
          <p className="text-emerald-100">Get an instant estimate for your outdoor project</p>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Step {step} of 5</span>
              <span>{Math.round((step / 5) * 100)}%</span>
            </div>
            <div className="h-2 bg-emerald-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Project Type */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                What type of project are you planning?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {PROJECT_TYPES.map(project => (
                  <button
                    key={project.id}
                    onClick={() => setFormData({ ...formData, projectType: project.id })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.projectType === project.id
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{project.icon}</span>
                    <span className="font-medium text-white text-sm">{project.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Project Size & Features */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  <Ruler className="inline w-5 h-5 mr-2 text-emerald-500" />
                  What's your project size?
                </h3>
                <div className="space-y-2">
                  {PROJECT_SIZES.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setFormData({ ...formData, projectSize: size.id })}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.projectSize === size.id
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="font-medium text-white">{size.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  Any special features? (Optional)
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {FEATURES.map(feature => (
                    <button
                      key={feature.id}
                      onClick={() => toggleFeature(feature.id)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        formData.features.includes(feature.id)
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="font-medium text-white text-sm">{feature.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Timeline & Property */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  When do you want to start?
                </h3>
                <div className="space-y-2">
                  {TIMELINES.map(option => (
                    <button
                      key={option.id}
                      onClick={() => setFormData({ ...formData, timeline: option.id })}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.timeline === option.id
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="font-medium text-white">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  <Home className="inline w-5 h-5 mr-2 text-emerald-500" />
                  Property type
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'single_family', label: 'Single Family Home', icon: '🏠' },
                    { id: 'townhouse', label: 'Townhouse', icon: '🏘️' },
                    { id: 'commercial', label: 'Commercial', icon: '🏢' },
                    { id: 'new_construction', label: 'New Construction', icon: '🏗️' },
                  ].map(type => (
                    <button
                      key={type.id}
                      onClick={() => setFormData({ ...formData, propertyType: type.id })}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.propertyType === type.id
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{type.icon}</span>
                      <span className="font-medium text-white text-sm">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Where should we send your estimate?
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
              />
              <input
                type="text"
                placeholder="ZIP Code"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
              />
              <p className="text-xs text-slate-500">
                By submitting, you agree to receive your estimate and connect with local landscaping contractors.
              </p>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && result && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Your Project Estimate</h3>
                <p className="text-slate-400">For {result.projectName}</p>
              </div>

              <div className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl p-6 text-white text-center">
                <div className="text-sm opacity-90 mb-1">Estimated Cost Range</div>
                <div className="text-4xl font-bold">
                  {formatCurrency(result.lowEstimate)} - {formatCurrency(result.highEstimate)}
                </div>
                <div className="text-sm opacity-90 mt-2">
                  Or as low as {formatCurrency(result.monthlyPayment)}/mo with financing
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                  <div className="text-sm text-slate-400">Project Duration</div>
                  <div className="text-xl font-bold text-emerald-400">
                    {result.timeline}
                  </div>
                </div>
                <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                  <div className="text-sm text-slate-400">Value Added</div>
                  <div className="text-xl font-bold text-green-400">
                    +{formatCurrency(result.valueIncrease)}
                  </div>
                </div>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-400 mb-2">What's Next?</h4>
                <p className="text-sm text-slate-300">
                  A licensed landscaping contractor will contact you within 24 hours to discuss 
                  your project and provide a detailed on-site quote.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          {step < 5 && (
            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}
              
              {step < 4 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    canProceed()
                      ? 'bg-emerald-500 text-white hover:bg-emerald-400'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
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
                      ? 'bg-emerald-500 text-white hover:bg-emerald-400'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Calculating...' : 'Get My Estimate'}
                  <Trees className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandscapingEstimator;
