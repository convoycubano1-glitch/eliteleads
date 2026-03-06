
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Industry, LeadFormData } from '../types';

interface LeadFormProps {
  onSubmit: (data: LeadFormData) => void;
  isLoading: boolean;
}

const LeadForm: React.FC<LeadFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: Industry.ROOFING,
    monthlyRevenue: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputStyles = "w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-amber-500/50 transition-colors placeholder:text-slate-600 text-sm";
  const labelStyles = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelStyles}>Full Name</label>
          <input 
            type="text" 
            required 
            placeholder="John Doe"
            className={inputStyles}
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className={labelStyles}>Company Name</label>
          <input 
            type="text" 
            required 
            placeholder="Doe Roofing Co."
            className={inputStyles}
            value={formData.company}
            onChange={e => setFormData({...formData, company: e.target.value})}
          />
        </div>
      </div>

      <div>
        <label className={labelStyles}>Industry</label>
        <select 
          className={inputStyles}
          value={formData.industry}
          onChange={e => setFormData({...formData, industry: e.target.value as Industry})}
        >
          {Object.values(Industry).map(i => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelStyles}>Email Address</label>
          <input 
            type="email" 
            required 
            placeholder="john@company.com"
            className={inputStyles}
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div>
          <label className={labelStyles}>WhatsApp / Phone</label>
          <input 
            type="tel" 
            required 
            placeholder="+1 (555) 000-0000"
            className={inputStyles}
            value={formData.phone}
            onChange={e => setFormData({...formData, phone: e.target.value})}
          />
        </div>
      </div>

      <div>
        <label className={labelStyles}>Current Monthly Revenue</label>
        <select 
          required
          className={inputStyles}
          value={formData.monthlyRevenue}
          onChange={e => setFormData({...formData, monthlyRevenue: e.target.value})}
        >
          <option value="">Select a range</option>
          <option value="0 - 10k">$0 - $10,000</option>
          <option value="10k - 50k">$10,000 - $50,000</option>
          <option value="50k - 150k">$50,000 - $150,000</option>
          <option value="150k+">$150,000+</option>
        </select>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-black py-4 rounded-xl transition-all shadow-xl shadow-amber-500/20 mt-4 uppercase tracking-wide flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing your Business...
          </>
        ) : 'Get AI Growth Plan'}
      </button>
      <div className="text-[10px] text-center text-slate-500 mt-4 space-y-1">
        <p>
          By submitting, you agree to our{' '}
          <Link to="/terms-of-service" className="text-amber-500 hover:underline">Terms of Service</Link>
          {' '}and{' '}
          <Link to="/privacy-policy" className="text-amber-500 hover:underline">Privacy Policy</Link>.
        </p>
        <p className="text-slate-600">
          We provide access to opportunities and systems, not guaranteed business outcomes.
        </p>
      </div>
    </form>
  );
};

export default LeadForm;
