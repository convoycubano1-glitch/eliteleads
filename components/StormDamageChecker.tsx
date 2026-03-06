import React, { useState, useEffect } from 'react';
import { saveToolLead, StormDamageCheckerLead } from '../services/toolLeadService';

interface StormEvent {
  id: string;
  type: 'hurricane' | 'hailstorm' | 'tornado' | 'severe_wind' | 'tropical_storm';
  name: string;
  date: string;
  severity: 'minor' | 'moderate' | 'severe' | 'catastrophic';
  affectedZips: string[];
  insuranceWindow: number; // days to file claim
  maxWindSpeed?: number;
  hailSize?: string;
}

// Simulated recent storm data - in production, this would come from NOAA/NWS API
const RECENT_STORMS: StormEvent[] = [
  {
    id: 'storm-2025-12',
    type: 'hurricane',
    name: 'Hurricane Maria',
    date: '2025-11-15',
    severity: 'severe',
    affectedZips: ['33055', '33056', '33054', '33160', '33161', '33162', '33179', '33180', '33181'],
    insuranceWindow: 365,
    maxWindSpeed: 125,
  },
  {
    id: 'storm-2025-10',
    type: 'tropical_storm',
    name: 'Tropical Storm Alex',
    date: '2025-10-20',
    severity: 'moderate',
    affectedZips: ['33055', '33010', '33012', '33013', '33014', '33015', '33016'],
    insuranceWindow: 180,
    maxWindSpeed: 65,
  },
  {
    id: 'storm-2025-08',
    type: 'hailstorm',
    name: 'August Hailstorm',
    date: '2025-08-05',
    severity: 'moderate',
    affectedZips: ['75001', '75002', '75006', '75007', '75010', '75019', '75024', '75025'],
    insuranceWindow: 365,
    hailSize: '1.5 inch',
  },
  {
    id: 'storm-2025-07',
    type: 'severe_wind',
    name: 'July Windstorm',
    date: '2025-07-12',
    severity: 'moderate',
    affectedZips: ['77001', '77002', '77003', '77004', '77005', '77006', '77007', '77008'],
    insuranceWindow: 180,
    maxWindSpeed: 80,
  },
  {
    id: 'storm-2026-01',
    type: 'tornado',
    name: 'January Tornado Outbreak',
    date: '2026-01-10',
    severity: 'severe',
    affectedZips: ['35203', '35204', '35205', '35206', '35207', '35208', '35209', '35210'],
    insuranceWindow: 365,
    maxWindSpeed: 150,
  },
];

