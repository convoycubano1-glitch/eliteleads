import React, { useState } from 'react';
import { CreditCard, DollarSign, ArrowRight, ArrowLeft, CheckCircle, Trees, Percent } from 'lucide-react';

interface FormData {
  projectCost: string;
  creditScore: string;
  homeEquity: string;
  propertyValue: string;
  financingPreference: string;
  name: string;
  email: string;
  phone: string;
}

interface FinancingResult {
  approved: boolean;
  maxLoanAmount: number;
  monthlyPayment: number;
  apr: number;
  term: number;
  options: { type: string; monthly: number; term: string; apr: string; description: string }[];
}

interface LandscapingFinancingProps {
  onComplete?: (data: FormData & { result: FinancingResult }) => void;
}

const CREDIT_SCORES = [
  { id: 'excellent', label: 'Excellent (750+)', apr: 6.99, approval: 0.95 },
  { id: 'good', label: 'Good (700-749)', apr: 9.99, approval: 0.85 },
  { id: 'fair', label: 'Fair (650-699)', apr: 14.99, approval: 0.60 },
  { id: 'poor', label: 'Below 650', apr: 19.99, approval: 0.30 },
];

const FINANCING_PREFERENCES = [
  { id: 'lowest-payment', label: 'Lowest Monthly Payment', icon: '💰' },
  { id: 'home-equity', label: 'Use Home Equity', icon: '🏠' },
  { id: 'promotional', label: '0% Promotional APR', icon: '🎯' },
  { id: 'unsecured', label: 'No Collateral Needed', icon: '🔓' },
];

