import React, { useState } from 'react';
import { Sun, DollarSign, ArrowRight, ArrowLeft, CheckCircle, Zap, Leaf } from 'lucide-react';

interface FormData {
  monthlyBill: string;
  roofType: string;
  shading: string;
  electricCompany: string;
  homeOwnership: string;
  name: string;
  email: string;
  phone: string;
  zipCode: string;
}

interface SavingsResult {
  monthlySavings: number;
  annualSavings: number;
  twentyYearSavings: number;
  systemSize: number;
  estimatedCost: number;
  paybackYears: number;
  co2Offset: number;
}

interface SolarSavingsCalculatorProps {
  onComplete?: (data: FormData & { result: SavingsResult }) => void;
}

const ROOF_TYPES = [
  { id: 'asphalt', label: 'Asphalt Shingles', efficiency: 1.0 },
  { id: 'metal', label: 'Metal Roof', efficiency: 1.05 },
  { id: 'tile', label: 'Tile/Clay', efficiency: 0.95 },
  { id: 'flat', label: 'Flat Roof', efficiency: 0.9 },
  { id: 'slate', label: 'Slate', efficiency: 0.85 },
];

const SHADING_LEVELS = [
  { id: 'full-sun', label: 'Full Sun (No shade)', efficiency: 1.0, icon: '☀️' },
  { id: 'minimal', label: 'Minimal Shade', efficiency: 0.9, icon: '🌤️' },
  { id: 'partial', label: 'Partial Shade', efficiency: 0.75, icon: '⛅' },
  { id: 'heavy', label: 'Heavy Shade', efficiency: 0.5, icon: '🌥️' },
];

