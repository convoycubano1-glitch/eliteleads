import React, { useState, useEffect, useRef } from 'react';
import { Loader2, Brain, MapPin, Ruler, Home, Wrench, AlertTriangle, CheckCircle, Sparkles, Camera, RefreshCw } from 'lucide-react';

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
  rawAnalysis?: string;
}

interface AutoRoofAnalyzerProps {
  onAnalysisComplete?: (analysis: RoofAnalysis, imageUrl: string) => void;
  initialAddress?: string;
}

const MATERIAL_LABELS: Record<string, string> = {
  'asphalt_shingles': 'Asphalt Shingles',
  'metal': 'Metal Roofing',
  'tile': 'Clay/Concrete Tile',
  'slate': 'Slate',
  'wood_shake': 'Wood Shake',
  'flat_membrane': 'Flat/TPO/EPDM',
  'unknown': 'Unable to Determine',
};

const ROOF_TYPE_LABELS: Record<string, string> = {
  'gable': 'Gable Roof',
  'hip': 'Hip Roof',
  'flat': 'Flat Roof',
  'mansard': 'Mansard Roof',
  'gambrel': 'Gambrel Roof',
  'shed': 'Shed Roof',
  'combination': 'Combination',
  'unknown': 'Unknown',
};

const CONDITION_COLORS: Record<string, string> = {
  'excellent': 'text-green-400',
  'good': 'text-emerald-400',
  'fair': 'text-yellow-400',
  'poor': 'text-orange-400',
  'critical': 'text-red-400',
  'unknown': 'text-slate-400',
};

