import React, { useState } from 'react';
import { saveToolLead } from '../services/toolLeadService';

interface MaintenanceData {
  poolSize: string;
  currentMethod: string;
  monthlySpending: number;
  hasHeater: boolean;
  hasAutomation: boolean;
}

interface SavingsResult {
  currentAnnualCost: number;
  optimizedAnnualCost: number;
  annualSavings: number;
  fiveYearSavings: number;
  recommendations: {
    title: string;
    description: string;
    savings: number;
    investment: number;
    payback: string;
    icon: string;
  }[];
}

const POOL_SIZES = [
  { id: 'small', label: 'Small (up to 10,000 gal)', gallons: 8000, icon: '🏊' },
  { id: 'medium', label: 'Medium (10,000 - 20,000 gal)', gallons: 15000, icon: '🏊‍♂️' },
  { id: 'large', label: 'Large (20,000 - 40,000 gal)', gallons: 30000, icon: '🌊' },
  { id: 'xlarge', label: 'Extra Large (40,000+ gal)', gallons: 50000, icon: '🏝️' },
];

const SANITATION_METHODS = [
  { id: 'chlorine', label: 'Traditional Chlorine', costMultiplier: 1.0, icon: '🧪' },
  { id: 'salt', label: 'Salt Water System', costMultiplier: 0.6, icon: '🧂' },
  { id: 'mineral', label: 'Mineral System', costMultiplier: 0.75, icon: '💎' },
  { id: 'ozone', label: 'Ozone/UV System', costMultiplier: 0.5, icon: '☀️' },
];

