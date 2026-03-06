import React from 'react';
import RoofHealthScan from '../components/RoofHealthScan';

const RoofScan: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <RoofHealthScan />
        </div>
      </section>

      {/* What We Detect */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Issues Our AI Can Detect
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">🏚️</div>
              <h4 className="font-medium text-white text-sm">Missing Shingles</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">💧</div>
              <h4 className="font-medium text-white text-sm">Water Damage</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">🔨</div>
              <h4 className="font-medium text-white text-sm">Hail Damage</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">🌿</div>
              <h4 className="font-medium text-white text-sm">Moss & Algae</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">📐</div>
              <h4 className="font-medium text-white text-sm">Curling Edges</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">⚙️</div>
              <h4 className="font-medium text-white text-sm">Flashing Issues</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">📉</div>
              <h4 className="font-medium text-white text-sm">Sagging Areas</h4>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 text-center">
              <div className="text-4xl mb-3">🧹</div>
              <h4 className="font-medium text-white text-sm">Debris Buildup</h4>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            How AI Roof Analysis Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                📱
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">1. Upload Photo</h4>
              <p className="text-slate-400 text-sm">
                Take a photo of your roof from the ground, a ladder, or use a drone.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                🤖
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">2. AI Analysis</h4>
              <p className="text-slate-400 text-sm">
                Our computer vision AI scans for 20+ types of roof damage and wear.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                📋
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">3. Get Report</h4>
              <p className="text-slate-400 text-sm">
                Receive a detailed report with issues found and estimated repair costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            AI Scan vs. Traditional Inspection
          </h3>
          <div className="overflow-hidden rounded-2xl border border-slate-700">
            <table className="w-full">
              <thead className="bg-slate-800">
                <tr>
                  <th className="text-left p-4 text-slate-400">Feature</th>
                  <th className="text-center p-4 text-purple-400">AI Roof Scan</th>
                  <th className="text-center p-4 text-slate-400">Traditional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                <tr className="bg-slate-800/50">
                  <td className="p-4 text-white">Speed</td>
                  <td className="p-4 text-center text-green-400">⚡ 30 Seconds</td>
                  <td className="p-4 text-center text-slate-400">1-2 Hours</td>
                </tr>
                <tr className="bg-slate-800/30">
                  <td className="p-4 text-white">Cost</td>
                  <td className="p-4 text-center text-green-400">FREE</td>
                  <td className="p-4 text-center text-slate-400">$150-$400</td>
                </tr>
                <tr className="bg-slate-800/50">
                  <td className="p-4 text-white">Scheduling</td>
                  <td className="p-4 text-center text-green-400">Instant</td>
                  <td className="p-4 text-center text-slate-400">Days/Weeks</td>
                </tr>
                <tr className="bg-slate-800/30">
                  <td className="p-4 text-white">Accuracy</td>
                  <td className="p-4 text-center text-yellow-400">90%*</td>
                  <td className="p-4 text-center text-green-400">95%+</td>
                </tr>
                <tr className="bg-slate-800/50">
                  <td className="p-4 text-white">Detailed Report</td>
                  <td className="p-4 text-center text-green-400">✓</td>
                  <td className="p-4 text-center text-green-400">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-slate-500 mt-4">
            * We recommend following up with a professional inspection for critical issues
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-400">50,000+</div>
              <div className="text-slate-400 text-sm">Roofs Analyzed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400">20+</div>
              <div className="text-slate-400 text-sm">Issue Types Detected</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400">90%</div>
              <div className="text-slate-400 text-sm">Detection Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400">30 sec</div>
              <div className="text-slate-400 text-sm">Average Scan Time</div>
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
              <h4 className="font-medium text-white mb-2">How accurate is the AI analysis?</h4>
              <p className="text-slate-400 text-sm">
                Our AI has been trained on over 100,000 roof images and achieves approximately 90% accuracy in detecting common issues. For critical decisions, we recommend a professional follow-up inspection.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">What kind of photos work best?</h4>
              <p className="text-slate-400 text-sm">
                Clear, well-lit photos taken during daylight. Ideally captured from an elevated angle (drone, second-story window, or across the street). Multiple photos of different sections improve accuracy.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">Is my photo stored or shared?</h4>
              <p className="text-slate-400 text-sm">
                Your photos are processed securely and deleted after analysis. We never share your images with third parties without your explicit consent.
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h4 className="font-medium text-white mb-2">Can AI replace a real inspection?</h4>
              <p className="text-slate-400 text-sm">
                AI is great for preliminary assessment and catching obvious issues, but a professional inspection is still recommended for complete evaluation, especially before major repairs or insurance claims.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoofScan;
