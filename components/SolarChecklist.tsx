import React, { useState } from 'react';
import { ClipboardCheck, Download, CheckCircle, AlertCircle, ArrowRight, Sun } from 'lucide-react';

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

interface SolarChecklistProps {
  onComplete?: (data: FormData & { completedItems: string[]; score: number }) => void;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Home Assessment
  { id: 'ownership', category: 'Home Assessment', title: 'Confirm Home Ownership', description: 'You must own your home to install solar panels', priority: 'high' },
  { id: 'roof_age', category: 'Home Assessment', title: 'Check Roof Age & Condition', description: 'Roof should have 15+ years of life remaining', priority: 'high' },
  { id: 'roof_space', category: 'Home Assessment', title: 'Measure Available Roof Space', description: 'Need 300-400 sq ft for average system', priority: 'high' },
  { id: 'sun_exposure', category: 'Home Assessment', title: 'Assess Sun Exposure', description: 'South-facing roof with minimal shade is ideal', priority: 'high' },
  
  // Financial Preparation
  { id: 'electric_bills', category: 'Financial Preparation', title: 'Gather 12 Months of Electric Bills', description: 'Helps size your system correctly', priority: 'high' },
  { id: 'credit_check', category: 'Financial Preparation', title: 'Check Your Credit Score', description: 'Most financing requires 650+ credit score', priority: 'medium' },
  { id: 'tax_liability', category: 'Financial Preparation', title: 'Verify Tax Liability', description: 'Needed to claim 30% federal tax credit', priority: 'medium' },
  { id: 'financing_options', category: 'Financial Preparation', title: 'Research Financing Options', description: 'Compare loans, leases, and cash purchase', priority: 'medium' },
  
  // Research & Planning
  { id: 'local_incentives', category: 'Research & Planning', title: 'Research Local Incentives', description: 'State rebates, SRECs, and utility programs', priority: 'medium' },
  { id: 'hoa_check', category: 'Research & Planning', title: 'Check HOA Restrictions', description: 'Some HOAs have solar panel guidelines', priority: 'medium' },
  { id: 'permits', category: 'Research & Planning', title: 'Understand Permit Requirements', description: 'Installer typically handles this', priority: 'low' },
  { id: 'net_metering', category: 'Research & Planning', title: 'Verify Net Metering Availability', description: 'Sell excess power back to grid', priority: 'medium' },
  
  // Getting Quotes
  { id: 'multiple_quotes', category: 'Getting Quotes', title: 'Get 3+ Installer Quotes', description: 'Compare pricing, equipment, and warranties', priority: 'high' },
  { id: 'check_reviews', category: 'Getting Quotes', title: 'Check Installer Reviews', description: 'Look for NABCEP certification and reviews', priority: 'high' },
  { id: 'compare_equipment', category: 'Getting Quotes', title: 'Compare Panel & Inverter Options', description: 'Higher efficiency may cost more but produce more', priority: 'medium' },
];

export const SolarChecklist: React.FC<SolarChecklistProps> = ({ onComplete }) => {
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
    if (score >= 80) return { text: "Excellent! You're ready to go solar.", color: 'text-green-400' };
    if (score >= 50) return { text: "Good progress! Complete remaining items for best results.", color: 'text-yellow-400' };
    return { text: "More preparation needed. Focus on high-priority items first.", color: 'text-orange-400' };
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
SOLAR READINESS CHECKLIST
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
This checklist was generated by SolarLeads.
Connect with qualified solar installers at roofingleads.space
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'solar-readiness-checklist.txt';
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
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-8 text-white text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Checklist Saved!</h2>
            <p className="text-yellow-100 mt-2">Your progress has been recorded</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-yellow-400 mb-2">{score}%</div>
              <p className={`text-lg ${getScoreMessage().color}`}>{getScoreMessage().text}</p>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
              <h4 className="font-semibold text-yellow-400 mb-2">What's Next?</h4>
              <p className="text-sm text-slate-300">
                A certified solar installer will contact you within 24 hours to help you complete 
                your preparation and schedule a free home assessment.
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
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Sun className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Save Your Progress</h2>
            </div>
            <p className="text-yellow-100">Get your personalized checklist and expert guidance</p>
          </div>

          <div className="p-6 space-y-4">
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 text-center mb-6">
              <div className="text-3xl font-bold text-yellow-400">{score}%</div>
              <div className="text-sm text-slate-300">Solar Ready</div>
            </div>

            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />
            <input
              type="text"
              placeholder="Home Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />

            <p className="text-xs text-slate-500">
              By submitting, you agree to receive your personalized checklist and connect with qualified installers.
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
                    ? 'bg-yellow-500 text-slate-900 hover:bg-yellow-400'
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
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardCheck className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Solar Readiness Checklist</h2>
          </div>
          <p className="text-yellow-100">Complete these steps before going solar</p>
          
          {/* Progress */}
          <div className="mt-6 bg-white/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Readiness Score</span>
              <span className="text-2xl font-bold">{score}%</span>
            </div>
            <div className="h-3 bg-white/30 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  score >= 80 ? 'bg-green-400' : score >= 50 ? 'bg-yellow-300' : 'bg-white'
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
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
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
                        : 'border-slate-700 hover:border-yellow-500/50 bg-slate-800'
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
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-yellow-500 text-slate-900 rounded-xl font-semibold hover:bg-yellow-400 transition-colors"
          >
            Save Progress & Get Free Quotes
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolarChecklist;
