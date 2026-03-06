import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface AIRoofAnalysisProps {
  roofData: {
    roofSize: number;
    roofPitch: string;
    material: string;
    address: string;
    city: string;
    state: string;
    estimatedCost: { min: number; max: number };
    roofAge?: number;
    currentCondition?: string;
    concerns?: string[];
  };
  onAnalysisComplete?: (analysis: string) => void;
}

type AnalysisType = 'analyze-roof' | 'generate-report' | 'material-recommendation' | 'cost-breakdown';

const AIRoofAnalysis: React.FC<AIRoofAnalysisProps> = ({ roofData, onAnalysisComplete }) => {
  const [activeTab, setActiveTab] = useState<AnalysisType>('analyze-roof');
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const tabs: { id: AnalysisType; label: string; icon: string; description: string }[] = [
    {
      id: 'analyze-roof',
      label: 'Pro Assessment',
      icon: '🔍',
      description: 'Professional evaluation of your roofing project',
    },
    {
      id: 'generate-report',
      label: 'Full Report',
      icon: '📋',
      description: 'Comprehensive pre-inspection report',
    },
    {
      id: 'material-recommendation',
      label: 'Material Guide',
      icon: '🏠',
      description: 'Best materials for your location',
    },
    {
      id: 'cost-breakdown',
      label: 'Cost Details',
      icon: '💰',
      description: 'Itemized pricing breakdown',
    },
  ];

  const generateLocalAnalysis = (type: AnalysisType): string => {
    const { roofSize, roofPitch, material, address, city, state, estimatedCost, roofAge, currentCondition, concerns } = roofData;
    const avgCost = Math.round((estimatedCost.min + estimatedCost.max) / 2);
    
    switch (type) {
      case 'analyze-roof':
        return `## 🏠 Professional Roof Assessment\n\n**Property:** ${address}, ${city}, ${state}\n\n### Key Findings:\n- **Roof Size:** ${roofSize.toLocaleString()} sq ft\n- **Pitch:** ${roofPitch}\n- **Current Material:** ${material}\n${roofAge ? `- **Roof Age:** ~${roofAge} years` : ''}\n${currentCondition ? `- **Condition:** ${currentCondition}` : ''}\n\n### Estimated Investment\n- **Range:** $${estimatedCost.min.toLocaleString()} - $${estimatedCost.max.toLocaleString()}\n- **Average:** $${avgCost.toLocaleString()}\n\n### Recommendations\n1. Schedule a professional on-site inspection\n2. Get 3 quotes from licensed contractors\n3. Check for available financing options\n\n*This is a preliminary estimate. Actual costs may vary based on inspection.*`;
      
      case 'generate-report':
        return `## 📋 Pre-Inspection Report\n\n**Property:** ${address}, ${city}, ${state}\n**Report Date:** ${new Date().toLocaleDateString()}\n\n---\n\n### Property Overview\n| Attribute | Value |\n|-----------|-------|\n| Roof Area | ${roofSize.toLocaleString()} sq ft |\n| Pitch | ${roofPitch} |\n| Material | ${material} |\n${roofAge ? `| Age | ~${roofAge} years |` : ''}\n\n### Cost Analysis\n- **Low Estimate:** $${estimatedCost.min.toLocaleString()}\n- **High Estimate:** $${estimatedCost.max.toLocaleString()}\n- **Cost per sq ft:** $${(avgCost / roofSize).toFixed(2)}\n\n### Next Steps\n1. ✅ Preliminary assessment complete\n2. ⏳ Schedule professional inspection\n3. ⏳ Obtain contractor quotes\n4. ⏳ Review financing options\n\n${concerns && concerns.length > 0 ? `### Reported Concerns\n${concerns.map(c => `- ${c}`).join('\n')}` : ''}`;
      
      case 'material-recommendation':
        return `## 🏠 Material Recommendations\n\n**For:** ${city}, ${state}\n\n### Top Recommendations:\n\n**1. Architectural Asphalt Shingles** ⭐\n- Best value for most homes\n- 25-30 year warranty\n- Wide color selection\n- Est. Cost: $${Math.round(roofSize * 5).toLocaleString()} - $${Math.round(roofSize * 8).toLocaleString()}\n\n**2. Metal Roofing**\n- Excellent durability (50+ years)\n- Energy efficient\n- Higher upfront cost\n- Est. Cost: $${Math.round(roofSize * 10).toLocaleString()} - $${Math.round(roofSize * 18).toLocaleString()}\n\n**3. Premium Options**\n- Slate: $${Math.round(roofSize * 20).toLocaleString()}+\n- Clay Tile: $${Math.round(roofSize * 15).toLocaleString()}+\n\n### Climate Considerations\nBased on your location, consider materials that handle local weather conditions well.`;
      
      case 'cost-breakdown':
        const laborCost = Math.round(avgCost * 0.6);
        const materialCost = Math.round(avgCost * 0.35);
        const permitCost = Math.round(avgCost * 0.05);
        return `## 💰 Detailed Cost Breakdown\n\n**Property:** ${address}\n**Total Estimated:** $${avgCost.toLocaleString()}\n\n---\n\n### Cost Components\n\n| Category | Percentage | Estimated Cost |\n|----------|------------|----------------|\n| Labor | 60% | $${laborCost.toLocaleString()} |\n| Materials | 35% | $${materialCost.toLocaleString()} |\n| Permits & Disposal | 5% | $${permitCost.toLocaleString()} |\n| **Total** | 100% | **$${avgCost.toLocaleString()}** |\n\n### Price Range Explained\n- **Low ($${estimatedCost.min.toLocaleString()}):** Basic materials, simple roof\n- **High ($${estimatedCost.max.toLocaleString()}):** Premium materials, complex roof\n\n### Financing Options\n- 0% financing available (12-18 months)\n- Home equity loans\n- Insurance claims (if storm damage)`;
      
      default:
        return 'Select an analysis type above.';
    }
  };

  const fetchAnalysis = async (type: AnalysisType) => {
    setIsLoading(true);
    setError(null);
    setActiveTab(type);
    
    // Simulate loading for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    try {
      const analysisResult = generateLocalAnalysis(type);
      setAnalysis(analysisResult);
      if (onAnalysisComplete) {
        onAnalysisComplete(analysisResult);
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError('Unable to generate analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (analysis) {
      navigator.clipboard.writeText(analysis);
    }
  };

  const downloadReport = () => {
    if (!analysis) return;
    
    const blob = new Blob([analysis], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roof-report-${roofData.address.replace(/\s+/g, '-')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-morphism rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">AI Roof Analysis</h3>
            <p className="text-sm text-slate-400">Powered by advanced AI for professional insights</p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => fetchAnalysis(tab.id)}
              disabled={isLoading}
              className={`p-3 rounded-xl text-left transition-all ${
                activeTab === tab.id
                  ? 'bg-amber-500/20 border border-amber-500/50'
                  : 'bg-slate-800/50 border border-slate-700/50 hover:border-slate-600'
              } disabled:opacity-50`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{tab.icon}</span>
                <span className={`font-medium text-sm ${activeTab === tab.id ? 'text-amber-400' : 'text-white'}`}>
                  {tab.label}
                </span>
              </div>
              <p className="text-xs text-slate-500">{tab.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-slate-700 rounded-full"></div>
              <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full absolute top-0 left-0 animate-spin"></div>
            </div>
            <p className="mt-4 text-slate-400">Generating {tabs.find(t => t.id === activeTab)?.label}...</p>
            <p className="text-xs text-slate-500 mt-2">This may take a few seconds</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={() => fetchAnalysis(activeTab)}
              className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : analysis ? (
          <div>
            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mb-4">
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 text-sm bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </button>
              <button
                onClick={downloadReport}
                className="px-4 py-2 text-sm bg-amber-500 text-slate-900 rounded-lg hover:bg-amber-400 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download
              </button>
            </div>

            {/* Analysis Content */}
            <div className="prose prose-invert prose-amber max-w-none">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 overflow-auto max-h-[600px]">
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => <h1 className="text-2xl font-bold text-white mb-4">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-xl font-bold text-amber-400 mt-6 mb-3">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-lg font-semibold text-white mt-4 mb-2">{children}</h3>,
                    h4: ({ children }) => <h4 className="text-md font-medium text-slate-300 mt-3 mb-2">{children}</h4>,
                    p: ({ children }) => <p className="text-slate-300 mb-3 leading-relaxed">{children}</p>,
                    ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-4 text-slate-300">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-4 text-slate-300">{children}</ol>,
                    li: ({ children }) => <li className="text-slate-300">{children}</li>,
                    strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
                    em: ({ children }) => <em className="text-amber-300">{children}</em>,
                    table: ({ children }) => (
                      <div className="overflow-x-auto my-4">
                        <table className="min-w-full divide-y divide-slate-700">{children}</table>
                      </div>
                    ),
                    thead: ({ children }) => <thead className="bg-slate-800">{children}</thead>,
                    tbody: ({ children }) => <tbody className="divide-y divide-slate-700">{children}</tbody>,
                    tr: ({ children }) => <tr>{children}</tr>,
                    th: ({ children }) => (
                      <th className="px-4 py-2 text-left text-sm font-semibold text-amber-400">{children}</th>
                    ),
                    td: ({ children }) => (
                      <td className="px-4 py-2 text-sm text-slate-300">{children}</td>
                    ),
                    hr: () => <hr className="my-6 border-slate-700" />,
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-amber-500 pl-4 my-4 text-slate-400 italic">
                        {children}
                      </blockquote>
                    ),
                    code: ({ children }) => (
                      <code className="bg-slate-900 text-amber-400 px-2 py-1 rounded text-sm">{children}</code>
                    ),
                  }}
                >
                  {analysis}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h4 className="text-lg font-medium text-white mb-2">Ready for Analysis</h4>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              Select an analysis type above to get AI-powered insights about your roofing project.
            </p>
            <button
              onClick={() => fetchAnalysis('analyze-roof')}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              Generate Pro Assessment
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      {analysis && (
        <div className="px-6 py-4 bg-slate-800/30 border-t border-slate-700/50">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Analysis generated for {roofData.address}, {roofData.city}</span>
            <span>Powered by AI • Not a substitute for professional inspection</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRoofAnalysis;
