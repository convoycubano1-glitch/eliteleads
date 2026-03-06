import React, { useState } from 'react';
import { Thermometer, DollarSign, ArrowRight, ArrowLeft, CheckCircle, Home, Snowflake } from 'lucide-react';

interface FormData {
  serviceType: string;
  homeSize: string;
  systemAge: string;
  currentIssues: string[];
  urgency: string;
  name: string;
  email: string;
  phone: string;
  zipCode: string;
}

interface EstimateResult {
  lowEstimate: number;
  highEstimate: number;
  systemType: string;
  efficiency: string;
  monthlyPayment: number;
  annualSavings: number;
  warranty: string;
}

interface HVACCostCalculatorProps {
  onComplete?: (data: FormData & { result: EstimateResult }) => void;
}

const SERVICE_TYPES = [
  { id: 'ac_install', label: 'New AC Installation', icon: '❄️', baseMin: 3500, baseMax: 7500 },
  { id: 'heating_install', label: 'New Heating System', icon: '🔥', baseMin: 3000, baseMax: 6500 },
  { id: 'full_system', label: 'Full HVAC Replacement', icon: '🔄', baseMin: 6000, baseMax: 12000 },
  { id: 'heat_pump', label: 'Heat Pump Installation', icon: '♻️', baseMin: 4500, baseMax: 9000 },
  { id: 'mini_split', label: 'Mini-Split System', icon: '🌡️', baseMin: 2000, baseMax: 5000 },
  { id: 'repair', label: 'Major Repair', icon: '🔧', baseMin: 500, baseMax: 2500 },
];

const HOME_SIZES = [
  { id: 'small', label: 'Under 1,500 sq ft', multiplier: 0.85 },
  { id: 'medium', label: '1,500 - 2,500 sq ft', multiplier: 1.0 },
  { id: 'large', label: '2,500 - 3,500 sq ft', multiplier: 1.25 },
  { id: 'xlarge', label: 'Over 3,500 sq ft', multiplier: 1.5 },
];

const SYSTEM_AGES = [
  { id: 'new', label: 'Less than 5 years', discount: 0.9 },
  { id: 'middle', label: '5-10 years', discount: 1.0 },
  { id: 'old', label: '10-15 years', discount: 1.05 },
  { id: 'very_old', label: 'Over 15 years', discount: 1.1 },
];

const CURRENT_ISSUES = [
  { id: 'not_cooling', label: 'Not cooling/heating properly', cost: 200 },
  { id: 'strange_noises', label: 'Strange noises', cost: 150 },
  { id: 'high_bills', label: 'High energy bills', cost: 100 },
  { id: 'frequent_repairs', label: 'Frequent repairs needed', cost: 250 },
  { id: 'uneven_temps', label: 'Uneven temperatures', cost: 175 },
  { id: 'poor_airflow', label: 'Poor airflow', cost: 150 },
];