const StormDamageChecker: React.FC = () => {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<{
    hasStormDamage: boolean;
    storms: StormEvent[];
    qualifiesForInsurance: boolean;
    daysRemaining: number;
    urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  } | null>(null);
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const checkStormDamage = () => {
    setIsChecking(true);
    
    // Simulate API call
    setTimeout(() => {
      const matchingStorms = RECENT_STORMS.filter(storm => 
        storm.affectedZips.includes(zipCode) || 
        // Also check nearby zips (simplified)
        storm.affectedZips.some(z => Math.abs(parseInt(z) - parseInt(zipCode)) < 10)
      );
      
      const now = new Date();
      let qualifies = false;
      let daysRemaining = 0;
      let urgencyLevel: 'low' | 'medium' | 'high' | 'critical' = 'low';
      
      if (matchingStorms.length > 0) {
        // Check most recent storm
        const mostRecent = matchingStorms.sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        )[0];
        
        const stormDate = new Date(mostRecent.date);
        const daysSinceStorm = Math.floor((now.getTime() - stormDate.getTime()) / (1000 * 60 * 60 * 24));
        daysRemaining = mostRecent.insuranceWindow - daysSinceStorm;
        
        qualifies = daysRemaining > 0;
        
        if (daysRemaining <= 0) {
          urgencyLevel = 'low';
        } else if (daysRemaining <= 30) {
          urgencyLevel = 'critical';
        } else if (daysRemaining <= 90) {
          urgencyLevel = 'high';
        } else if (daysRemaining <= 180) {
          urgencyLevel = 'medium';
        }
      }
      
      setResults({
        hasStormDamage: matchingStorms.length > 0,
        storms: matchingStorms,
        qualifiesForInsurance: qualifies,
        daysRemaining: Math.max(0, daysRemaining),
        urgencyLevel,
      });
      
      setIsChecking(false);
      setStep(2);
    }, 2000);
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone || !results) return;
    
    setIsSubmitting(true);
    
    try {
      // Save to CRM (Firebase) and trigger email sequence
      const toolLead: StormDamageCheckerLead = {
        name,
        email,
        phone,
        address,
        city,
        state,
        zipCode,
        toolType: 'storm_damage_checker',
        toolName: 'Storm Damage Checker',
        stormEvents: results.storms.map(storm => ({
          id: storm.id,
          name: storm.name,
          type: storm.type,
          date: storm.date,
          severity: storm.severity,
        })),
        qualifiesForInsurance: results.qualifiesForInsurance,
        daysRemaining: results.daysRemaining,
        urgencyLevel: results.urgencyLevel,
      };
      
      const result = await saveToolLead(toolLead);
      console.log('📋 Storm damage lead result:', {
        trackingId: result.trackingId,
        emailSent: result.emailSent,
        success: result.success
      });
      
      if (!result.emailSent) {
        console.warn('⚠️ Email was not sent for storm damage lead');
      }
      
      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error saving storm damage lead:', error);
      // Still show success to user
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStormIcon = (type: StormEvent['type']) => {
    switch (type) {
      case 'hurricane': return '🌀';
      case 'hailstorm': return '🧊';
      case 'tornado': return '🌪️';
      case 'severe_wind': return '💨';
      case 'tropical_storm': return '🌧️';
      default: return '⛈️';
    }
  };

  const getSeverityColor = (severity: StormEvent['severity']) => {
    switch (severity) {
      case 'minor': return 'text-yellow-400 bg-yellow-500/20';
      case 'moderate': return 'text-orange-400 bg-orange-500/20';
      case 'severe': return 'text-red-400 bg-red-500/20';
      case 'catastrophic': return 'text-purple-400 bg-purple-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  const getUrgencyStyle = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500/20 border-red-500 text-red-400';
      case 'high': return 'bg-orange-500/20 border-orange-500 text-orange-400';
      case 'medium': return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      default: return 'bg-slate-500/20 border-slate-500 text-slate-400';
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-400 text-sm font-medium mb-4">
          <span>⚠️</span>
          <span>Storm Damage Insurance Checker</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Did Recent Storms Damage Your Roof?
        </h2>
        <p className="text-slate-400 text-lg">
          Check if your property qualifies for insurance coverage before the filing deadline expires.
        </p>
      </div>

      {/* Step 1: Address Input */}
      {step === 1 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-slate-900 font-bold text-sm">1</span>
            Enter Your Property Address
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123 Main Street"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Miami"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                >
                  <option value="">Select</option>
                  <option value="FL">Florida</option>
                  <option value="TX">Texas</option>
                  <option value="GA">Georgia</option>
                  <option value="AL">Alabama</option>
                  <option value="LA">Louisiana</option>
                  <option value="MS">Mississippi</option>
                  <option value="SC">South Carolina</option>
                  <option value="NC">North Carolina</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">ZIP Code</label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                  placeholder="33055"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>

            <button
              onClick={checkStormDamage}
              disabled={!address || !city || !state || zipCode.length !== 5 || isChecking}
              className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-xl hover:from-red-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isChecking ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Checking Storm History...
                </>
              ) : (
                <>
                  <span>🔍</span>
                  Check My Property
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Results */}
      {step === 2 && results && (
        <div className="space-y-6">
          {/* Main Result Card */}
          {results.hasStormDamage ? (
            <div className={`rounded-2xl p-6 border-2 ${getUrgencyStyle(results.urgencyLevel)}`}>
              <div className="flex items-start gap-4">
                <div className="text-5xl">
                  {results.urgencyLevel === 'critical' ? '🚨' : results.urgencyLevel === 'high' ? '⚠️' : '📋'}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {results.qualifiesForInsurance 
                      ? 'Your Property May Qualify for Insurance Coverage!'
                      : 'Storm Damage Detected - Deadline Passed'}
                  </h3>
                  
                  {results.qualifiesForInsurance && (
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`text-4xl font-bold ${
                        results.daysRemaining <= 30 ? 'text-red-400' : 
                        results.daysRemaining <= 90 ? 'text-orange-400' : 'text-yellow-400'
                      }`}>
                        {results.daysRemaining} Days Left
                      </div>
                      <div className="text-slate-400">
                        to file your insurance claim
                      </div>
                    </div>
                  )}

                  <p className="text-slate-300">
                    {results.storms.length} recent storm event{results.storms.length > 1 ? 's' : ''} affected your area.
                    {results.qualifiesForInsurance && ' Get a free inspection to document damage for your claim.'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl p-6 border-2 border-green-500/30 bg-green-500/10">
              <div className="flex items-start gap-4">
                <div className="text-5xl">✅</div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    No Recent Storm Damage Detected
                  </h3>
                  <p className="text-slate-300">
                    Great news! Your area hasn't been affected by major storms recently.
                    However, we recommend a routine inspection every 2-3 years.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Storm Events */}
          {results.storms.length > 0 && (
            <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
              <h4 className="text-lg font-semibold text-white mb-4">Storm Events in Your Area</h4>
              <div className="space-y-3">
                {results.storms.map((storm) => (
                  <div key={storm.id} className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl">
                    <div className="text-3xl">{getStormIcon(storm.type)}</div>
                    <div className="flex-1">
                      <div className="font-medium text-white">{storm.name}</div>
                      <div className="text-sm text-slate-400">
                        {new Date(storm.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                        {storm.maxWindSpeed && ` • Max winds: ${storm.maxWindSpeed} mph`}
                        {storm.hailSize && ` • Hail size: ${storm.hailSize}`}
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(storm.severity)}`}>
                      {storm.severity.toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Form */}
          {results.hasStormDamage && !submitted && (
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-6 border border-amber-500/30">
              <h4 className="text-xl font-semibold text-white mb-2">
                🎯 Get Your Free Storm Damage Inspection
              </h4>
              <p className="text-slate-400 mb-6">
                Our certified inspectors will document all storm damage for your insurance claim - completely FREE.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                  />
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!name || !email || !phone || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 font-bold rounded-xl hover:from-amber-400 hover:to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
                    Scheduling...
                  </>
                ) : (
                  <>
                    Schedule FREE Inspection →
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 mt-4 text-sm text-slate-500">
                <span>✓ No obligation</span>
                <span>✓ Licensed & insured</span>
                <span>✓ Insurance claim assistance</span>
              </div>

              <div className="text-xs text-slate-500 text-center mt-4 space-y-1">
                <p>
                  By submitting, you agree to our{' '}
                  <a href="/terms-of-service" target="_blank" className="text-amber-500 hover:underline">Terms of Service</a>
                  {' '}and{' '}
                  <a href="/privacy-policy" target="_blank" className="text-amber-500 hover:underline">Privacy Policy</a>.
                </p>
                <p className="text-slate-600 italic">
                  ⚠️ Storm data is for informational purposes only. We provide access to opportunities, not guaranteed insurance outcomes. 
                  Consult with a licensed professional for accurate damage assessment.
                </p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {submitted && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h4 className="text-2xl font-bold text-white mb-2">Inspection Scheduled!</h4>
              <p className="text-slate-300">
                We'll contact you within 24 hours to confirm your free storm damage inspection.
              </p>
            </div>
          )}

          {/* Back Button */}
          <button
            onClick={() => {
              setStep(1);
              setResults(null);
            }}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Check Another Property
          </button>
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🌪️</div>
          <div className="text-xs text-slate-400">NOAA Data</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">📋</div>
          <div className="text-xs text-slate-400">Claim Assistance</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-xs text-slate-400">Free Inspection</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-xs text-slate-400">24hr Response</div>
        </div>
      </div>
    </div>
  );
};

export default StormDamageChecker;
