import React, { useState } from 'react';
import { CreditCard, DollarSign, ArrowRight, ArrowLeft, CheckCircle, Home, Calculator, Percent } from 'lucide-react';

interface FormData {
  homeValue: string;
  mortgageBalance: string;
  projectCost: string;
  creditScore: string;
  employmentStatus: string;
  annualIncome: string;
  name: string;
  email: string;
  phone: string;
}

interface FinancingResult {
  availableEquity: number;
  maxHELOC: number;
  estimatedRate: string;
  monthlyPayment: number;
  recommendedOption: string;
  options: { name: string; amount: number; rate: string; term: string; monthly: number }[];
}

interface ConstructionFinancingProps {
  onComplete?: (data: FormData & { result: FinancingResult }) => void;
}

const CREDIT_SCORES = [
  { id: 'excellent', label: 'Excellent (750+)', rateAdj: 0 },
  { id: 'good', label: 'Good (700-749)', rateAdj: 0.5 },
  { id: 'fair', label: 'Fair (650-699)', rateAdj: 1.5 },
  { id: 'poor', label: 'Below 650', rateAdj: 3 },
];

const EMPLOYMENT_STATUS = [
  { id: 'employed', label: 'Employed Full-Time', factor: 1 },
  { id: 'self-employed', label: 'Self-Employed', factor: 0.9 },
  { id: 'part-time', label: 'Part-Time', factor: 0.7 },
  { id: 'retired', label: 'Retired', factor: 0.85 },
];

