
import React, { useState } from 'react';

const faqs = [
  {
    question: "Are these leads exclusive to my company?",
    answer: "Yes. Unlike other platforms, we never resell the same lead. Once a lead is generated through our system for your territory, it belongs exclusively to you."
  },
  {
    question: "How are the leads pre-qualified?",
    answer: "We use a multi-step verification process including digital intent filtering and, in many cases, a quick phone verification to ensure the homeowner has a project and a realistic budget."
  },
  {
    question: "Do I have to sign a long-term contract?",
    answer: "No. We believe in our results. Most of our clients work on a month-to-month basis or per-lead budget. If we don't deliver, you don't stay."
  },
  {
    question: "Can you integrate with my CRM?",
    answer: "Absolutely. We support direct integrations with Jobber, Buildertrend, RoofSnap, Salesforce, and many other industry-standard tools via Zapier or Direct API."
  },
  {
    question: "What is the average cost per lead?",
    answer: "Costs vary depending on your industry and market competition. However, we focus on the Cost Per Acquisition (CPA) to ensure your ROI remains high."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Frequently Asked <span className="gradient-text">Questions</span></h2>
        <p className="text-slate-400">Everything you need to know about scaling your contracting business with us.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx} 
            className={`glass-morphism rounded-2xl overflow-hidden transition-all duration-300 border ${openIndex === idx ? 'border-amber-500/50' : 'border-white/5'}`}
          >
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full p-6 text-left flex justify-between items-center hover:bg-white/[0.02]"
            >
              <span className="font-bold text-lg">{faq.question}</span>
              <svg 
                className={`w-5 h-5 transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-amber-500' : 'text-slate-500'}`} 
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div 
              className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === idx ? 'max-h-48' : 'max-h-0'}`}
            >
              <div className="p-6 pt-0 text-slate-400 text-sm leading-relaxed border-t border-white/5">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
