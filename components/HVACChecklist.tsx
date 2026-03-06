import React, { useState } from 'react';
import { ClipboardCheck, Download, CheckCircle, AlertCircle, ArrowRight, Thermometer } from 'lucide-react';

interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface HVACChecklistProps {
  onComplete?: (data: FormData & { completedItems: string[]; score: number }) => void;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // System Assessment
  { id: 'age_check', category: 'System Assessment', title: 'Check System Age', description: 'Systems over 10-15 years may need replacement', priority: 'high' },
  { id: 'efficiency', category: 'System Assessment', title: 'Note Current Efficiency Rating', description: 'Compare SEER rating to modern standards (16+)', priority: 'high' },
  { id: 'repair_history', category: 'System Assessment', title: 'Review Repair History', description: 'Multiple repairs may indicate replacement need', priority: 'high' },
  { id: 'energy_bills', category: 'System Assessment', title: 'Gather Energy Bills', description: 'Last 12 months for comparison', priority: 'medium' },
  
  // Home Evaluation
  { id: 'home_size', category: 'Home Evaluation', title: 'Measure Home Square Footage', description: 'Accurate sizing is crucial for new system', priority: 'high' },
  { id: 'insulation', category: 'Home Evaluation', title: 'Check Insulation Quality', description: 'Poor insulation affects HVAC efficiency', priority: 'medium' },
  { id: 'ductwork', category: 'Home Evaluation', title: 'Inspect Ductwork', description: 'Look for leaks, damage, or poor design', priority: 'high' },
  { id: 'windows', category: 'Home Evaluation', title: 'Evaluate Windows & Doors', description: 'Drafts affect heating/cooling efficiency', priority: 'low' },
  
  // Budget & Financing
  { id: 'budget', category: 'Budget & Financing', title: 'Set Your Budget Range', description: 'New systems typically $5,000-$15,000+', priority: 'high' },
  { id: 'financing', category: 'Budget & Financing', title: 'Research Financing Options', description: '0% financing and payment plans available', priority: 'medium' },
  { id: 'rebates', category: 'Budget & Financing', title: 'Check Available Rebates', description: 'Utility and manufacturer incentives', priority: 'medium' },
  { id: 'tax_credits', category: 'Budget & Financing', title: 'Research Tax Credits', description: 'Energy-efficient upgrades may qualify', priority: 'medium' },
  
  // Getting Quotes
  { id: 'multiple_quotes', category: 'Getting Quotes', title: 'Get 3+ Contractor Quotes', description: 'Compare pricing, equipment, and warranties', priority: 'high' },
  { id: 'check_licenses', category: 'Getting Quotes', title: 'Verify Contractor Licenses', description: 'Ensure proper licensing and insurance', priority: 'high' },
  { id: 'read_reviews', category: 'Getting Quotes', title: 'Read Customer Reviews', description: 'Check BBB, Google, and Yelp ratings', priority: 'medium' },
];