const AutoRoofAnalyzer: React.FC<AutoRoofAnalyzerProps> = ({ 
  onAnalysisComplete,
  initialAddress = ''
}) => {
  const [address, setAddress] = useState(initialAddress);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<RoofAnalysis | null>(null);
  const [satelliteImageUrl, setSatelliteImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showRawAnalysis, setShowRawAnalysis] = useState(false);
  const addressInputRef = useRef<HTMLInputElement>(null);

  // Initialize Google Places Autocomplete
  useEffect(() => {
    if (window.google && addressInputRef.current) {
      const autocomplete = new window.google.maps.places.Autocomplete(addressInputRef.current, {
        types: ['address'],
        componentRestrictions: { country: 'us' },
      });

      autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();
        if (place.formatted_address) {
          setAddress(place.formatted_address);
        }
      });
    }
  }, []);

  const analyzeRoof = async () => {
    if (!address.trim()) {
      setError('Please enter an address');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);
    setSatelliteImageUrl(null);

    try {
      console.log('🏠 [AutoRoofAnalyzer] Analyzing roof at:', address);
      
      const response = await fetch('/api/analyze-roof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address }),
      });

      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Analysis failed');
      }

      console.log('✅ [AutoRoofAnalyzer] Analysis complete:', data.analysis);
      
      setAnalysis(data.analysis);
      setSatelliteImageUrl(data.imageUrl);
      
      if (onAnalysisComplete) {
        onAnalysisComplete(data.analysis, data.imageUrl);
      }
    } catch (err: any) {
      console.error('❌ [AutoRoofAnalyzer] Error:', err);
      setError(err.message || 'Failed to analyze roof. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'excellent':
      case 'good':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'fair':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'poor':
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-red-400" />;
      default:
        return null;
    }
  };

  const formatSquareFootage = (sqft: { min: number; max: number }) => {
    return `${sqft.min.toLocaleString()} - ${sqft.max.toLocaleString()} sq ft`;
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-xl">
          <Brain className="w-6 h-6 text-violet-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            AI Roof Analyzer
            <span className="text-xs px-2 py-0.5 bg-violet-500/20 text-violet-300 rounded-full">
              GPT-4 Vision
            </span>
          </h3>
          <p className="text-slate-400 text-sm">Automatic measurements & analysis from satellite imagery</p>
        </div>
      </div>

      {/* Address Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Property Address
        </label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              ref={addressInputRef}
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter property address..."
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50"
              onKeyDown={(e) => e.key === 'Enter' && analyzeRoof()}
            />
          </div>
          <button
            onClick={analyzeRoof}
            disabled={isAnalyzing || !address.trim()}
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading State */}
      {isAnalyzing && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-500/20 rounded-2xl mb-4">
            <Brain className="w-8 h-8 text-violet-400 animate-pulse" />
          </div>
          <h4 className="text-lg font-semibold text-white mb-2">Analyzing Satellite Image...</h4>
          <p className="text-slate-400">GPT-4 Vision is examining the roof structure, materials, and condition</p>
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      )}

      {/* Results */}
      {analysis && !isAnalyzing && (
        <div className="space-y-6">
          {/* Satellite Image & Quick Stats */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Satellite Image */}
            {satelliteImageUrl && (
              <div className="relative">
                <div className="absolute top-3 left-3 px-3 py-1.5 bg-black/70 backdrop-blur-sm rounded-lg flex items-center gap-2 z-10">
                  <Camera className="w-4 h-4 text-violet-400" />
                  <span className="text-sm text-white font-medium">Satellite View</span>
                </div>
                <img 
                  src={satelliteImageUrl} 
                  alt="Satellite view of roof"
                  className="w-full h-64 object-cover rounded-xl border border-white/10"
                />
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              {/* Square Footage */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  <Ruler className="w-4 h-4" />
                  Estimated Size
                </div>
                <div className="text-xl font-bold text-white">
                  {formatSquareFootage(analysis.estimatedSquareFootage)}
                </div>
              </div>

              {/* Roof Type */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  <Home className="w-4 h-4" />
                  Roof Type
                </div>
                <div className="text-xl font-bold text-white">
                  {ROOF_TYPE_LABELS[analysis.roofType] || analysis.roofType}
                </div>
              </div>

              {/* Material */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  <Wrench className="w-4 h-4" />
                  Material
                </div>
                <div className="text-lg font-bold text-white">
                  {MATERIAL_LABELS[analysis.material] || analysis.material}
                </div>
                <div className="text-xs text-slate-500">
                  {analysis.materialConfidence}% confidence
                </div>
              </div>

              {/* Condition */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  {getConditionIcon(analysis.condition)}
                  Condition
                </div>
                <div className={`text-xl font-bold capitalize ${CONDITION_COLORS[analysis.condition]}`}>
                  {analysis.condition}
                </div>
                <div className="text-xs text-slate-500">
                  Score: {analysis.conditionScore}/100
                </div>
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800/30 rounded-xl p-4">
              <span className="text-slate-400 text-sm">Pitch</span>
              <div className="text-white font-semibold capitalize">{analysis.roofPitch.replace('_', ' ')}</div>
            </div>
            <div className="bg-slate-800/30 rounded-xl p-4">
              <span className="text-slate-400 text-sm">Complexity</span>
              <div className="text-white font-semibold capitalize">{analysis.complexity}</div>
            </div>
            <div className="bg-slate-800/30 rounded-xl p-4">
              <span className="text-slate-400 text-sm">Stories</span>
              <div className="text-white font-semibold">{analysis.stories} Story</div>
            </div>
          </div>

          {/* Features Detected */}
          {analysis.features && analysis.features.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-3">Features Detected</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.features.map((feature, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 bg-violet-500/10 text-violet-300 rounded-lg text-sm border border-violet-500/20"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Issues Found */}
          {analysis.issues && analysis.issues.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-orange-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Potential Issues Detected
              </h4>
              <div className="space-y-2">
                {analysis.issues.map((issue, idx) => (
                  <div 
                    key={idx}
                    className="px-4 py-3 bg-orange-500/10 border border-orange-500/20 rounded-xl text-orange-200 text-sm"
                  >
                    {issue}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {analysis.recommendations && analysis.recommendations.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-green-400 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Recommendations
              </h4>
              <div className="space-y-2">
                {analysis.recommendations.map((rec, idx) => (
                  <div 
                    key={idx}
                    className="px-4 py-3 bg-green-500/10 border border-green-500/20 rounded-xl text-green-200 text-sm"
                  >
                    {rec}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Show Raw Analysis Toggle */}
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => setShowRawAnalysis(!showRawAnalysis)}
              className="text-sm text-slate-400 hover:text-slate-300 flex items-center gap-2"
            >
              <Brain className="w-4 h-4" />
              {showRawAnalysis ? 'Hide' : 'Show'} AI Raw Analysis
            </button>
            {showRawAnalysis && analysis.rawAnalysis && (
              <pre className="mt-3 p-4 bg-slate-800/50 rounded-xl text-xs text-slate-400 overflow-x-auto">
                {analysis.rawAnalysis}
              </pre>
            )}
          </div>

          {/* Re-analyze Button */}
          <button
            onClick={analyzeRoof}
            className="w-full py-3 border border-violet-500/30 text-violet-400 hover:bg-violet-500/10 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Re-analyze Roof
          </button>
        </div>
      )}

      {/* Initial State */}
      {!analysis && !isAnalyzing && !error && (
        <div className="text-center py-8 text-slate-400">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800/50 rounded-2xl mb-4">
            <Brain className="w-8 h-8 text-slate-500" />
          </div>
          <p>Enter an address above to analyze the roof using AI</p>
          <p className="text-sm mt-2">Powered by GPT-4 Vision for accurate measurements and assessment</p>
        </div>
      )}
    </div>
  );
};

export default AutoRoofAnalyzer;
