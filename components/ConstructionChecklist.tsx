import React, { useState } from 'react';
import { ClipboardCheck, Download, CheckCircle, AlertCircle, ArrowRight, FileText } from 'lucide-react';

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
  projectType: string;
}

interface ConstructionChecklistProps {
  onComplete?: (data: FormData & { completedItems: string[]; score: number }) => void;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Planning Phase
  { id: 'budget', category: 'Planning', title: 'Set a Realistic Budget', description: 'Include 15-20% contingency for unexpected costs', priority: 'high' },
  { id: 'permits', category: 'Planning', title: 'Research Permit Requirements', description: 'Contact local building department for requirements', priority: 'high' },
  { id: 'timeline', category: 'Planning', title: 'Establish Project Timeline', description: 'Account for material lead times and weather delays', priority: 'high' },
  { id: 'scope', category: 'Planning', title: 'Define Project Scope in Writing', description: 'Document exactly what work will be done', priority: 'high' },
  
  // Contractor Selection
  { id: 'quotes', category: 'Contractor Selection', title: 'Get 3+ Written Quotes', description: 'Compare detailed bids from licensed contractors', priority: 'high' },
  { id: 'license', category: 'Contractor Selection', title: 'Verify Contractor License', description: 'Check with state licensing board', priority: 'high' },
  { id: 'insurance', category: 'Contractor Selection', title: 'Request Insurance Certificates', description: 'Verify liability and workers comp coverage', priority: 'high' },
  { id: 'references', category: 'Contractor Selection', title: 'Check References & Reviews', description: 'Contact past clients and check online reviews', priority: 'medium' },
  
  // Pre-Construction
  { id: 'contract', category: 'Pre-Construction', title: 'Sign Detailed Contract', description: 'Include scope, timeline, payment schedule, warranties', priority: 'high' },
  { id: 'utilities', category: 'Pre-Construction', title: 'Mark Utility Lines', description: 'Call 811 to have underground utilities marked', priority: 'high' },
  { id: 'neighbors', category: 'Pre-Construction', title: 'Notify Neighbors', description: 'Inform neighbors about upcoming work and timeline', priority: 'low' },
  { id: 'storage', category: 'Pre-Construction', title: 'Arrange Material Storage', description: 'Designate area for materials and dumpster', priority: 'medium' },
  
  // During Construction
  { id: 'communication', category: 'During Construction', title: 'Establish Communication Plan', description: 'Set up regular check-ins with contractor', priority: 'medium' },
  { id: 'inspections', category: 'During Construction', title: 'Schedule Required Inspections', description: 'Know when inspections are needed', priority: 'high' },
  { id: 'changes', category: 'During Construction', title: 'Document Any Changes', description: 'Get all change orders in writing with costs', priority: 'high' },
];

const PROJECT_TYPES = [
  { id: 'kitchen', label: 'Kitchen Remodel' },
  { id: 'bathroom', label: 'Bathroom Renovation' },
  { id: 'addition', label: 'Home Addition' },
  { id: 'basement', label: 'Basement Finishing' },
  { id: 'whole-house', label: 'Whole House Remodel' },
  { id: 'other', label: 'Other Project' },
];

export const ConstructionChecklist: React.FC<ConstructionChecklistProps> = ({ onComplete }) => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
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
    if (score >= 80) return { text: "Excellent! You're well-prepared for your project.", color: 'text-green-600' };
    if (score >= 50) return { text: "Good progress! Complete remaining items before starting.", color: 'text-yellow-600' };
    return { text: "More preparation needed. Complete high-priority items first.", color: 'text-orange-600' };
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
    // Create printable content
    const content = `
PRE-CONSTRUCTION CHECKLIST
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
This checklist was generated by ConstructionLeads.
Connect with qualified contractors at roofingleads.space
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'construction-checklist.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const categories = [...new Set(CHECKLIST_ITEMS.map(item => item.category))];

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-8 text-white text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Checklist Saved!</h2>
            <p className="text-orange-100 mt-2">Your progress has been recorded</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-orange-600 mb-2">{score}%</div>
              <p className={`text-lg ${getScoreMessage().color}`}>{getScoreMessage().text}</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
              <h4 className="font-semibold text-orange-800 mb-2">What's Next?</h4>
              <p className="text-sm text-orange-700">
                A qualified contractor will contact you within 24 hours to help you complete 
                your preparation and discuss your project.
              </p>
            </div>

            <button
              onClick={generatePDF}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold transition-colors"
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
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Save Your Progress</h2>
            </div>
            <p className="text-orange-100">Get your personalized checklist and expert guidance</p>
          </div>

          <div className="p-6 space-y-4">
            <div className="bg-orange-50 rounded-xl p-4 text-center mb-6">
              <div className="text-3xl font-bold text-orange-600">{score}%</div>
              <div className="text-sm text-orange-700">Readiness Score</div>
            </div>

            <select
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
            >
              <option value="">Select Project Type</option>
              {PROJECT_TYPES.map(type => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none"
            />

            <p className="text-xs text-gray-500">
              By submitting, you agree to receive your personalized checklist and connect with qualified contractors. 
              Your information is secure and never shared without permission.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || !formData.phone || !formData.projectType || isSubmitting}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  formData.name && formData.email && formData.phone && formData.projectType && !isSubmitting
                    ? 'bg-orange-600 text-white hover:bg-orange-700'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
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
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardCheck className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Pre-Construction Checklist</h2>
          </div>
          <p className="text-orange-100">Complete these steps before starting your project</p>
          
          {/* Progress */}
          <div className="mt-6 bg-white/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Readiness Score</span>
              <span className="text-2xl font-bold">{score}%</span>
            </div>
            <div className="h-3 bg-white/30 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  score >= 80 ? 'bg-green-400' : score >= 50 ? 'bg-yellow-400' : 'bg-white'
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
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                {category}
              </h3>
              <div className="space-y-2">
                {CHECKLIST_ITEMS.filter(item => item.category === category).map(item => (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      checkedItems.includes(item.id)
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        checkedItems.includes(item.id)
                          ? 'border-green-500 bg-green-500'
                          : 'border-gray-300'
                      }`}>
                        {checkedItems.includes(item.id) && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${
                            checkedItems.includes(item.id) ? 'text-green-700 line-through' : 'text-gray-800'
                          }`}>
                            {item.title}
                          </span>
                          {item.priority === 'high' && (
                            <AlertCircle className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 border-t">
          <button
            onClick={() => setShowForm(true)}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition-colors"
          >
            Save Progress & Get Free Quotes
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConstructionChecklist;
