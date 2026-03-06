import React from 'react';
import StormDamageChecker from '../components/StormDamageChecker';

const StormDamage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Alert Banner */}
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-8 flex items-center gap-4">
            <span className="text-3xl">🚨</span>
            <div>
              <p className="text-red-400 font-medium">Hurricane Season Alert</p>
              <p className="text-slate-400 text-sm">
                Many homeowners don't know their roof was damaged until it's too late to file a claim.
              </p>
            </div>
          </div>

          <StormDamageChecker />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            How Our Storm Damage Check Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                📍
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Enter Your Address</h4>
              <p className="text-slate-400 text-sm">
                We'll check our database of recent storm events in your area.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                🌪️
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Storm History Check</h4>
              <p className="text-slate-400 text-sm">
                Our system cross-references NOAA data to identify damaging storms.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                📋
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Claim Eligibility</h4>
              <p className="text-slate-400 text-sm">
                We tell you if you're still within the window to file an insurance claim.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-amber-400">$12,000</div>
              <div className="text-slate-400 text-sm">Avg. Insurance Claim</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400">365</div>
              <div className="text-slate-400 text-sm">Days to File (FL)</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400">70%</div>
              <div className="text-slate-400 text-sm">Claims Approved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400">FREE</div>
              <div className="text-slate-400 text-sm">Inspection Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">How do I know if my roof has storm damage?</h4>
              <p className="text-slate-400 text-sm">
                Many types of storm damage aren't visible from the ground. Our free inspection can identify missing shingles, hail damage, lifted flashing, and other issues caused by recent storms.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">Will filing a claim raise my insurance rates?</h4>
              <p className="text-slate-400 text-sm">
                Storm damage claims typically don't raise rates because they're not your fault. However, policies vary - we can help you understand your specific situation.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">What's the deadline to file a storm damage claim?</h4>
              <p className="text-slate-400 text-sm">
                It varies by state: Florida allows 1 year, Texas 2 years, and other states vary. Our tool will tell you exactly how many days you have left.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">Is the inspection really free?</h4>
              <p className="text-slate-400 text-sm">
                Yes, 100% free with no obligation. We provide documentation for your insurance claim. If you choose to work with us on repairs, we handle the entire process.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StormDamage;