export const ConstructionFinancing: React.FC<ConstructionFinancingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    homeValue: '',
    mortgageBalance: '',
    projectCost: '',
    creditScore: '',
    employmentStatus: '',
    annualIncome: '',
    name: '',
    email: '',
    phone: '',
  });
  const [result, setResult] = useState<FinancingResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateFinancing = (): FinancingResult => {
    const homeValue = parseInt(formData.homeValue) || 350000;
    const mortgageBalance = parseInt(formData.mortgageBalance) || 200000;
    const projectCost = parseInt(formData.projectCost) || 50000;
    const creditScore = CREDIT_SCORES.find(c => c.id === formData.creditScore);
    const employment = EMPLOYMENT_STATUS.find(e => e.id === formData.employmentStatus);
    const income = parseInt(formData.annualIncome) || 75000;

    // Calculate available equity (typically can borrow up to 80-85% of home value)
    const maxLTV = 0.80;
    const availableEquity = Math.max(0, (homeValue * maxLTV) - mortgageBalance);
    const maxHELOC = Math.min(availableEquity, homeValue * 0.80 - mortgageBalance);

    // Base rate (prime rate + margin)
    const baseRate = 7.5;
    const adjustedRate = baseRate + (creditScore?.rateAdj || 1);

    // Calculate monthly payment for different options
    const calculateMonthly = (amount: number, rate: number, years: number) => {
      const monthlyRate = rate / 100 / 12;
      const payments = years * 12;
      return Math.round((amount * monthlyRate * Math.pow(1 + monthlyRate, payments)) / 
        (Math.pow(1 + monthlyRate, payments) - 1));
    };

    const options = [
      {
        name: 'HELOC',
        amount: Math.min(maxHELOC, projectCost),
        rate: `${adjustedRate.toFixed(2)}% variable`,
        term: '10-year draw, 20-year repay',
        monthly: calculateMonthly(Math.min(maxHELOC, projectCost), adjustedRate, 20),
      },
      {
        name: 'Home Equity Loan',
        amount: Math.min(maxHELOC, projectCost),
        rate: `${(adjustedRate + 0.5).toFixed(2)}% fixed`,
        term: '15-year fixed',
        monthly: calculateMonthly(Math.min(maxHELOC, projectCost), adjustedRate + 0.5, 15),
      },
      {
        name: 'Cash-Out Refinance',
        amount: Math.min(availableEquity, projectCost + mortgageBalance) - mortgageBalance,
        rate: `${(adjustedRate - 0.5).toFixed(2)}% fixed`,
        term: '30-year fixed',
        monthly: calculateMonthly(Math.min(availableEquity, projectCost + mortgageBalance), adjustedRate - 0.5, 30),
      },
      {
        name: 'Personal Loan',
        amount: Math.min(50000, projectCost),
        rate: `${(adjustedRate + 5).toFixed(2)}% fixed`,
        term: '5-7 years',
        monthly: calculateMonthly(Math.min(50000, projectCost), adjustedRate + 5, 6),
      },
    ].filter(opt => opt.amount > 0);

    // Determine recommended option
    let recommendedOption = 'HELOC';
    if (projectCost <= 25000 && availableEquity < projectCost) {
      recommendedOption = 'Personal Loan';
    } else if (projectCost > availableEquity * 0.7) {
      recommendedOption = 'Cash-Out Refinance';
    } else if (formData.creditScore === 'excellent') {
      recommendedOption = 'Home Equity Loan';
    }

    return {
      availableEquity,
      maxHELOC,
      estimatedRate: `${adjustedRate.toFixed(2)}%`,
      monthlyPayment: options.find(o => o.name === recommendedOption)?.monthly || options[0]?.monthly || 0,
      recommendedOption,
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
      case 1: return formData.homeValue && formData.mortgageBalance;
      case 2: return formData.projectCost && formData.creditScore;
      case 3: return formData.employmentStatus && formData.annualIncome;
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
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <CreditCard className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Financing Pre-Check</h2>
          </div>
          <p className="text-blue-100">See your home improvement financing options</p>
          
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
          {/* Step 1: Home Value */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <Home className="inline w-5 h-5 mr-2 text-blue-600" />
                  What's your home's estimated value?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.homeValue}
                    onChange={(e) => setFormData({ ...formData, homeValue: e.target.value })}
                    placeholder="350,000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                  />
                </div>
                <div className="flex gap-2 flex-wrap mt-3">
                  {[250000, 350000, 500000, 750000].map(value => (
                    <button
                      key={value}
                      onClick={() => setFormData({ ...formData, homeValue: value.toString() })}
                      className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-blue-100 transition-colors text-sm"
                    >
                      {formatCurrency(value)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <Calculator className="inline w-5 h-5 mr-2 text-blue-600" />
                  Current mortgage balance?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.mortgageBalance}
                    onChange={(e) => setFormData({ ...formData, mortgageBalance: e.target.value })}
                    placeholder="200,000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Project & Credit */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <DollarSign className="inline w-5 h-5 mr-2 text-blue-600" />
                  How much do you need to borrow?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.projectCost}
                    onChange={(e) => setFormData({ ...formData, projectCost: e.target.value })}
                    placeholder="50,000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                  />
                </div>
                <div className="flex gap-2 flex-wrap mt-3">
                  {[25000, 50000, 75000, 100000].map(value => (
                    <button
                      key={value}
                      onClick={() => setFormData({ ...formData, projectCost: value.toString() })}
                      className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-blue-100 transition-colors text-sm"
                    >
                      {formatCurrency(value)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <Percent className="inline w-5 h-5 mr-2 text-blue-600" />
                  What's your credit score range?
                </h3>
                <div className="space-y-3">
                  {CREDIT_SCORES.map(score => (
                    <button
                      key={score.id}
                      onClick={() => setFormData({ ...formData, creditScore: score.id })}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.creditScore === score.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {score.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Income */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  What's your employment status?
                </h3>
                <div className="space-y-3">
                  {EMPLOYMENT_STATUS.map(status => (
                    <button
                      key={status.id}
                      onClick={() => setFormData({ ...formData, employmentStatus: status.id })}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.employmentStatus === status.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {status.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  <DollarSign className="inline w-5 h-5 mr-2 text-blue-600" />
                  Annual household income?
                </h3>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.annualIncome}
                    onChange={(e) => setFormData({ ...formData, annualIncome: e.target.value })}
                    placeholder="75,000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Where should we send your financing options?
              </h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
              />
              <p className="text-xs text-gray-500">
                This is a pre-qualification estimate only, not a loan offer. By submitting, you agree to 
                receive your financing analysis and connect with qualified contractors and lenders.
              </p>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && result && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Financing Options</h3>
                <p className="text-gray-600">Based on your information</p>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl p-6 text-white">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-sm opacity-90">Available Equity</div>
                    <div className="text-2xl font-bold">{formatCurrency(result.availableEquity)}</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90">Estimated Rate</div>
                    <div className="text-2xl font-bold">{result.estimatedRate}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">Financing Options</h4>
                {result.options.map((option, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-xl border-2 ${
                      option.name === result.recommendedOption
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-gray-800 flex items-center gap-2">
                          {option.name}
                          {option.name === result.recommendedOption && (
                            <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
                              Recommended
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {formatCurrency(option.amount)} at {option.rate}
                        </div>
                        <div className="text-xs text-gray-500">{option.term}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">
                          {formatCurrency(option.monthly)}/mo
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">What's Next?</h4>
                <p className="text-sm text-blue-700">
                  A financing specialist will contact you within 24 hours to discuss your options 
                  and help you find the best rate for your project.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-xs text-gray-500">
                <strong>Disclaimer:</strong> This is an estimate for informational purposes only. 
                Actual rates, terms, and approval are subject to credit review and lender requirements. 
                Not all applicants will qualify.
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
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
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
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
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

export default ConstructionFinancing;
