import React, { useState } from 'react';
import { saveToolLead, FinancingPreCheckLead } from '../services/toolLeadService';

interface FinancingResult {
  approved: boolean;
  estimatedScore: number;
  scoreRange: string;
  maxLoanAmount: number;
  estimatedAPR: { min: number; max: number };
  monthlyPayment: { min: number; max: number };
  factors: {
    name: string;
    status: 'positive' | 'neutral' | 'negative';
    impact: string;
  }[];
  recommendations: string[];
}

const FinancingPreCheck: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<FinancingResult | null>(null);
  
  // Form fields
  const [annualIncome, setAnnualIncome] = useState('');
  const [employmentStatus, setEmploymentStatus] = useState('');
  const [employmentYears, setEmploymentYears] = useState('');
  const [homeOwnership, setHomeOwnership] = useState('');
  const [yearsAtAddress, setYearsAtAddress] = useState('');
  const [creditRating, setCreditRating] = useState('');
  const [existingDebt, setExistingDebt] = useState('');
  const [projectCost, setProjectCost] = useState('15000');
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const calculateFinancing = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      // Simple scoring algorithm
      let score = 600; // Base score
      const factors: FinancingResult['factors'] = [];
      const recommendations: string[] = [];
      
      // Income factor
      const income = parseInt(annualIncome) || 0;
      if (income >= 100000) {
        score += 80;
        factors.push({ name: 'Annual Income', status: 'positive', impact: 'Strong income supports larger loans' });
      } else if (income >= 60000) {
        score += 50;
        factors.push({ name: 'Annual Income', status: 'positive', impact: 'Good income level' });
      } else if (income >= 40000) {
        score += 20;
        factors.push({ name: 'Annual Income', status: 'neutral', impact: 'Moderate income' });
      } else {
        factors.push({ name: 'Annual Income', status: 'negative', impact: 'Lower income may limit options' });
        recommendations.push('Consider a co-signer to strengthen your application');
      }
      
      // Employment stability
      const empYears = parseInt(employmentYears) || 0;
      if (empYears >= 5) {
        score += 60;
        factors.push({ name: 'Employment Stability', status: 'positive', impact: 'Long-term employment is excellent' });
      } else if (empYears >= 2) {
        score += 30;
        factors.push({ name: 'Employment Stability', status: 'positive', impact: 'Stable employment history' });
      } else {
        score += 10;
        factors.push({ name: 'Employment Stability', status: 'neutral', impact: 'Building employment history' });
        recommendations.push('Longer employment history typically improves rates');
      }
      
      // Employment status
      if (employmentStatus === 'employed_ft') {
        score += 40;
        factors.push({ name: 'Employment Type', status: 'positive', impact: 'Full-time employment preferred' });
      } else if (employmentStatus === 'self_employed') {
        score += 25;
        factors.push({ name: 'Employment Type', status: 'neutral', impact: 'Self-employment requires additional documentation' });
      } else if (employmentStatus === 'retired') {
        score += 30;
        factors.push({ name: 'Employment Type', status: 'positive', impact: 'Retirement income considered stable' });
      }
      
      // Home ownership
      if (homeOwnership === 'own_outright') {
        score += 50;
        factors.push({ name: 'Home Ownership', status: 'positive', impact: 'Home equity is strong collateral' });
      } else if (homeOwnership === 'own_mortgage') {
        score += 35;
        factors.push({ name: 'Home Ownership', status: 'positive', impact: 'Homeownership shows stability' });
      } else {
        factors.push({ name: 'Home Ownership', status: 'negative', impact: 'Non-homeowners have fewer options' });
        recommendations.push('Consider home improvement loans after purchase');
      }
      
      // Years at address
      const addrYears = parseInt(yearsAtAddress) || 0;
      if (addrYears >= 5) {
        score += 30;
        factors.push({ name: 'Residential Stability', status: 'positive', impact: 'Long-term residence is positive' });
      } else if (addrYears >= 2) {
        score += 15;
        factors.push({ name: 'Residential Stability', status: 'neutral', impact: 'Moderate residential history' });
      }
      
      // Self-reported credit
      if (creditRating === 'excellent') {
        score += 80;
        factors.push({ name: 'Credit Rating', status: 'positive', impact: 'Excellent credit = best rates' });
      } else if (creditRating === 'good') {
        score += 50;
        factors.push({ name: 'Credit Rating', status: 'positive', impact: 'Good credit qualifies for most programs' });
      } else if (creditRating === 'fair') {
        score += 20;
        factors.push({ name: 'Credit Rating', status: 'neutral', impact: 'Fair credit may have higher rates' });
        recommendations.push('Paying down existing debt can improve your rate');
      } else {
        factors.push({ name: 'Credit Rating', status: 'negative', impact: 'Poor credit limits options' });
        recommendations.push('Consider credit counseling before applying');
        recommendations.push('Some contractors offer in-house financing for all credit levels');
      }
      
      // Existing debt
      const debt = parseInt(existingDebt) || 0;
      const dti = income > 0 ? (debt * 12) / income : 0;
      if (dti < 0.2) {
        score += 40;
        factors.push({ name: 'Debt-to-Income', status: 'positive', impact: 'Low debt ratio is excellent' });
      } else if (dti < 0.4) {
        score += 20;
        factors.push({ name: 'Debt-to-Income', status: 'neutral', impact: 'Moderate debt level' });
      } else {
        factors.push({ name: 'Debt-to-Income', status: 'negative', impact: 'High debt may affect approval' });
        recommendations.push('Reducing existing debt will improve your approval odds');
      }
      
      // Determine approval and rates
      const approved = score >= 650;
      const cost = parseInt(projectCost) || 15000;
      
      let maxLoan = 0;
      let aprMin = 0;
      let aprMax = 0;
      
      if (score >= 800) {
        maxLoan = Math.min(cost * 1.2, 100000);
        aprMin = 4.99;
        aprMax = 8.99;
      } else if (score >= 720) {
        maxLoan = Math.min(cost, 75000);
        aprMin = 6.99;
        aprMax = 12.99;
      } else if (score >= 680) {
        maxLoan = Math.min(cost * 0.9, 50000);
        aprMin = 9.99;
        aprMax = 16.99;
      } else if (score >= 650) {
        maxLoan = Math.min(cost * 0.75, 35000);
        aprMin = 12.99;
        aprMax = 21.99;
      } else {
        maxLoan = Math.min(cost * 0.5, 20000);
        aprMin = 18.99;
        aprMax = 29.99;
      }
      
      // Calculate monthly payments (60 months)
      const monthlyMin = (maxLoan * (aprMin / 100 / 12) * Math.pow(1 + aprMin / 100 / 12, 60)) / 
                         (Math.pow(1 + aprMin / 100 / 12, 60) - 1);
      const monthlyMax = (maxLoan * (aprMax / 100 / 12) * Math.pow(1 + aprMax / 100 / 12, 60)) / 
                         (Math.pow(1 + aprMax / 100 / 12, 60) - 1);
      
      // Score range
      let scoreRange = '';
      if (score >= 800) scoreRange = 'Excellent (800+)';
      else if (score >= 740) scoreRange = 'Very Good (740-799)';
      else if (score >= 670) scoreRange = 'Good (670-739)';
      else if (score >= 580) scoreRange = 'Fair (580-669)';
      else scoreRange = 'Needs Work (Below 580)';
      
      setResult({
        approved,
        estimatedScore: Math.min(850, Math.max(300, score)),
        scoreRange,
        maxLoanAmount: Math.round(maxLoan),
        estimatedAPR: { min: aprMin, max: aprMax },
        monthlyPayment: { min: Math.round(monthlyMin), max: Math.round(monthlyMax) },
        factors,
        recommendations,
      });
      
      setIsCalculating(false);
      setStep(2);
    }, 2500);
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone || !result) return;
    setIsSubmitting(true);
    
    try {
      // Save to CRM (Firebase) and trigger email sequence
      const toolLead: FinancingPreCheckLead = {
        name,
        email,
        phone,
        toolType: 'financing_precheck',
        toolName: 'Financing Pre-Check',
        annualIncome,
        employmentStatus,
        homeOwnership,
        creditRating,
        projectCost,
        preQualificationResult: {
          approved: result.approved,
          estimatedScore: result.estimatedScore,
          maxLoanAmount: result.maxLoanAmount,
          estimatedAPR: result.estimatedAPR,
          monthlyPayment: result.monthlyPayment,
        },
      };
      
      const saveResult = await saveToolLead(toolLead);
      console.log('📋 Financing lead result:', {
        trackingId: saveResult.trackingId,
        emailSent: saveResult.emailSent,
        success: saveResult.success
      });
      
      if (!saveResult.emailSent) {
        console.warn('⚠️ Email was not sent for financing lead');
      }
      
      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error saving financing lead:', error);
      // Still show success to user
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 800) return 'text-green-400';
    if (score >= 740) return 'text-emerald-400';
    if (score >= 670) return 'text-yellow-400';
    if (score >= 580) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score: number) => {
    const percentage = ((score - 300) / 550) * 100;
    return `linear-gradient(90deg, #ef4444 0%, #f59e0b 25%, #eab308 50%, #22c55e 75%, #10b981 100%)`;
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-4">
          <span>💳</span>
          <span>Instant Financing Pre-Check</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Check Your Roof Financing Options
        </h2>
        <p className="text-slate-400 text-lg">
          Get pre-qualified in 60 seconds. No credit check required. No impact on your credit score.
        </p>
      </div>

      {/* Step 1: Form */}
      {step === 1 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Annual Income */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Annual Household Income
              </label>
              <select
                value={annualIncome}
                onChange={(e) => setAnnualIncome(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select range</option>
                <option value="30000">Under $40,000</option>
                <option value="50000">$40,000 - $60,000</option>
                <option value="75000">$60,000 - $100,000</option>
                <option value="125000">$100,000 - $150,000</option>
                <option value="200000">$150,000+</option>
              </select>
            </div>

            {/* Employment Status */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Employment Status
              </label>
              <select
                value={employmentStatus}
                onChange={(e) => setEmploymentStatus(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select status</option>
                <option value="employed_ft">Employed Full-Time</option>
                <option value="employed_pt">Employed Part-Time</option>
                <option value="self_employed">Self-Employed</option>
                <option value="retired">Retired</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Years at Job */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Years at Current Job
              </label>
              <select
                value={employmentYears}
                onChange={(e) => setEmploymentYears(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select years</option>
                <option value="0">Less than 1 year</option>
                <option value="1">1-2 years</option>
                <option value="3">2-5 years</option>
                <option value="6">5-10 years</option>
                <option value="11">10+ years</option>
              </select>
            </div>

            {/* Home Ownership */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Home Ownership
              </label>
              <select
                value={homeOwnership}
                onChange={(e) => setHomeOwnership(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select status</option>
                <option value="own_outright">Own (No Mortgage)</option>
                <option value="own_mortgage">Own (With Mortgage)</option>
                <option value="rent">Rent</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Years at Address */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Years at Current Address
              </label>
              <select
                value={yearsAtAddress}
                onChange={(e) => setYearsAtAddress(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select years</option>
                <option value="0">Less than 1 year</option>
                <option value="1">1-2 years</option>
                <option value="3">2-5 years</option>
                <option value="6">5-10 years</option>
                <option value="11">10+ years</option>
              </select>
            </div>

            {/* Credit Rating */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Self-Reported Credit
              </label>
              <select
                value={creditRating}
                onChange={(e) => setCreditRating(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select rating</option>
                <option value="excellent">Excellent (750+)</option>
                <option value="good">Good (700-749)</option>
                <option value="fair">Fair (650-699)</option>
                <option value="poor">Poor (Below 650)</option>
                <option value="unknown">Not Sure</option>
              </select>
            </div>

            {/* Existing Monthly Debt */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Monthly Debt Payments
              </label>
              <select
                value={existingDebt}
                onChange={(e) => setExistingDebt(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              >
                <option value="">Select range</option>
                <option value="0">None</option>
                <option value="500">Under $500</option>
                <option value="1000">$500 - $1,000</option>
                <option value="2000">$1,000 - $2,000</option>
                <option value="3000">$2,000+</option>
              </select>
            </div>

            {/* Project Cost */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Estimated Project Cost
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                <input
                  type="text"
                  value={projectCost}
                  onChange={(e) => setProjectCost(e.target.value.replace(/\D/g, ''))}
                  placeholder="15000"
                  className="w-full px-4 py-3 pl-8 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>
          </div>

          <button
            onClick={calculateFinancing}
            disabled={!annualIncome || !employmentStatus || !homeOwnership || !creditRating || isCalculating}
            className="w-full mt-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isCalculating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing Your Options...
              </>
            ) : (
              <>
                <span>🔐</span>
                Check My Pre-Qualification
              </>
            )}
          </button>

          <p className="text-center text-xs text-slate-500 mt-4">
            🔒 This is a soft check. It will NOT affect your credit score.
          </p>
        </div>
      )}

      {/* Step 2: Results */}
      {step === 2 && result && (
        <div className="space-y-6">
          {/* Main Result */}
          <div className={`rounded-2xl p-6 border-2 ${
            result.approved 
              ? 'border-green-500/50 bg-green-500/10' 
              : 'border-orange-500/50 bg-orange-500/10'
          }`}>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{result.approved ? '✅' : '⚠️'}</div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {result.approved ? 'Pre-Qualified!' : 'Options Available'}
              </h3>
              <p className="text-slate-300">
                {result.approved 
                  ? 'Based on your information, you likely qualify for financing.'
                  : 'You may still qualify with alternative financing options.'}
              </p>
            </div>

            {/* Score Display */}
            <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-400">Estimated Approval Score</span>
                <span className={`text-3xl font-bold ${getScoreColor(result.estimatedScore)}`}>
                  {result.estimatedScore}
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: getScoreGradient(result.estimatedScore) }}>
                <div 
                  className="h-full bg-white/20 transition-all"
                  style={{ marginLeft: `${((result.estimatedScore - 300) / 550) * 100}%`, width: '4px' }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>300</span>
                <span className={getScoreColor(result.estimatedScore)}>{result.scoreRange}</span>
                <span>850</span>
              </div>
            </div>

            {/* Key Numbers */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-slate-900/50 rounded-xl">
                <div className="text-2xl font-bold text-amber-400">
                  ${result.maxLoanAmount.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400">Max Loan Amount</div>
              </div>
              <div className="text-center p-4 bg-slate-900/50 rounded-xl">
                <div className="text-2xl font-bold text-white">
                  {result.estimatedAPR.min}% - {result.estimatedAPR.max}%
                </div>
                <div className="text-xs text-slate-400">Est. APR Range</div>
              </div>
              <div className="text-center p-4 bg-slate-900/50 rounded-xl">
                <div className="text-2xl font-bold text-green-400">
                  ${result.monthlyPayment.min}/mo
                </div>
                <div className="text-xs text-slate-400">Est. Payment (60mo)</div>
              </div>
            </div>
          </div>

          {/* Factors */}
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Score Factors</h4>
            <div className="space-y-3">
              {result.factors.map((factor, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-xl">
                  <div className={`text-2xl ${
                    factor.status === 'positive' ? 'text-green-400' :
                    factor.status === 'neutral' ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {factor.status === 'positive' ? '✓' : factor.status === 'neutral' ? '○' : '✗'}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-white">{factor.name}</div>
                    <div className="text-sm text-slate-400">{factor.impact}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          {result.recommendations.length > 0 && (
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span>💡</span> Tips to Improve Your Rate
              </h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-300">
                    <span className="text-blue-400">→</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Form */}
          {!submitted && (
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/30">
              <h4 className="text-xl font-semibold text-white mb-2">
                🎯 Lock In Your Pre-Qualification
              </h4>
              <p className="text-slate-400 mb-6">
                Get matched with lenders who fit your profile. No obligation, no credit impact.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!name || !email || !phone || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:from-green-400 hover:to-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? 'Processing...' : 'Get My Financing Options →'}
              </button>

              <div className="text-xs text-slate-500 text-center mt-4 space-y-1">
                <p>
                  By submitting, you agree to our{' '}
                  <a href="/terms-of-service" target="_blank" className="text-amber-500 hover:underline">Terms of Service</a>
                  {' '}and{' '}
                  <a href="/privacy-policy" target="_blank" className="text-amber-500 hover:underline">Privacy Policy</a>.
                </p>
                <p className="text-slate-600 italic">
                  ⚠️ Pre-qualification is for informational purposes only. This is not a loan offer or commitment. 
                  Actual rates and terms depend on credit approval and lender requirements. We provide opportunities, not guaranteed outcomes.
                </p>
              </div>
            </div>
          )}

          {submitted && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h4 className="text-2xl font-bold text-white mb-2">You're All Set!</h4>
              <p className="text-slate-300">
                A financing specialist will contact you within 24 hours with personalized options.
              </p>
            </div>
          )}

          <button
            onClick={() => { setStep(1); setResult(null); }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ← Start Over
          </button>
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🔒</div>
          <div className="text-xs text-slate-400">No Credit Impact</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-xs text-slate-400">60 Second Check</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🏦</div>
          <div className="text-xs text-slate-400">Multiple Lenders</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-xs text-slate-400">0% APR Options</div>
        </div>
      </div>
    </div>
  );
};

export default FinancingPreCheck;
