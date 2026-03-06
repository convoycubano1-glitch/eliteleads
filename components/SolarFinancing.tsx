import React, { useState } from 'react';
import { CreditCard, DollarSign, ArrowRight, ArrowLeft, CheckCircle, Sun, Percent, Wallet } from 'lucide-react';

interface FormData {
  systemCost: string;
  creditScore: string;
  annualIncome: string;
  homeValue: string;
  financingPreference: string;
  name: string;
  email: string;
  phone: string;
}

interface FinancingResult {
  approved: boolean;
  loanAmount: number;
  monthlyPayment: number;
  apr: number;
  term: number;
  taxCredit: number;
  netCost: number;
  options: { type: string; monthly: number; term: string; description: string }[];
}

interface SolarFinancingProps {
  onComplete?: (data: FormData & { result: FinancingResult }) => void;
}

const CREDIT_SCORES = [
  { id: 'excellent', label: 'Excellent (750+)', apr: 4.99, approval: 0.95 },
  { id: 'good', label: 'Good (700-749)', apr: 6.99, approval: 0.85 },
  { id: 'fair', label: 'Fair (650-699)', apr: 9.99, approval: 0.65 },
  { id: 'poor', label: 'Below 650', apr: 14.99, approval: 0.35 },
];

const FINANCING_PREFERENCES = [
  { id: 'lowest-payment', label: 'Lowest Monthly Payment', icon: '💰' },
  { id: 'fastest-payoff', label: 'Pay Off Fastest', icon: '⚡' },
  { id: 'best-value', label: 'Best Overall Value', icon: '🎯' },
  { id: 'zero-down', label: 'Zero Down Payment', icon: '🆓' },
];