export const HVACCostCalculator: React.FC<HVACCostCalculatorProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    serviceType: '',
    homeSize: '',
    systemAge: '',
    currentIssues: [],
    urgency: '',
    name: '',
    email: '',
    phone: '',
    zipCode: '',
  });
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleIssue = (issueId: string) => {
    setFormData(prev => ({
      ...prev,
      currentIssues: prev.currentIssues.includes(issueId)
        ? prev.currentIssues.filter(i => i !== issueId)
        : [...prev.currentIssues, issueId]
    }));
  };

  const calculateEstimate = (): EstimateResult => {
    const service = SERVICE_TYPES.find(s => s.id === formData.serviceType);
    const homeSize = HOME_SIZES.find(h => h.id === formData.homeSize);
    const systemAge = SYSTEM_AGES.find(a => a.id === formData.systemAge);
    
    let lowBase = service?.baseMin || 5000;
    let highBase = service?.baseMax || 10000;
    
    // Apply home size multiplier
    const sizeMultiplier = homeSize?.multiplier || 1.0;
    lowBase *= sizeMultiplier;
    highBase *= sizeMultiplier;
    
    // Apply system age factor
    const ageFactor = systemAge?.discount || 1.0;
    lowBase *= ageFactor;
    highBase *= ageFactor;
    
    // Add issue costs
    const issueCost = formData.currentIssues.reduce((sum, issueId) => {
      const issue = CURRENT_ISSUES.find(i => i.id === issueId);
      return sum + (issue?.cost || 0);
    }, 0);
    
    lowBase += issueCost;
    highBase += issueCost;
    
    // Calculate monthly payment (60 months, 7.99% APR)
    const avgCost = (lowBase + highBase) / 2;
    const monthlyPayment = Math.round(avgCost / 60 * 1.15);
    
    // Estimate annual savings (new system vs old)
    const annualSavings = formData.systemAge === 'very_old' ? 600 :
                          formData.systemAge === 'old' ? 400 :
                          formData.systemAge === 'middle' ? 250 : 100;
    
    return {
      lowEstimate: Math.round(lowBase / 100) * 100,
      highEstimate: Math.round(highBase / 100) * 100,
      systemType: service?.label || 'HVAC System',
      efficiency: 'High-efficiency (16+ SEER)',
      monthlyPayment,
      annualSavings,
      warranty: '10-year parts & labor',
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
      case 1: return formData.serviceType !== '';
      case 2: return formData.homeSize !== '' && formData.systemAge !== '';
      case 3: return formData.urgency !== '';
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
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Thermometer className="w-8 h-8" />
            <h2 className="text-2xl font-bold">HVAC Cost Calculator</h2>
          </div>
          <p className="text-blue-100">Get an instant estimate for your HVAC project</p>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Step {step} of 5</span>
              <span>{Math.round((step / 5) * 100)}%</span>
            </div>
            <div className="h-2 bg-blue-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Service Type */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                What type of HVAC service do you need?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SERVICE_TYPES.map(service => (
                  <button
                    key={service.id}
                    onClick={() => setFormData({ ...formData, serviceType: service.id })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.serviceType === service.id
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-slate-700 hover:border-blue-500/50 bg-slate-800'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{service.icon}</span>
                    <span className="font-medium text-white text-sm">{service.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Home Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  <Home className="inline w-5 h-5 mr-2 text-blue-500" />
                  What's your home size?
                </h3>
                <div className="space-y-2">
                  {HOME_SIZES.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setFormData({ ...formData, homeSize: size.id })}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.homeSize === size.id
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-slate-700 hover:border-blue-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="font-medium text-white">{size.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  How old is your current system?
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {SYSTEM_AGES.map(age => (
                    <button
                      key={age.id}
                      onClick={() => setFormData({ ...formData, systemAge: age.id })}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        formData.systemAge === age.id
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-slate-700 hover:border-blue-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="font-medium text-white text-sm">{age.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Issues & Urgency */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  Any current issues? (Select all that apply)
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {CURRENT_ISSUES.map(issue => (
                    <button
                      key={issue.id}
                      onClick={() => toggleIssue(issue.id)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        formData.currentIssues.includes(issue.id)
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-slate-700 hover:border-blue-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="font-medium text-white text-sm">{issue.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  How urgent is your project?
                </h3>
                <div className="space-y-2">
                  {[
                    { id: 'emergency', label: '🚨 Emergency - Need service ASAP', color: 'text-red-400' },
                    { id: 'soon', label: '⚡ Soon - Within 1-2 weeks', color: 'text-orange-400' },
                    { id: 'planning', label: '📅 Planning - Within 1-3 months', color: 'text-blue-400' },
                    { id: 'researching', label: '🔍 Just researching options', color: 'text-slate-400' },
                  ].map(option => (
                    <button
                      key={option.id}
                      onClick={() => setFormData({ ...formData, urgency: option.id })}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.urgency === option.id
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-slate-700 hover:border-blue-500/50 bg-slate-800'
                      }`}
                    >
                      <span className={`font-medium ${option.color}`}>{option.label}</span>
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
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
              />
              <input
                type="text"
                placeholder="ZIP Code"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
              />
              <p className="text-xs text-slate-500">
                By submitting, you agree to receive your estimate and connect with local HVAC contractors.
              </p>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && result && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Your HVAC Estimate</h3>
                <p className="text-slate-400">For {result.systemType}</p>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-white text-center">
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
                  <div className="text-sm text-slate-400">Energy Savings</div>
                  <div className="text-xl font-bold text-green-400">
                    {formatCurrency(result.annualSavings)}/yr
                  </div>
                </div>
                <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                  <div className="text-sm text-slate-400">Warranty</div>
                  <div className="text-xl font-bold text-blue-400">
                    {result.warranty}
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <Snowflake className="w-5 h-5 text-blue-500" />
                  System Details
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Efficiency Rating</span>
                    <span className="text-white font-medium">{result.efficiency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">System Type</span>
                    <span className="text-white font-medium">{result.systemType}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <h4 className="font-semibold text-blue-400 mb-2">What's Next?</h4>
                <p className="text-sm text-slate-300">
                  A licensed HVAC contractor will contact you within 24 hours to schedule 
                  a free in-home assessment and provide a detailed quote.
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
                      ? 'bg-blue-500 text-white hover:bg-blue-400'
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
                      ? 'bg-blue-500 text-white hover:bg-blue-400'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Calculating...' : 'Get My Estimate'}
                  <Thermometer className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HVACCostCalculator;