const MaintenanceSavingsCalculator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<MaintenanceData>({
    poolSize: '',
    currentMethod: '',
    monthlySpending: 200,
    hasHeater: false,
    hasAutomation: false,
  });
  const [result, setResult] = useState<SavingsResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const calculateSavings = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const poolSize = POOL_SIZES.find(s => s.id === data.poolSize)!;
      const currentMethod = SANITATION_METHODS.find(m => m.id === data.currentMethod)!;
      
      // Current annual costs
      const currentAnnualCost = data.monthlySpending * 12;
      
      // Generate recommendations
      const recommendations: SavingsResult['recommendations'] = [];
      
      // Salt system upgrade (if using chlorine)
      if (data.currentMethod === 'chlorine') {
        const chemicalSavings = Math.round(data.monthlySpending * 0.4 * 12);
        recommendations.push({
          title: 'Upgrade to Salt Chlorine System',
          description: 'Reduce chemical costs by up to 50% and enjoy softer water.',
          savings: chemicalSavings,
          investment: 2500,
          payback: `${Math.round(2500 / chemicalSavings * 12)} months`,
          icon: '🧂',
        });
      }
      
      // Variable speed pump
      const pumpSavings = Math.round(poolSize.gallons * 0.0015 * 12);
      recommendations.push({
        title: 'Variable Speed Pool Pump',
        description: 'Cut energy costs by up to 80% compared to single-speed pumps.',
        savings: pumpSavings,
        investment: 1800,
        payback: `${Math.round(1800 / pumpSavings * 12)} months`,
        icon: '⚡',
      });
      
      // Solar heating (if they have a heater)
      if (data.hasHeater) {
        const heatingSavings = Math.round(data.monthlySpending * 0.25 * 12);
        recommendations.push({
          title: 'Solar Pool Heating',
          description: 'Use free energy from the sun to heat your pool year-round.',
          savings: heatingSavings,
          investment: 4500,
          payback: `${Math.round(4500 / heatingSavings * 12)} months`,
          icon: '☀️',
        });
      }
      
      // Pool cover
      const coverSavings = Math.round(data.monthlySpending * 0.15 * 12);
      recommendations.push({
        title: 'Automatic Pool Cover',
        description: 'Reduce evaporation, chemical loss, and debris. Keep heat in.',
        savings: coverSavings,
        investment: 12000,
        payback: `${Math.round(12000 / coverSavings * 12)} months`,
        icon: '🎯',
      });
      
      // Smart automation (if they don't have it)
      if (!data.hasAutomation) {
        const automationSavings = Math.round(data.monthlySpending * 0.2 * 12);
        recommendations.push({
          title: 'Smart Pool Automation',
          description: 'Control everything from your phone. Optimize schedules automatically.',
          savings: automationSavings,
          investment: 3000,
          payback: `${Math.round(3000 / automationSavings * 12)} months`,
          icon: '📱',
        });
      }
      
      // LED lighting upgrade
      recommendations.push({
        title: 'LED Pool Lighting',
        description: 'Use 80% less energy than traditional lights with longer lifespan.',
        savings: 150,
        investment: 800,
        payback: '64 months',
        icon: '💡',
      });
      
      // Calculate totals
      const totalAnnualSavings = recommendations.reduce((sum, r) => sum + r.savings, 0);
      const optimizedAnnualCost = Math.max(currentAnnualCost - totalAnnualSavings, currentAnnualCost * 0.4);
      const actualSavings = currentAnnualCost - optimizedAnnualCost;
      
      setResult({
        currentAnnualCost,
        optimizedAnnualCost: Math.round(optimizedAnnualCost),
        annualSavings: Math.round(actualSavings),
        fiveYearSavings: Math.round(actualSavings * 5),
        recommendations: recommendations.slice(0, 5), // Top 5 recommendations
      });
      
      setIsCalculating(false);
      setStep(3);
    }, 1500);
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone) return;
    setIsSubmitting(true);
    
    try {
      const poolSize = POOL_SIZES.find(s => s.id === data.poolSize);
      const currentMethod = SANITATION_METHODS.find(m => m.id === data.currentMethod);
      
      await saveToolLead({
        name,
        email,
        phone,
        toolType: 'maintenance_savings' as any,
        toolName: 'Pool Maintenance Savings Calculator',
        poolSize: poolSize?.label || data.poolSize,
        poolGallons: poolSize?.gallons || 0,
        currentSanitationMethod: currentMethod?.label || data.currentMethod,
        monthlySpending: data.monthlySpending,
        hasHeater: data.hasHeater,
        hasAutomation: data.hasAutomation,
        currentAnnualCost: result?.currentAnnualCost || 0,
        projectedSavings: result?.annualSavings || 0,
        fiveYearSavings: result?.fiveYearSavings || 0,
        topRecommendations: result?.recommendations.map(r => r.title) || [],
      } as any).then(result => {
        console.log('📋 Savings Calculator lead result:', {
          trackingId: result.trackingId,
          emailSent: result.emailSent,
          success: result.success
        });
        if (!result.emailSent) {
          console.warn('⚠️ Email was not sent for Savings Calculator lead');
        }
      });
      
      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error saving Savings Calculator lead:', error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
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
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-4">
          <span>💰</span>
          <span>Savings Calculator</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          How Much Can You Save on Pool Maintenance?
        </h2>
        <p className="text-slate-400 text-lg">
          Discover ways to cut your pool costs by up to 50%.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {['Pool Info', 'Spending', 'Results'].map((label, idx) => (
            <div key={label} className={`flex items-center ${idx < 2 ? 'flex-1' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step > idx + 1 ? 'bg-emerald-500 text-slate-900' :
                step === idx + 1 ? 'bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400' :
                'bg-slate-700 text-slate-400'
              }`}>
                {step > idx + 1 ? '✓' : idx + 1}
              </div>
              {idx < 2 && (
                <div className={`flex-1 h-1 mx-2 rounded ${step > idx + 1 ? 'bg-emerald-500' : 'bg-slate-700'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Pool Info */}
      {step === 1 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-6">Tell us about your pool</h3>
          
          <div className="mb-6">
            <label className="block text-slate-300 mb-3">Pool Size</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {POOL_SIZES.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setData({ ...data, poolSize: size.id })}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    data.poolSize === size.id
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{size.icon}</span>
                    <div>
                      <div className={`font-medium ${data.poolSize === size.id ? 'text-emerald-400' : 'text-white'}`}>
                        {size.label}
                      </div>
                      <div className="text-xs text-slate-400">{size.gallons.toLocaleString()} gallons</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-slate-300 mb-3">Current Sanitation Method</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SANITATION_METHODS.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setData({ ...data, currentMethod: method.id })}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    data.currentMethod === method.id
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <span className="text-2xl">{method.icon}</span>
                  <div className={`text-sm font-medium mt-1 ${data.currentMethod === method.id ? 'text-emerald-400' : 'text-white'}`}>
                    {method.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!data.poolSize || !data.currentMethod}
            className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:from-emerald-400 hover:to-teal-400 transition-all"
          >
            Continue →
          </button>
        </div>
      )}

      {/* Step 2: Spending */}
      {step === 2 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-6">Your current spending</h3>
          
          <div className="mb-8">
            <label className="block text-slate-300 mb-3">
              Monthly pool maintenance spending (chemicals, energy, service)
            </label>
            <div className="flex items-center gap-4">
              <span className="text-2xl text-emerald-400">$</span>
              <input
                type="number"
                value={data.monthlySpending}
                onChange={(e) => setData({ ...data, monthlySpending: parseInt(e.target.value) || 0 })}
                className="flex-1 px-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl text-white text-2xl font-bold focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
              <span className="text-xl text-slate-400">/month</span>
            </div>
            <input
              type="range"
              min="50"
              max="800"
              step="10"
              value={data.monthlySpending}
              onChange={(e) => setData({ ...data, monthlySpending: parseInt(e.target.value) })}
              className="w-full mt-4 accent-emerald-500"
            />
            <div className="flex justify-between text-sm text-slate-400 mt-1">
              <span>$50</span>
              <span>$800+</span>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-slate-300 mb-3">Current equipment</label>
            <div className="space-y-3">
              <button
                onClick={() => setData({ ...data, hasHeater: !data.hasHeater })}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                  data.hasHeater
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                  data.hasHeater ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600'
                }`}>
                  {data.hasHeater && <span className="text-white text-sm">✓</span>}
                </div>
                <span className="text-xl">🔥</span>
                <div className="text-left">
                  <div className={`font-medium ${data.hasHeater ? 'text-emerald-400' : 'text-white'}`}>
                    Pool Heater
                  </div>
                  <div className="text-sm text-slate-400">Gas, electric, or heat pump</div>
                </div>
              </button>
              
              <button
                onClick={() => setData({ ...data, hasAutomation: !data.hasAutomation })}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                  data.hasAutomation
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                  data.hasAutomation ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600'
                }`}>
                  {data.hasAutomation && <span className="text-white text-sm">✓</span>}
                </div>
                <span className="text-xl">📱</span>
                <div className="text-left">
                  <div className={`font-medium ${data.hasAutomation ? 'text-emerald-400' : 'text-white'}`}>
                    Smart Automation System
                  </div>
                  <div className="text-sm text-slate-400">Control pumps, lights, temperature</div>
                </div>
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-4 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all"
            >
              ← Back
            </button>
            <button
              onClick={calculateSavings}
              disabled={isCalculating}
              className="flex-1 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:from-emerald-400 hover:to-teal-400 transition-all"
            >
              {isCalculating ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Calculating Savings...
                </span>
              ) : (
                'Calculate My Savings →'
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === 3 && result && (
        <div className="space-y-6">
          {/* Savings Summary */}
          <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl p-6 md:p-8 border border-emerald-500/30">
            <div className="text-center mb-6">
              <p className="text-slate-400 mb-2">Your Potential Annual Savings</p>
              <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 mb-2">
                {formatCurrency(result.annualSavings)}
              </div>
              <p className="text-emerald-400 text-lg">
                That's {formatCurrency(result.fiveYearSavings)} over 5 years!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 rounded-xl p-4 text-center">
                <p className="text-slate-400 text-sm">Current Annual Cost</p>
                <p className="text-2xl font-bold text-red-400">{formatCurrency(result.currentAnnualCost)}</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 text-center">
                <p className="text-slate-400 text-sm">Optimized Annual Cost</p>
                <p className="text-2xl font-bold text-emerald-400">{formatCurrency(result.optimizedAnnualCost)}</p>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span>💡</span> Recommended Upgrades
            </h4>
            
            <div className="space-y-4">
              {result.recommendations.map((rec, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-900/50 rounded-xl p-4 border border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{rec.icon}</div>
                    <div className="flex-1">
                      <h5 className="text-white font-semibold mb-1">{rec.title}</h5>
                      <p className="text-slate-400 text-sm mb-3">{rec.description}</p>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-emerald-500/10 rounded-lg p-2 text-center">
                          <div className="text-xs text-slate-400">Annual Savings</div>
                          <div className="text-emerald-400 font-bold">{formatCurrency(rec.savings)}</div>
                        </div>
                        <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                          <div className="text-xs text-slate-400">Investment</div>
                          <div className="text-white font-bold">{formatCurrency(rec.investment)}</div>
                        </div>
                        <div className="bg-cyan-500/10 rounded-lg p-2 text-center">
                          <div className="text-xs text-slate-400">Payback</div>
                          <div className="text-cyan-400 font-bold">{rec.payback}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          {!showContactForm && !submitted && (
            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-6 border border-emerald-500/30">
              <h4 className="text-xl font-semibold text-white mb-2">
                🎯 Get Expert Help Implementing These Savings
              </h4>
              <p className="text-slate-400 mb-4">
                Connect with pool professionals who can help you upgrade and save.
              </p>
              <button
                onClick={() => setShowContactForm(true)}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-400 hover:to-teal-400 transition-all"
              >
                Get Free Consultation →
              </button>
            </div>
          )}

          {/* Contact Form */}
          {showContactForm && !submitted && (
            <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
              <h4 className="text-xl font-semibold text-white mb-4">
                Get Your Personalized Savings Plan
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email *"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone *"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!name || !email || !phone || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? 'Sending...' : 'Send My Savings Report →'}
              </button>

              <div className="text-xs text-slate-500 text-center mt-4">
                By submitting, you agree to our{' '}
                <a href="/terms-of-service" target="_blank" className="text-emerald-500 hover:underline">Terms</a>
                {' '}and{' '}
                <a href="/privacy-policy" target="_blank" className="text-emerald-500 hover:underline">Privacy Policy</a>.
              </div>
            </div>
          )}

          {/* Success */}
          {submitted && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h4 className="text-2xl font-bold text-white mb-2">Report Sent!</h4>
              <p className="text-slate-300">
                A pool efficiency expert will contact you soon with personalized recommendations.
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
          <div className="text-2xl mb-1">💰</div>
          <div className="text-xs text-slate-400">Real Savings</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🔧</div>
          <div className="text-xs text-slate-400">Expert Tips</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-xs text-slate-400">Instant Analysis</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">📊</div>
          <div className="text-xs text-slate-400">ROI Calculations</div>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceSavingsCalculator;