export const SolarSavingsCalculator: React.FC<SolarSavingsCalculatorProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    monthlyBill: '',
    roofType: '',
    shading: '',
    electricCompany: '',
    homeOwnership: 'own',
    name: '',
    email: '',
    phone: '',
    zipCode: '',
  });
  const [result, setResult] = useState<SavingsResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateSavings = (): SavingsResult => {
    const monthlyBill = parseInt(formData.monthlyBill) || 150;
    const roofType = ROOF_TYPES.find(r => r.id === formData.roofType);
    const shading = SHADING_LEVELS.find(s => s.id === formData.shading);
    
    const roofEfficiency = roofType?.efficiency || 1.0;
    const shadingEfficiency = shading?.efficiency || 1.0;
    const overallEfficiency = roofEfficiency * shadingEfficiency;
    
    // Calculate system size based on monthly bill
    // Average cost per kWh is ~$0.12, so monthly kWh = bill / 0.12
    const monthlyKwh = monthlyBill / 0.12;
    const annualKwh = monthlyKwh * 12;
    
    // System size in kW (assuming 1,400 kWh per kW per year in good conditions)
    const systemSize = Math.round((annualKwh / 1400) * 10) / 10;
    
    // Estimated cost at $2.75 per watt installed
    const estimatedCost = Math.round(systemSize * 1000 * 2.75);
    
    // Apply federal tax credit (30%)
    const costAfterCredit = estimatedCost * 0.7;
    
    // Savings calculations with efficiency factors
    const solarCoverage = 0.85 * overallEfficiency; // Solar typically covers 85% of bill
    const monthlySavings = Math.round(monthlyBill * solarCoverage);
    const annualSavings = monthlySavings * 12;
    const twentyYearSavings = annualSavings * 20 * 1.03; // 3% annual rate increase
    
    // Payback period
    const paybackYears = Math.round((costAfterCredit / annualSavings) * 10) / 10;
    
    // CO2 offset (1 kWh = 0.92 lbs CO2)
    const co2Offset = Math.round((annualKwh * solarCoverage * 0.92) / 2000); // in tons
    
    return {
      monthlySavings,
      annualSavings,
      twentyYearSavings: Math.round(twentyYearSavings),
      systemSize,
      estimatedCost: Math.round(costAfterCredit),
      paybackYears,
      co2Offset,
    };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const savingsResult = calculateSavings();
    setResult(savingsResult);
    
    if (onComplete) {
      onComplete({ ...formData, result: savingsResult });
    }
    
    setIsSubmitting(false);
    setStep(5);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.monthlyBill !== '' && parseInt(formData.monthlyBill) > 0;
      case 2: return formData.roofType !== '';
      case 3: return formData.shading !== '';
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
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sun className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Solar Savings Calculator</h2>
          </div>
          <p className="text-yellow-100">See how much you can save with solar</p>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Step {step} of 5</span>
              <span>{Math.round((step / 5) * 100)}%</span>
            </div>
            <div className="h-2 bg-yellow-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Monthly Bill */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                <Zap className="inline w-5 h-5 mr-2 text-yellow-500" />
                What's your average monthly electric bill?
              </h3>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="number"
                  value={formData.monthlyBill}
                  onChange={(e) => setFormData({ ...formData, monthlyBill: e.target.value })}
                  placeholder="150"
                  className="w-full pl-10 pr-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-lg text-white"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">/month</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {[100, 150, 200, 300, 400].map(amount => (
                  <button
                    key={amount}
                    onClick={() => setFormData({ ...formData, monthlyBill: amount.toString() })}
                    className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-yellow-500/20 hover:border-yellow-500/50 border border-slate-700 transition-colors text-sm text-slate-300"
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                💡 The higher your bill, the more you can save with solar!
              </p>
            </div>
          )}

          {/* Step 2: Roof Type */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                What type of roof do you have?
              </h3>
              <div className="space-y-3">
                {ROOF_TYPES.map(roof => (
                  <button
                    key={roof.id}
                    onClick={() => setFormData({ ...formData, roofType: roof.id })}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      formData.roofType === roof.id
                        ? 'border-yellow-500 bg-yellow-500/10'
                        : 'border-slate-700 hover:border-yellow-500/50 bg-slate-800'
                    }`}
                  >
                    <div className="font-medium text-white">{roof.label}</div>
                    <div className="text-sm text-slate-400">
                      Solar efficiency: {Math.round(roof.efficiency * 100)}%
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Shading */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                <Sun className="inline w-5 h-5 mr-2 text-yellow-500" />
                How much sun does your roof get?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SHADING_LEVELS.map(shade => (
                  <button
                    key={shade.id}
                    onClick={() => setFormData({ ...formData, shading: shade.id })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      formData.shading === shade.id
                        ? 'border-yellow-500 bg-yellow-500/10'
                        : 'border-slate-700 hover:border-yellow-500/50 bg-slate-800'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{shade.icon}</span>
                    <div className="font-medium text-white text-sm">{shade.label}</div>
                    <div className="text-xs text-slate-400">
                      {Math.round(shade.efficiency * 100)}% production
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Where should we send your savings report?
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
              />
              <input
                type="text"
                placeholder="ZIP Code"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
              />
              <p className="text-xs text-slate-500">
                By submitting, you agree to receive your free savings analysis and connect with qualified solar installers. 
                Your information is secure and never shared without permission.
              </p>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && result && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Your Solar Savings Report</h3>
                <p className="text-slate-400">Based on your home profile</p>
              </div>

              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-6 text-white text-center">
                <div className="text-sm opacity-90 mb-1">Estimated Monthly Savings</div>
                <div className="text-5xl font-bold">{formatCurrency(result.monthlySavings)}</div>
                <div className="text-sm opacity-90 mt-2">
                  That's {formatCurrency(result.annualSavings)}/year!
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                  <div className="text-sm text-slate-400">20-Year Savings</div>
                  <div className="text-xl font-bold text-green-400">
                    {formatCurrency(result.twentyYearSavings)}
                  </div>
                </div>
                <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                  <div className="text-sm text-slate-400">Payback Period</div>
                  <div className="text-xl font-bold text-yellow-400">
                    {result.paybackYears} years
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <Sun className="w-5 h-5 text-yellow-500" />
                  System Details
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Recommended System Size</span>
                    <span className="text-white font-medium">{result.systemSize} kW</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Estimated Cost (after 30% tax credit)</span>
                    <span className="text-white font-medium">{formatCurrency(result.estimatedCost)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">CO₂ Offset Per Year</span>
                    <span className="text-green-400 font-medium">{result.co2Offset} tons</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  <Leaf className="w-5 h-5" />
                  Environmental Impact
                </h4>
                <p className="text-sm text-slate-300">
                  Going solar is like planting {Math.round(result.co2Offset * 16)} trees every year 
                  or taking {Math.round(result.co2Offset * 2.2)} cars off the road!
                </p>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-400 mb-2">What's Next?</h4>
                <p className="text-sm text-slate-300">
                  A certified solar installer will contact you within 24 hours to schedule a free 
                  home assessment and provide a detailed, personalized quote.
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
                      ? 'bg-yellow-500 text-slate-900 hover:bg-yellow-400'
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
                      ? 'bg-yellow-500 text-slate-900 hover:bg-yellow-400'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Calculating...' : 'See My Savings'}
                  <Sun className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SolarSavingsCalculator;
