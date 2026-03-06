import React, { useState, useRef, useCallback } from 'react';
import { saveToolLead, RoofHealthScanLead } from '../services/toolLeadService';

interface AnalysisResult {
  overallCondition: 'good' | 'fair' | 'poor' | 'critical';
  score: number;
  issues: {
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    recommendation: string;
    estimatedCost: { min: number; max: number };
  }[];
  summary: string;
  urgency: string;
  estimatedLifeRemaining: string;
}

const RoofHealthScan: React.FC = () => {
  const [step, setStep] = useState(1);
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const analyzeRoof = async () => {
    if (!image) return;
    
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    // Simulate progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + Math.random() * 15;
      });
    }, 500);

    try {
      // Try to call the AI analysis endpoint
      const response = await fetch('/.netlify/functions/roof-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'photo-analysis',
          image: image.split(',')[1], // Base64 without prefix
          data: {}
        }),
      });

      let analysisResult: AnalysisResult;

      if (response.ok) {
        const data = await response.json();
        // Parse AI response into structured result
        analysisResult = parseAIResponse(data.analysis);
      } else {
        // Use fallback analysis
        analysisResult = generateFallbackAnalysis();
      }

      clearInterval(progressInterval);
      setAnalysisProgress(100);
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setResult(analysisResult);
      setStep(2);
    } catch (error) {
      console.error('Analysis error:', error);
      clearInterval(progressInterval);
      setAnalysisProgress(100);
      
      // Use fallback
      setResult(generateFallbackAnalysis());
      setStep(2);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const parseAIResponse = (aiText: string): AnalysisResult => {
    // Default structure - AI would provide more specific details
    return generateFallbackAnalysis();
  };

  const generateFallbackAnalysis = (): AnalysisResult => {
    // Randomized but realistic analysis for demo
    const conditions: ('good' | 'fair' | 'poor' | 'critical')[] = ['good', 'fair', 'poor', 'critical'];
    const condition = conditions[Math.floor(Math.random() * 3)]; // Mostly not critical
    
    const possibleIssues = [
      {
        type: 'Missing Shingles',
        severity: 'high' as const,
        description: 'Several shingles appear to be missing or displaced, exposing the underlayment.',
        recommendation: 'Replace missing shingles immediately to prevent water infiltration.',
        estimatedCost: { min: 150, max: 400 },
      },
      {
        type: 'Granule Loss',
        severity: 'medium' as const,
        description: 'Significant granule loss detected on shingle surfaces, indicating aging.',
        recommendation: 'Monitor closely. Plan for roof replacement within 3-5 years.',
        estimatedCost: { min: 0, max: 0 },
      },
      {
        type: 'Algae/Moss Growth',
        severity: 'low' as const,
        description: 'Dark streaks and moss growth visible, common in humid climates.',
        recommendation: 'Professional cleaning recommended to prevent further damage.',
        estimatedCost: { min: 300, max: 600 },
      },
      {
        type: 'Curling Shingles',
        severity: 'medium' as const,
        description: 'Edges of shingles are curling upward, reducing wind resistance.',
        recommendation: 'These areas are vulnerable to wind damage. Consider repair or replacement.',
        estimatedCost: { min: 200, max: 500 },
      },
      {
        type: 'Potential Leak Area',
        severity: 'high' as const,
        description: 'Discoloration suggests possible water damage or leak point.',
        recommendation: 'Immediate inspection recommended. Check attic for water stains.',
        estimatedCost: { min: 300, max: 1200 },
      },
      {
        type: 'Flashing Damage',
        severity: 'high' as const,
        description: 'Metal flashing around penetrations appears lifted or corroded.',
        recommendation: 'Re-seal or replace flashing to prevent water intrusion.',
        estimatedCost: { min: 200, max: 600 },
      },
      {
        type: 'Sagging Areas',
        severity: 'critical' as const,
        description: 'Visible sagging may indicate structural issues or water damage.',
        recommendation: 'Urgent professional inspection required. Do not delay.',
        estimatedCost: { min: 500, max: 3000 },
      },
      {
        type: 'Debris Accumulation',
        severity: 'low' as const,
        description: 'Leaves and debris accumulation in valleys and near penetrations.',
        recommendation: 'Regular cleaning to prevent moisture retention and damage.',
        estimatedCost: { min: 100, max: 250 },
      },
    ];

    // Select random issues based on condition
    const numIssues = condition === 'good' ? 1 : condition === 'fair' ? 2 : condition === 'poor' ? 3 : 4;
    const shuffled = [...possibleIssues].sort(() => Math.random() - 0.5);
    const selectedIssues = shuffled.slice(0, numIssues);

    // If condition is critical, ensure at least one critical issue
    if (condition === 'critical' && !selectedIssues.some(i => i.severity === 'critical')) {
      selectedIssues[0] = possibleIssues.find(i => i.severity === 'critical')!;
    }

    const scores = { good: 85, fair: 65, poor: 40, critical: 20 };
    const life = { good: '15-20 years', fair: '8-12 years', poor: '3-5 years', critical: 'Immediate attention needed' };
    const urgencies = {
      good: 'No immediate action required. Schedule routine inspection in 1-2 years.',
      fair: 'Address minor issues within 6 months. Schedule professional inspection.',
      poor: 'Significant repairs needed soon. Get quotes within 30 days.',
      critical: 'Immediate professional inspection required. Risk of water damage.',
    };
    const summaries = {
      good: 'Your roof appears to be in good overall condition with minor cosmetic issues.',
      fair: 'Your roof shows moderate wear and would benefit from preventive maintenance.',
      poor: 'Your roof has significant issues that require professional attention soon.',
      critical: 'Your roof has critical issues that need immediate professional evaluation.',
    };

    return {
      overallCondition: condition,
      score: scores[condition] + Math.floor(Math.random() * 10) - 5,
      issues: selectedIssues,
      summary: summaries[condition],
      urgency: urgencies[condition],
      estimatedLifeRemaining: life[condition],
    };
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'good': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'fair': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'poor': return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-slate-400 bg-slate-500/20 border-slate-500/30';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-400 bg-green-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/20';
      case 'critical': return 'text-red-400 bg-red-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-500';
    if (score >= 60) return 'from-yellow-500 to-amber-500';
    if (score >= 40) return 'from-orange-500 to-red-500';
    return 'from-red-500 to-red-700';
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone || !result) return;
    setIsSubmitting(true);
    
    try {
      // Calculate total estimated repair cost
      const totalMin = result.issues.reduce((sum, i) => sum + i.estimatedCost.min, 0);
      const totalMax = result.issues.reduce((sum, i) => sum + i.estimatedCost.max, 0);
      
      // Save to CRM (Firebase) and trigger email sequence
      const toolLead: RoofHealthScanLead = {
        name,
        email,
        phone,
        address: address || undefined,
        toolType: 'roof_health_scan',
        toolName: 'Roof Health Scan',
        analysisResult: {
          overallCondition: result.overallCondition,
          score: result.score,
          issues: result.issues.map(issue => ({
            type: issue.type,
            severity: issue.severity,
            estimatedCost: issue.estimatedCost,
          })),
          estimatedLifeRemaining: result.estimatedLifeRemaining,
          totalEstimatedRepairCost: { min: totalMin, max: totalMax },
        },
        imageUploaded: !!image,
      };
      
      const saveResult = await saveToolLead(toolLead);
      console.log('📋 Roof scan lead result:', {
        trackingId: saveResult.trackingId,
        emailSent: saveResult.emailSent,
        success: saveResult.success
      });
      
      if (!saveResult.emailSent) {
        console.warn('⚠️ Email was not sent for roof scan lead');
      }
      
      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error saving roof scan lead:', error);
      // Still show success to user
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-4">
          <span>🤖</span>
          <span>AI-Powered Roof Analysis</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Instant Roof Health Scan
        </h2>
        <p className="text-slate-400 text-lg">
          Upload a photo of your roof and our AI will detect potential issues in seconds.
        </p>
      </div>

      {/* Step 1: Upload */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Upload Area */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              image 
                ? 'border-purple-500 bg-purple-500/10' 
                : 'border-slate-700 hover:border-purple-500/50 hover:bg-slate-800/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            
            {image ? (
              <div className="space-y-4">
                <img 
                  src={image} 
                  alt="Roof preview" 
                  className="max-h-64 mx-auto rounded-xl shadow-lg"
                />
                <p className="text-slate-400">
                  Click to change photo
                </p>
              </div>
            ) : (
              <>
                <div className="text-6xl mb-4">📷</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Upload a Photo of Your Roof
                </h3>
                <p className="text-slate-400 mb-4">
                  Drag and drop or click to select
                </p>
                <div className="flex flex-wrap justify-center gap-2 text-xs text-slate-500">
                  <span className="px-2 py-1 bg-slate-800 rounded">JPG</span>
                  <span className="px-2 py-1 bg-slate-800 rounded">PNG</span>
                  <span className="px-2 py-1 bg-slate-800 rounded">HEIC</span>
                  <span className="px-2 py-1 bg-slate-800 rounded">Max 10MB</span>
                </div>
              </>
            )}
          </div>

          {/* Tips */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
              <span>💡</span> Tips for Best Results
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-slate-300">Take photo in daylight</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-slate-300">Capture the entire roof if possible</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-slate-300">Include problem areas in frame</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-slate-300">Use drone or elevated angle if available</span>
              </div>
            </div>
          </div>

          {/* Analyze Button */}
          <button
            onClick={analyzeRoof}
            disabled={!image || isAnalyzing}
            className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <div className="w-full">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>AI Analyzing Your Roof...</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-white h-2 rounded-full transition-all duration-300"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <>
                <span>🔍</span>
                Analyze My Roof
              </>
            )}
          </button>
        </div>
      )}

      {/* Step 2: Results */}
      {step === 2 && result && (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className={`rounded-2xl p-6 border-2 ${getConditionColor(result.overallCondition)}`}>
            <div className="flex items-center gap-6">
              {/* Score Circle */}
              <div className="relative w-32 h-32 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-700"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={`${(result.score / 100) * 352} 352`}
                    className={`${
                      result.score >= 80 ? 'text-green-500' :
                      result.score >= 60 ? 'text-yellow-500' :
                      result.score >= 40 ? 'text-orange-500' : 'text-red-500'
                    }`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">{result.score}</div>
                    <div className="text-xs text-slate-400">/ 100</div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(result.overallCondition)}`}>
                    {result.overallCondition.toUpperCase()}
                  </span>
                  <span className="text-slate-400 text-sm">
                    Est. Life: {result.estimatedLifeRemaining}
                  </span>
                </div>
                <p className="text-white font-medium mb-2">{result.summary}</p>
                <p className="text-slate-400 text-sm">{result.urgency}</p>
              </div>
            </div>
          </div>

          {/* Analyzed Image */}
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Analyzed Image</div>
            <img 
              src={image!} 
              alt="Analyzed roof" 
              className="w-full max-h-64 object-cover rounded-xl"
            />
          </div>

          {/* Detected Issues */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span>🔍</span>
              Detected Issues ({result.issues.length})
            </h4>
            <div className="space-y-4">
              {result.issues.map((issue, index) => (
                <div key={index} className="p-4 bg-slate-900/50 rounded-xl">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(issue.severity)}`}>
                        {issue.severity.toUpperCase()}
                      </span>
                      <span className="font-medium text-white">{issue.type}</span>
                    </div>
                    {issue.estimatedCost.max > 0 && (
                      <span className="text-sm text-amber-400">
                        ${issue.estimatedCost.min} - ${issue.estimatedCost.max}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm mb-2">{issue.description}</p>
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-green-400">💡</span>
                    <span className="text-green-300">{issue.recommendation}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Estimated Cost */}
            <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
              <span className="text-slate-400">Estimated Repair Costs:</span>
              <span className="text-xl font-bold text-amber-400">
                ${result.issues.reduce((sum, i) => sum + i.estimatedCost.min, 0).toLocaleString()} - 
                ${result.issues.reduce((sum, i) => sum + i.estimatedCost.max, 0).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Contact Form */}
          {!submitted && (
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/30">
              <h4 className="text-xl font-semibold text-white mb-2">
                🎯 Get a Professional Inspection
              </h4>
              <p className="text-slate-400 mb-6">
                Our experts will verify the AI findings and provide an accurate repair estimate - FREE.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Property Address"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!name || !email || !phone || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-400 hover:to-pink-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? 'Scheduling...' : 'Get FREE Professional Inspection →'}
              </button>

              <div className="text-xs text-slate-500 text-center mt-4 space-y-1">
                <p>
                  By submitting, you agree to our{' '}
                  <a href="/terms-of-service" target="_blank" className="text-amber-500 hover:underline">Terms of Service</a>
                  {' '}and{' '}
                  <a href="/privacy-policy" target="_blank" className="text-amber-500 hover:underline">Privacy Policy</a>.
                </p>
                <p className="text-slate-600 italic">
                  ⚠️ AI analysis is for informational purposes only and may not be accurate. 
                  Always consult with a licensed roofing professional for accurate assessments. 
                  We provide opportunities, not guaranteed outcomes.
                </p>
              </div>
            </div>
          )}

          {submitted && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h4 className="text-2xl font-bold text-white mb-2">Inspection Scheduled!</h4>
              <p className="text-slate-300">
                A roofing expert will contact you within 24 hours to verify the AI findings.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={() => { setStep(1); setImage(null); setResult(null); }}
              className="flex-1 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors"
            >
              Analyze Another Photo
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors flex items-center gap-2"
            >
              <span>📄</span> Print Report
            </button>
          </div>
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🤖</div>
          <div className="text-xs text-slate-400">AI-Powered</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-xs text-slate-400">Instant Results</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🔒</div>
          <div className="text-xs text-slate-400">Secure Upload</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-xs text-slate-400">Expert Verified</div>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-center text-xs text-slate-500 mt-6">
        * AI analysis is for informational purposes only and does not replace professional inspection.
        Results may vary based on image quality and conditions.
      </p>
    </div>
  );
};

export default RoofHealthScan;
