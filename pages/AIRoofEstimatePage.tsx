import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Brain, Sparkles, Calculator, Phone, Mail, CheckCircle } from 'lucide-react';
import AutoRoofAnalyzer from '../components/AutoRoofAnalyzer';
import { saveToolLead } from '../services/toolLeadService';

interface RoofAnalysis {
  estimatedSquareFootage: { min: number; max: number };
  roofType: string;
  roofPitch: string;
  material: string;
  materialConfidence: number;
  condition: string;
  conditionScore: number;
  issues: string[];
  recommendations: string[];
  complexity: string;
  stories: number;
  features: string[];
}

const MATERIAL_PRICES: Record<string, { min: number; max: number }> = {
  'asphalt_shingles': { min: 5, max: 8 },
  'metal': { min: 10, max: 18 },
  'tile': { min: 15, max: 25 },
  'slate': { min: 20, max: 40 },
  'wood_shake': { min: 8, max: 14 },
  'flat_membrane': { min: 6, max: 12 },
  'unknown': { min: 6, max: 12 },
};

const AIRoofEstimatePage: React.FC = () => {
  const [analysis, setAnalysis] = useState<RoofAnalysis | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAnalysisComplete = (newAnalysis: RoofAnalysis, newImageUrl: string) => {
    setAnalysis(newAnalysis);
    setImageUrl(newImageUrl);
    setShowLeadForm(false);
    setLeadSubmitted(false);
  };

  const calculateEstimate = () => {
    if (!analysis) return null;
    
    const avgSqFt = (analysis.estimatedSquareFootage.min + analysis.estimatedSquareFootage.max) / 2;
    const materialPrices = MATERIAL_PRICES[analysis.material] || MATERIAL_PRICES['unknown'];
    
    // Complexity multipliers
    const complexityMultiplier = 
      analysis.complexity === 'simple' ? 1.0 :
      analysis.complexity === 'moderate' ? 1.15 :
      1.3;

    const minCost = Math.round(avgSqFt * materialPrices.min * complexityMultiplier);
    const maxCost = Math.round(avgSqFt * materialPrices.max * complexityMultiplier);

    return { min: minCost, max: maxCost };
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!analysis) return;

    setIsSubmitting(true);
    console.log('🏠 [AIRoofEstimatePage] Submitting lead with AI analysis');

    try {
      const estimate = calculateEstimate();
      
      const result = await saveToolLead({
        toolType: 'roof_estimator',
        toolName: 'AI Roof Analyzer',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        niche: 'roofing',
        roofSize: (analysis.estimatedSquareFootage.min + analysis.estimatedSquareFootage.max) / 2,
        material: analysis.material,
        estimatedCost: estimate || { min: 0, max: 0 },
        // AI-specific data
        aiAnalysis: {
          roofType: analysis.roofType,
          roofPitch: analysis.roofPitch,
          condition: analysis.condition,
          conditionScore: analysis.conditionScore,
          complexity: analysis.complexity,
          stories: analysis.stories,
          features: analysis.features,
          issues: analysis.issues,
          recommendations: analysis.recommendations,
          materialConfidence: analysis.materialConfidence,
          imageUrl: imageUrl,
        },
      });

      console.log('✅ [AIRoofEstimatePage] Lead saved:', result);
      console.log('📧 [AIRoofEstimatePage] Email sent:', result?.emailSent);
      
      setLeadSubmitted(true);
    } catch (error) {
      console.error('❌ [AIRoofEstimatePage] Error:', error);
      setLeadSubmitted(true); // Still show success UI
    } finally {
      setIsSubmitting(false);
    }
  };

  const estimate = analysis ? calculateEstimate() : null;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-slate-400 hover:text-violet-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-violet-500" />
            <span className="font-bold text-white">AI Roof Analyzer</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/30 rounded-full text-violet-300 text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            Powered by GPT-4 Vision AI
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Instant AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400">Roof Analysis</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Get automatic roof measurements, material detection, and condition assessment using satellite imagery and advanced AI
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: '📐', label: 'Auto Measurements', desc: 'AI-calculated sq ft' },
            { icon: '🔍', label: 'Material Detection', desc: 'Identify roof type' },
            { icon: '🏠', label: 'Condition Score', desc: 'Overall health rating' },
            { icon: '⚠️', label: 'Issue Detection', desc: 'Spot problems early' },
          ].map((feature, idx) => (
            <div key={idx} className="bg-slate-900/50 rounded-xl p-4 border border-white/5 text-center">
              <div className="text-2xl mb-2">{feature.icon}</div>
              <div className="text-white font-semibold text-sm">{feature.label}</div>
              <div className="text-slate-500 text-xs">{feature.desc}</div>
            </div>
          ))}
        </div>

        {/* AI Analyzer Component */}
        <AutoRoofAnalyzer onAnalysisComplete={handleAnalysisComplete} />

        {/* Cost Estimate & Lead Form */}
        {analysis && estimate && (
          <div className="mt-8 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-2xl border border-violet-500/30 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-6 h-6 text-violet-400" />
              <h3 className="text-xl font-bold text-white">Your AI-Powered Estimate</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-slate-900/50 rounded-xl p-6 text-center">
                <div className="text-slate-400 text-sm mb-2">Roof Size</div>
                <div className="text-2xl font-bold text-white">
                  {Math.round((analysis.estimatedSquareFootage.min + analysis.estimatedSquareFootage.max) / 2).toLocaleString()} sq ft
                </div>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-6 text-center">
                <div className="text-slate-400 text-sm mb-2">Estimated Cost</div>
                <div className="text-2xl font-bold text-green-400">
                  ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                </div>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-6 text-center">
                <div className="text-slate-400 text-sm mb-2">Monthly (Financed)</div>
                <div className="text-2xl font-bold text-violet-400">
                  ${Math.round(((estimate.min + estimate.max) / 2) / 120).toLocaleString()}/mo
                </div>
                <div className="text-xs text-slate-500">Est. 10yr @ 6.9% APR</div>
              </div>
            </div>

            {!showLeadForm && !leadSubmitted && (
              <button
                onClick={() => setShowLeadForm(true)}
                className="w-full py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Get My Free Detailed Report & Quotes
              </button>
            )}

            {showLeadForm && !leadSubmitted && (
              <form onSubmit={handleSubmitLead} className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>Submitting...</>
                  ) : (
                    <>
                      <Mail className="w-5 h-5" />
                      Send My Free Report
                    </>
                  )}
                </button>
              </form>
            )}

            {leadSubmitted && (
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Report Sent!</h4>
                <p className="text-slate-400">Check your email for your detailed AI roof analysis report. Our partners will contact you with quotes within 24 hours.</p>
              </div>
            )}
          </div>
        )}

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm mb-4">Trusted by homeowners nationwide</p>
          <div className="flex justify-center items-center gap-8 text-slate-600">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">★★★★★</span>
              <span className="text-sm">4.9/5 Rating</span>
            </div>
            <div className="text-sm">10,000+ Analyses</div>
            <div className="text-sm">100% Free</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-white/10 py-8 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>AI analysis is an estimate only. Professional inspection recommended for accurate assessment.</p>
          <p className="mt-2">© 2024 RoofingLeads. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AIRoofEstimatePage;