export const SolarFinancing: React.FC<SolarFinancingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    systemCost: '',
    creditScore: '',
    annualIncome: '',
    homeValue: '',
    financingPreference: '',
    name: '',
    email: '',
    phone: '',
  });
  const [result, setResult] = useState<FinancingResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateFinancing = (): FinancingResult => {
    const systemCost = parseInt(formData.systemCost) || 25000;
    const creditScore = CREDIT_SCORES.find(c => c.id === formData.creditScore);
    const income = parseInt(formData.annualIncome) || 75000;
    
    const apr = creditScore?.apr || 6.99;
    const approvalChance = creditScore?.approval || 0.75;
    const approved = Math.random() < approvalChance;
    
    // 30% federal tax credit
    const taxCredit = Math.round(systemCost * 0.30);
    const netCost = systemCost - taxCredit;
    
    // Calculate monthly payments for different terms
    const calculateMonthly = (principal: number, rate: number, years: number) => {
      const monthlyRate = rate / 100 / 12;
      const payments = years * 12;
      return Math.round((principal * monthlyRate * Math.pow(1 + monthlyRate, payments)) / 
        (Math.pow(1 + monthlyRate, payments) - 1));
    };
    
    // Default term based on preference
    let term = 20;
    if (formData.financingPreference === 'fastest-payoff') term = 10;
    else if (formData.financingPreference === 'lowest-payment') term = 25;
    
    const monthlyPayment = calculateMonthly(systemCost, apr, term);
    
    const options = [
      {
        type: '10-Year Solar Loan',
        monthly: calculateMonthly(systemCost, apr, 10),
        term: '10 years',
        description: 'Pay off fastest, build equity quickly',
      },
      {
        type: '15-Year Solar Loan',
        monthly: calculateMonthly(systemCost, apr, 15),
        term: '15 years',
        description: 'Balance between payment and payoff',
      },
      {
        type: '20-Year Solar Loan',
        monthly: calculateMonthly(systemCost, apr + 0.5, 20),
        term: '20 years',
        description: 'Lower payments, own your system',
      },
      {
        type: 'Solar Lease/PPA',
        monthly: Math.round(systemCost * 0.004), // ~$100 for $25k system
        term: '20-25 years',
        description: '$0 down, no ownership',
      },
    ];
    
    return {
      approved,
      loanAmount: systemCost,
      monthlyPayment,
      apr,
      term,
      taxCredit,
      netCost,
      options,
    };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const financingResult = calculateFinancing();
    setResult(financingResult);
    
    if (onComplete) {
      onComplete({ ...formData, result: financingResult });
    }
    
    setIsSubmitting(false);
    setStep(5);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.systemCost !== '' && parseInt(formData.systemCost) > 0;
      case 2: return formData.creditScore !== '';
      case 3: return formData.annualIncome !== '' && formData.financingPreference !== '';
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

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <CreditCard className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Solar Financing Pre-Check</h2>
          </div>
          <p className="text-green-100">See your solar financing options in minutes</p>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Step {step} of 5</span>
              <span>{Math.round((step / 5) * 100)}%</span>
            </div>
            <div className="h-2 bg-green-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: System Cost */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                <Sun className="inline w-5 h-5 mr-2 text-yellow-500" />
                What's your estimated solar system cost?
              </h3>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="number"
                  value={formData.systemCost}
                  onChange={(e) => setFormData({ ...formData, systemCost: e.target.value })}
                  placeholder="25000"
                  className="w-full pl-10 pr-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-green-500 focus:outline-none text-lg text-white"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {[15000, 20000, 25000, 30000, 40000].map(cost => (
                  <button
                    key={cost}
                    onClick={() => setFormData({ ...formData, systemCost: cost.toString() })}
                    className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-green-500/20 border border-slate-700 transition-colors text-sm text-slate-300"
                  >
                    {formatCurrency(cost)}
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                💡 Average residential solar system costs $20,000-$35,000 before incentives.
              </p>
            </div>
          )}

          {/* Step 2: Credit Score */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                <Percent className="inline w-5 h-5 mr-2 text-green-500" />
                What's your approximate credit score?
              </h3>
              <div className="space-y-3">
                {CREDIT_SCORES.map(score => (
                  <button
                    key={score.id}
                    onClick={() => setFormData({ ...formData, creditScore: score.id })}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      formData.creditScore === score.id
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-slate-700 hover:border-green-500/50 bg-slate-800'
                    }`}
                  >
                    <div className="font-medium text-white">{score.label}</div>
                    <div className="text-sm text-slate-400">
                      Estimated APR: {score.apr}%
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                This won't affect your credit score. Just an estimate for pre-qualification.
              </p>
            </div>
          )}

          {/* Step 3: Income & Preference */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  <Wallet className="inline w-5 h-5 mr-2 text-green-500" />
                  What's your annual household income?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    value={formData.annualIncome}
                    onChange={(e) => setFormData({ ...formData, annualIncome: e.target.value })}
                    placeholder="75000"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-green-500 focus:outline-none text-lg text-white"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  What's most important to you?
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {FINANCING_PREFERENCES.map(pref => (
                    <button
                      key={pref.id}
                      onClick={() => setFormData({ ...formData, financingPreference: pref.id })}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.financingPreference === pref.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-slate-700 hover:border-green-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{pref.icon}</span>
                      <span className="font-medium text-white text-sm">{pref.label}</span>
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
                Where should we send your financing options?
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-green-500 focus:outline-none text-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-green-500 focus:outline-none text-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-green-500 focus:outline-none text-white"
              />
              <p className="text-xs text-slate-500">
                This is a pre-qualification estimate only, not a loan offer. Actual rates and approval 
                subject to credit review and lender requirements.
              </p>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && result && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">
                  {result.approved ? 'Pre-Qualified!' : 'Options Available'}
                </h3>
                <p className="text-slate-400">Based on your information</p>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 text-white">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-sm opacity-90">System Cost</div>
                    <div className="text-2xl font-bold">{formatCurrency(result.loanAmount)}</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90">After Tax Credit</div>
                    <div className="text-2xl font-bold">{formatCurrency(result.netCost)}</div>
                  </div>
                </div>
                <div className="text-center mt-4 pt-4 border-t border-white/20">
                  <div className="text-sm opacity-90">30% Federal Tax Credit</div>
                  <div className="text-xl font-bold text-yellow-300">-{formatCurrency(result.taxCredit)}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-white">Financing Options</h4>
                {result.options.map((option, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl border-2 border-slate-700 bg-slate-800"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-white">{option.type}</div>
                        <div className="text-xs text-slate-400 mt-1">{option.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-400">
                          {formatCurrency(option.monthly)}/mo
                        </div>
                        <div className="text-xs text-slate-400">{option.term}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-400 mb-2">What's Next?</h4>
                <p className="text-sm text-slate-300">
                  A solar financing specialist will contact you within 24 hours to discuss 
                  your options and help you find the best rate.
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-4 text-xs text-slate-500 border border-slate-700">
                <strong>Disclaimer:</strong> This is an estimate for informational purposes only. 
                Actual rates, terms, and approval are subject to credit review and lender requirements.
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
                      ? 'bg-green-500 text-white hover:bg-green-400'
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
                      ? 'bg-green-500 text-white hover:bg-green-400'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Calculating...' : 'See My Options'}
                  <CreditCard className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SolarFinancing;