export const LandscapingFinancing: React.FC<LandscapingFinancingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    projectCost: '',
    creditScore: '',
    homeEquity: '',
    propertyValue: '',
    financingPreference: '',
    name: '',
    email: '',
    phone: '',
  });
  const [result, setResult] = useState<FinancingResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateFinancing = (): FinancingResult => {
    const projectCost = parseInt(formData.projectCost) || 15000;
    const creditScore = CREDIT_SCORES.find(c => c.id === formData.creditScore);
    const homeEquity = parseInt(formData.homeEquity) || 0;
    
    const apr = creditScore?.apr || 10.99;
    const approvalChance = creditScore?.approval || 0.70;
    const approved = Math.random() < approvalChance;
    
    // Calculate max loan based on home equity or unsecured limits
    const maxLoanAmount = formData.financingPreference === 'home-equity' 
      ? Math.min(homeEquity * 0.8, 100000)
      : Math.min(projectCost * 1.2, 50000);
    
    // Calculate monthly payments
    const calculateMonthly = (principal: number, rate: number, months: number) => {
      const monthlyRate = rate / 100 / 12;
      return Math.round((principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
        (Math.pow(1 + monthlyRate, months) - 1));
    };
    
    let term = 60;
    if (formData.financingPreference === 'lowest-payment') term = 84;
    else if (formData.financingPreference === 'home-equity') term = 120;
    
    const monthlyPayment = calculateMonthly(projectCost, apr, term);
    
    const options = [
      {
        type: 'Personal Loan (5 yr)',
        monthly: calculateMonthly(projectCost, apr, 60),
        term: '60 months',
        apr: `${apr}%`,
        description: 'Unsecured, fast approval',
      },
      {
        type: 'Extended Term (7 yr)',
        monthly: calculateMonthly(projectCost, apr + 1, 84),
        term: '84 months',
        apr: `${apr + 1}%`,
        description: 'Lower monthly payments',
      },
    ];
    
    // Add home equity option if selected
    if (formData.financingPreference === 'home-equity' && homeEquity > 0) {
      options.unshift({
        type: 'Home Equity Loan',
        monthly: calculateMonthly(projectCost, apr - 2, 120),
        term: '10 years',
        apr: `${Math.max(apr - 2, 5.99)}%`,
        description: 'Lowest rate, tax-deductible interest',
      });
    }
    
    // Add promotional option for good credit
    if (creditScore?.id === 'excellent' || creditScore?.id === 'good') {
      options.unshift({
        type: '0% APR Promotional',
        monthly: Math.round(projectCost / 18),
        term: '18 months',
        apr: '0% (promo)',
        description: 'No interest if paid in full',
      });
    }
    
    return {
      approved,
      maxLoanAmount: Math.round(maxLoanAmount),
      monthlyPayment,
      apr,
      term,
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
      case 1: return formData.projectCost !== '' && parseInt(formData.projectCost) > 0;
      case 2: return formData.creditScore !== '';
      case 3: return formData.financingPreference !== '';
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
            <h2 className="text-2xl font-bold">Landscaping Financing</h2>
          </div>
          <p className="text-green-100">See your payment options in minutes</p>
          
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
          {/* Step 1: Project Cost */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                <Trees className="inline w-5 h-5 mr-2 text-emerald-500" />
                What's your estimated project cost?
              </h3>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="number"
                  value={formData.projectCost}
                  onChange={(e) => setFormData({ ...formData, projectCost: e.target.value })}
                  placeholder="15000"
                  className="w-full pl-10 pr-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-lg text-white"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {[8000, 15000, 25000, 40000, 60000].map(cost => (
                  <button
                    key={cost}
                    onClick={() => setFormData({ ...formData, projectCost: cost.toString() })}
                    className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-emerald-500/20 border border-slate-700 transition-colors text-sm text-slate-300"
                  >
                    {formatCurrency(cost)}
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                💡 Average landscaping projects range from $8,000 to $50,000+ depending on scope.
              </p>
            </div>
          )}

          {/* Step 2: Credit Score */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                <Percent className="inline w-5 h-5 mr-2 text-emerald-500" />
                What's your approximate credit score?
              </h3>
              <div className="space-y-3">
                {CREDIT_SCORES.map(score => (
                  <button
                    key={score.id}
                    onClick={() => setFormData({ ...formData, creditScore: score.id })}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      formData.creditScore === score.id
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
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

          {/* Step 3: Financing Preference */}
          {step === 3 && (
            <div className="space-y-6">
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
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-700 hover:border-emerald-500/50 bg-slate-800'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{pref.icon}</span>
                      <span className="font-medium text-white text-sm">{pref.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {formData.financingPreference === 'home-equity' && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Estimated home equity available?
                  </h3>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="number"
                      value={formData.homeEquity}
                      onChange={(e) => setFormData({ ...formData, homeEquity: e.target.value })}
                      placeholder="50000"
                      className="w-full pl-10 pr-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-lg text-white"
                    />
                  </div>
                </div>
              )}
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
              <p className="text-xs text-slate-500">
                This is a pre-qualification estimate only, not a loan offer. Actual rates subject to lender approval.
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

              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 text-white text-center">
                <div className="text-sm opacity-90 mb-1">Pre-Qualified Amount</div>
                <div className="text-4xl font-bold">{formatCurrency(result.maxLoanAmount)}</div>
                <div className="text-sm opacity-90 mt-2">
                  Starting at {formatCurrency(result.monthlyPayment)}/mo
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-white">Financing Options</h4>
                {result.options.map((option, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-xl border-2 ${
                      index === 0 ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-700 bg-slate-800'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-white">{option.type}</span>
                          {index === 0 && (
                            <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full">
                              Best Option
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">{option.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-emerald-400">
                          {formatCurrency(option.monthly)}/mo
                        </div>
                        <div className="text-xs text-slate-400">{option.term} @ {option.apr}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-400 mb-2">What's Next?</h4>
                <p className="text-sm text-slate-300">
                  A landscaping financing specialist will contact you within 24 hours to discuss 
                  your options and help you find the best rate.
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-4 text-xs text-slate-500 border border-slate-700">
                <strong>Disclaimer:</strong> This is an estimate for informational purposes only. 
                Actual rates, terms, and approval subject to credit review and lender requirements.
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

export default LandscapingFinancing;
