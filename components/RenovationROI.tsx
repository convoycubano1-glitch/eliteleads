import React, { useState } from 'react';
import { TrendingUp, Home, DollarSign, ArrowRight, ArrowLeft, CheckCircle, BarChart3 } from 'lucide-react';

interface FormData {
  homeValue: string;
  projectType: string;
  investmentAmount: string;
  location: string;
  name: string;
  email: string;
  phone: string;
}

interface ROIResult {
  roiPercentage: number;
  valueAdded: number;
  netGain: number;
  paybackYears: number;
  marketComparison: string;
}

interface RenovationROIProps {
  onComplete?: (data: FormData & { result: ROIResult }) => void;
}

const RENOVATION_PROJECTS = [
  { id: 'kitchen-minor', label: 'Minor Kitchen Remodel', avgROI: 81, icon: '🍳', avgCost: 25000 },
  { id: 'kitchen-major', label: 'Major Kitchen Remodel', avgROI: 59, icon: '👨‍🍳', avgCost: 75000 },
  { id: 'bathroom', label: 'Bathroom Addition', avgROI: 63, icon: '🚿', avgCost: 55000 },
  { id: 'bathroom-remodel', label: 'Bathroom Remodel', avgROI: 71, icon: '🛁', avgCost: 25000 },
  { id: 'deck-addition', label: 'Deck Addition', avgROI: 82, icon: '🏡', avgCost: 18000 },
  { id: 'siding', label: 'Siding Replacement', avgROI: 77, icon: '🏠', avgCost: 20000 },
  { id: 'windows', label: 'Window Replacement', avgROI: 73, icon: '🪟', avgCost: 22000 },
  { id: 'basement', label: 'Basement Finish', avgROI: 70, icon: '🏗️', avgCost: 50000 },
  { id: 'addition', label: 'Home Addition', avgROI: 65, icon: '➕', avgCost: 100000 },
  { id: 'garage', label: 'Garage Addition', avgROI: 65, icon: '🚗', avgCost: 35000 },
];

const LOCATIONS = [
  { id: 'high-demand', label: 'High-Demand Market', multiplier: 1.15 },
  { id: 'moderate', label: 'Moderate Market', multiplier: 1.0 },
  { id: 'stable', label: 'Stable Market', multiplier: 0.9 },
  { id: 'emerging', label: 'Emerging Market', multiplier: 1.05 },
];