export const HVACChecklist: React.FC<HVACChecklistProps> = ({ onComplete }) => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleItem = (id: string) => {
    setCheckedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const score = Math.round((checkedItems.length / CHECKLIST_ITEMS.length) * 100);
  
  const getScoreMessage = () => {
    if (score >= 80) return { text: "Excellent! You're well-prepared for an HVAC upgrade.", color: 'text-green-400' };
    if (score >= 50) return { text: "Good progress! Complete remaining items for best results.", color: 'text-blue-400' };
    return { text: "More preparation needed. Focus on high-priority items.", color: 'text-orange-400' };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    if (onComplete) {
      onComplete({ ...formData, completedItems: checkedItems, score });
    }
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const generatePDF = () => {
    const content = `
HVAC REPLACEMENT READINESS CHECKLIST
Generated for: ${formData.name || 'Homeowner'}
Date: ${new Date().toLocaleDateString()}
Readiness Score: ${score}%

${Object.entries(
  CHECKLIST_ITEMS.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>)
).map(([category, items]) => `
${category.toUpperCase()}
${'-'.repeat(50)}
${items.map(item => `[${checkedItems.includes(item.id) ? 'X' : ' '}] ${item.title}
    ${item.description}
`).join('')}
`).join('')}

---
This checklist was generated by HVACLeads.
Connect with qualified HVAC contractors at roofingleads.space
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hvac-replacement-checklist.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const categories = [...new Set(CHECKLIST_ITEMS.map(item => item.category))];

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-8 text-white text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Checklist Saved!</h2>
            <p className="text-blue-100 mt-2">Your progress has been recorded</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-400 mb-2">{score}%</div>
              <p className={`text-lg ${getScoreMessage().color}`}>{getScoreMessage().text}</p>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <h4 className="font-semibold text-blue-400 mb-2">What's Next?</h4>
              <p className="text-sm text-slate-300">
                A licensed HVAC contractor will contact you within 24 hours to help you complete 
                your preparation and provide a free in-home assessment.
              </p>
            </div>

            <button
              onClick={generatePDF}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl font-semibold text-white transition-colors"
            >
              <Download className="w-5 h-5" />
              Download Checklist
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Thermometer className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Save Your Progress</h2>
            </div>
            <p className="text-blue-100">Get your personalized checklist and expert guidance</p>
          </div>

          <div className="p-6 space-y-4">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-center mb-6">
              <div className="text-3xl font-bold text-blue-400">{score}%</div>
              <div className="text-sm text-slate-300">HVAC Ready</div>
            </div>

            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />
            <input
              type="text"
              placeholder="Home Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />

            <p className="text-xs text-slate-500">
              By submitting, you agree to receive your checklist and connect with licensed contractors.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 px-6 py-3 border-2 border-slate-700 rounded-xl font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  formData.name && formData.email && formData.phone && !isSubmitting
                    ? 'bg-blue-500 text-white hover:bg-blue-400'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? 'Saving...' : 'Save & Get Quotes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardCheck className="w-8 h-8" />
            <h2 className="text-2xl font-bold">HVAC Replacement Checklist</h2>
          </div>
          <p className="text-blue-100">Prepare for your HVAC upgrade</p>
          
          {/* Progress */}
          <div className="mt-6 bg-white/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Readiness Score</span>
              <span className="text-2xl font-bold">{score}%</span>
            </div>
            <div className="h-3 bg-white/30 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  score >= 80 ? 'bg-green-400' : score >= 50 ? 'bg-blue-300' : 'bg-white'
                }`}
                style={{ width: `${score}%` }}
              />
            </div>
            <p className="text-sm mt-2 opacity-90">{checkedItems.length} of {CHECKLIST_ITEMS.length} items completed</p>
          </div>
        </div>

        {/* Checklist */}
        <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
          {categories.map(category => (
            <div key={category}>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                {category}
              </h3>
              <div className="space-y-2">
                {CHECKLIST_ITEMS.filter(item => item.category === category).map(item => (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      checkedItems.includes(item.id)
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-slate-700 hover:border-blue-500/50 bg-slate-800'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        checkedItems.includes(item.id)
                          ? 'border-green-500 bg-green-500'
                          : 'border-slate-600'
                      }`}>
                        {checkedItems.includes(item.id) && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${
                            checkedItems.includes(item.id) ? 'text-green-400 line-through' : 'text-white'
                          }`}>
                            {item.title}
                          </span>
                          {item.priority === 'high' && (
                            <AlertCircle className="w-4 h-4 text-red-400" />
                          )}
                        </div>
                        <p className="text-sm text-slate-400 mt-1">{item.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-800/50 border-t border-slate-700">
          <button
            onClick={() => setShowForm(true)}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-400 transition-colors"
          >
            Save Progress & Get Free Quotes
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HVACChecklist;
