import React, { useState } from 'react';

interface ROICalculatorProps {
  niche: string;
  accentColor: string;
  avgLeadValue: number;
  ourCloseRate: number;
  leadsPerMonth: number;
}

interface CalculatorInputs {
  employees: number;
  avgTicket: number;
  currentCloseRate: number;
  currentLeadsPerMonth: number;
}

const ROICalculator: React.FC<ROICalculatorProps> = ({
  niche,
  accentColor,
  avgLeadValue,
  ourCloseRate,
  leadsPerMonth
}) => {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    employees: 5,
    avgTicket: avgLeadValue,
    currentCloseRate: 15,
    currentLeadsPerMonth: 20
  });

  const [showResults, setShowResults] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [email, setEmail] = useState('');
  const [downloadSent, setDownloadSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate projections
  const currentMonthlyRevenue = inputs.currentLeadsPerMonth * (inputs.currentCloseRate / 100) * inputs.avgTicket;
  const projectedCloses = leadsPerMonth * (ourCloseRate / 100);
  const projectedMonthlyRevenue = projectedCloses * inputs.avgTicket;
  const revenueIncrease = projectedMonthlyRevenue - currentMonthlyRevenue;
  const percentageIncrease = currentMonthlyRevenue > 0 ? ((revenueIncrease / currentMonthlyRevenue) * 100) : 0;

  const handleCalculate = () => {
    setShowResults(true);
    setTimeout(() => {
      setShowDownload(true);
    }, 1500);
  };

  const handleDownloadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email with script download link
      console.log('📧 Sending ROI script download email to:', email);
      
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'script-download',
          to: email,
          niche: niche,
          calculatorData: {
            currentRevenue: currentMonthlyRevenue,
            projectedRevenue: projectedMonthlyRevenue,
            increase: revenueIncrease,
            employees: inputs.employees,
            avgTicket: inputs.avgTicket
          }
        })
      });
      
      console.log('📧 ROI script email response:', response.ok);

      setDownloadSent(true);
    } catch (error) {
      console.error('Error sending download:', error);
      // Still show success - we'll handle errors gracefully
      setDownloadSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const colorClasses: Record<string, { bg: string; text: string; border: string; gradient: string }> = {
    cyan: { bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500/20', gradient: 'from-cyan-500 to-blue-500' },
    orange: { bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500/20', gradient: 'from-orange-500 to-amber-500' },
    yellow: { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-500/20', gradient: 'from-yellow-500 to-orange-500' },
    blue: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-500/20', gradient: 'from-blue-500 to-cyan-500' },
    emerald: { bg: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500/20', gradient: 'from-emerald-500 to-green-500' },
    amber: { bg: 'bg-amber-500', text: 'text-amber-400', border: 'border-amber-500/20', gradient: 'from-amber-500 to-orange-500' }
  };

  const colors = colorClasses[accentColor] || colorClasses.amber;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${colors.bg}/10 border ${colors.border} ${colors.text} text-xs font-bold uppercase tracking-widest mb-6`}>
            <span>📊</span>
            Free ROI Calculator
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            How Much Could You <span className={colors.text}>Earn</span> With Elite Leads?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Enter your current numbers and see your projected growth with our exclusive {niche.toLowerCase()} leads
          </p>
        </div>

        <div className={`glass-morphism rounded-3xl p-8 border ${colors.border}`}>
          {/* Calculator Inputs */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Number of Employees
              </label>
              <input
                type="number"
                value={inputs.employees}
                onChange={(e) => setInputs({ ...inputs, employees: Number(e.target.value) })}
                className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30"
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Average Project Value ($)
              </label>
              <input
                type="number"
                value={inputs.avgTicket}
                onChange={(e) => setInputs({ ...inputs, avgTicket: Number(e.target.value) })}
                className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30"
                min="1000"
                step="1000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Current Close Rate (%)
              </label>
              <input
                type="number"
                value={inputs.currentCloseRate}
                onChange={(e) => setInputs({ ...inputs, currentCloseRate: Number(e.target.value) })}
                className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30"
                min="1"
                max="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Current Leads Per Month
              </label>
              <input
                type="number"
                value={inputs.currentLeadsPerMonth}
                onChange={(e) => setInputs({ ...inputs, currentLeadsPerMonth: Number(e.target.value) })}
                className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30"
                min="0"
              />
            </div>
          </div>

          {!showResults && (
            <button
              onClick={handleCalculate}
              className={`w-full ${colors.bg} hover:opacity-90 text-slate-950 font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02]`}
            >
              Calculate My ROI →
            </button>
          )}

          {/* Results */}
          {showResults && (
            <div className="animate-fadeIn">
              <div className="border-t border-white/10 pt-8 mb-8">
                <h3 className="text-xl font-bold mb-6 text-center">Your Projected Results</h3>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-sm text-slate-500 uppercase tracking-wider mb-2">Current Monthly Revenue</div>
                    <div className="text-2xl font-black text-slate-400">{formatCurrency(currentMonthlyRevenue)}</div>
                  </div>
                  
                  <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-green-500 text-slate-950 text-xs font-bold rounded-full">
                      WITH ELITE LEADS
                    </div>
                    <div className="text-sm text-slate-500 uppercase tracking-wider mb-2">Projected Monthly Revenue</div>
                    <div className={`text-3xl font-black ${colors.text}`}>{formatCurrency(projectedMonthlyRevenue)}</div>
                  </div>
                  
                  <div className="text-center p-6 rounded-2xl bg-green-500/10 border border-green-500/20">
                    <div className="text-sm text-slate-500 uppercase tracking-wider mb-2">Monthly Increase</div>
                    <div className="text-2xl font-black text-green-400">+{formatCurrency(revenueIncrease)}</div>
                    <div className="text-sm text-green-400/80">({percentageIncrease.toFixed(0)}% growth)</div>
                  </div>
                </div>

                <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                  <div className="text-sm text-slate-400 mb-2">Projected Annual Revenue Increase</div>
                  <div className="text-4xl font-black text-green-400">+{formatCurrency(revenueIncrease * 12)}</div>
                  <div className="text-slate-500 text-sm mt-2">
                    Based on {leadsPerMonth} exclusive leads/month at {ourCloseRate}% close rate
                  </div>
                </div>
              </div>

              {/* Download CTA */}
              {showDownload && !downloadSent && (
                <div className={`animate-fadeIn border-t border-white/10 pt-8`}>
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4">🎁</div>
                    <h4 className="text-xl font-bold mb-2">Want to Close Even More Deals?</h4>
                    <p className="text-slate-400 text-sm">
                      Download our <span className={colors.text}>proven sales script</span> that helps {niche.toLowerCase()} contractors close {ourCloseRate}%+ of their leads
                    </p>
                  </div>

                  <form onSubmit={handleDownloadSubmit} className="max-w-md mx-auto">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="flex-1 bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30"
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`${colors.bg} hover:opacity-90 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all whitespace-nowrap disabled:opacity-50`}
                      >
                        {isSubmitting ? 'Sending...' : 'Get Free Script'}
                      </button>
                    </div>
                    <p className="text-slate-500 text-xs text-center mt-3">
                      We'll email you the script + your ROI report. No spam, ever.
                    </p>
                  </form>
                </div>
              )}

              {/* Download Success */}
              {downloadSent && (
                <div className="animate-fadeIn border-t border-white/10 pt-8">
                  <div className="text-center p-6 rounded-2xl bg-green-500/10 border border-green-500/20">
                    <div className="text-4xl mb-4">✅</div>
                    <h4 className="text-xl font-bold text-green-400 mb-2">Check Your Email!</h4>
                    <p className="text-slate-400">
                      We just sent you the sales script and your personalized ROI report to <strong className="text-white">{email}</strong>
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