export const RenovationROI: React.FC<RenovationROIProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    homeValue: '',
    projectType: '',
    investmentAmount: '',
    location: '',
    name: '',
    email: '',
    phone: '',
  });
  const [result, setResult] = useState<ROIResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateROI = (): ROIResult => {
    const project = RENOVATION_PROJECTS.find(p => p.id === formData.projectType);
    const location = LOCATIONS.find(l => l.id === formData.location);
    const investment = parseInt(formData.investmentAmount) || project?.avgCost || 25000;
    const homeValue = parseInt(formData.homeValue) || 350000;

    const baseROI = project?.avgROI || 70;
    const adjustedROI = baseROI * (location?.multiplier || 1);
    
    const valueAdded = Math.round(investment * (adjustedROI / 100));
    const netGain = valueAdded - investment;
    
    // Calculate payback in years (based on rental premium or energy savings)
    const annualBenefit = investment * 0.05; // Estimate 5% annual benefit
    const paybackYears = netGain > 0 ? Math.round((investment / annualBenefit) * 10) / 10 : 0;

    let marketComparison = 'Average';
    if (adjustedROI >= 80) marketComparison = 'Excellent';
    else if (adjustedROI >= 70) marketComparison = 'Above Average';
    else if (adjustedROI >= 60) marketComparison = 'Average';
    else marketComparison = 'Below Average';

    return {
      roiPercentage: Math.round(adjustedROI),
      valueAdded,
      netGain,
      paybackYears,
      marketComparison,
    };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const roiResult = calculateROI();
    setResult(roiResult);
    
    if (onComplete) {
      onComplete({ ...formData, result: roiResult });
    }
    
    setIsSubmitting(false);
    setStep(5);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.projectType !== '';
      case 2: return formData.homeValue !== '' && formData.investmentAmount !== '';
      case 3: return formData.location !== '';
      case 4: return formData.name && formData.email && formData.phone;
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

  const selectedProject = RENOVATION_PROJECTS.find(p => p.id === formData.projectType);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Renovation ROI Calculator</h2>
          </div>
          <p className="text-emerald-100">See how your investment adds value</p>
          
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
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                What renovation are you considering?
              </h3>
              <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                {RENOVATION_PROJECTS.map(project => (
                  <button
                    key={project.id}
                    onClick={() => setFormData({ 
                      ...formData, 
                      projectType: project.id,
                      investmentAmount: project.avgCost.toString()
                    })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.projectType === project.id
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{project.icon}</span>
                    <span className="font-medium text-gray-800 text-sm">{project.label}</span>
                    <div className="text-xs text-emerald-600 mt-1">
                      Avg ROI: {project.avgROI}%
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Values */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <Home className="inline w-5 h-5 mr-2 text-emerald-600" />
                  What's your home's current value?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.homeValue}
                    onChange={(e) => setFormData({ ...formData, homeValue: e.target.value })}
                    placeholder="350,000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none text-lg"
                  />
                </div>
                <div className="flex gap-2 flex-wrap mt-3">
                  {[250000, 350000, 500000, 750000].map(value => (
                    <button
                      key={value}
                      onClick={() => setFormData({ ...formData, homeValue: value.toString() })}
                      className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-emerald-100 transition-colors text-sm"
                    >
                      {formatCurrency(value)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <DollarSign className="inline w-5 h-5 mr-2 text-emerald-600" />
                  Planned renovation investment?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.investmentAmount}
                    onChange={(e) => setFormData({ ...formData, investmentAmount: e.target.value })}
                    placeholder={selectedProject?.avgCost.toString() || '25000'}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none text-lg"
                  />
                </div>
                {selectedProject && (
                  <p className="text-sm text-gray-500 mt-2">
                    Average cost for {selectedProject.label}: {formatCurrency(selectedProject.avgCost)}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                <BarChart3 className="inline w-5 h-5 mr-2 text-emerald-600" />
                How would you describe your real estate market?
              </h3>
              <div className="space-y-3">
                {LOCATIONS.map(loc => (
                  <button
                    key={loc.id}
                    onClick={() => setFormData({ ...formData, location: loc.id })}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      formData.location === loc.id
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="font-medium text-gray-800">{loc.label}</div>
                    <div className="text-sm text-gray-600">
                      {loc.multiplier > 1 ? `+${Math.round((loc.multiplier - 1) * 100)}%` : 
                       loc.multiplier < 1 ? `${Math.round((loc.multiplier - 1) * 100)}%` : 'Standard'} ROI adjustment
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Where should we send your ROI analysis?
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none"
              />
              <p className="text-xs text-gray-500">
                By submitting, you agree to receive your free ROI analysis and connect with qualified contractors. 
                Your information is secure and never shared without permission.
              </p>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && result && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Your ROI Analysis</h3>
                <p className="text-gray-600">Based on current market data</p>
              </div>

              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 text-white text-center">
                <div className="text-sm opacity-90 mb-1">Expected Return on Investment</div>
                <div className="text-5xl font-bold">{result.roiPercentage}%</div>
                <div className="text-sm opacity-90 mt-2">
                  {result.marketComparison} for this renovation type
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-sm text-gray-600">Value Added</div>
                  <div className="text-xl font-bold text-emerald-600">
                    {formatCurrency(result.valueAdded)}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-sm text-gray-600">Net Gain/Loss</div>
                  <div className={`text-xl font-bold ${result.netGain >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {result.netGain >= 0 ? '+' : ''}{formatCurrency(result.netGain)}
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">💡 Pro Tip</h4>
                <p className="text-sm text-emerald-700">
                  {result.roiPercentage >= 75 
                    ? "This renovation offers excellent value! It's one of the best investments you can make in your home."
                    : result.roiPercentage >= 60
                    ? "This is a solid investment that will add meaningful value to your home while improving your living space."
                    : "While the financial return is moderate, consider the lifestyle benefits and enjoyment this renovation will provide."
                  }
                </p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2">What's Next?</h4>
                <p className="text-sm text-orange-700">
                  A qualified contractor will contact you within 24 hours to discuss your project 
                  and help you maximize your renovation ROI.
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
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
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
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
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
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Calculating...' : 'Calculate My ROI'}
                  <TrendingUp className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RenovationROI;
