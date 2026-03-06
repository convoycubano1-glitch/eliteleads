import React from 'react';
import { Link } from 'react-router-dom';

interface LegalDisclaimerProps {
  variant?: 'minimal' | 'standard' | 'full';
  showCheckbox?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

// Minimal disclaimer for small spaces
export const MinimalDisclaimer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <p className={`text-xs text-slate-500 ${className}`}>
    By submitting, you agree to our{' '}
    <Link to="/terms-of-service" className="text-amber-500 hover:underline" target="_blank">Terms</Link>
    {' '}and{' '}
    <Link to="/privacy-policy" className="text-amber-500 hover:underline" target="_blank">Privacy Policy</Link>.
    We provide access to opportunities, not guaranteed outcomes.
  </p>
);

// Standard disclaimer with key points
export const StandardDisclaimer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`text-xs text-slate-500 space-y-1 ${className}`}>
    <p>
      By submitting this form, you agree to our{' '}
      <Link to="/terms-of-service" className="text-amber-500 hover:underline" target="_blank">Terms of Service</Link>
      {' '}and{' '}
      <Link to="/privacy-policy" className="text-amber-500 hover:underline" target="_blank">Privacy Policy</Link>.
    </p>
    <p className="text-slate-600">
      ⚠️ All estimates are approximate and for informational purposes only. We do not guarantee specific results, 
      sales, or project outcomes. Actual prices may vary based on inspection and market conditions.
    </p>
  </div>
);

// Full disclaimer with checkbox for important forms
export const FullDisclaimer: React.FC<{
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}> = ({ checked = false, onCheckedChange, className = '' }) => (
  <div className={`bg-slate-800/50 rounded-xl p-4 border border-slate-700 ${className}`}>
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        className="mt-1 w-4 h-4 rounded border-slate-600 bg-slate-700 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-900"
      />
      <div className="text-xs text-slate-400 space-y-2">
        <p>
          <strong className="text-slate-300">I understand and agree that:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 text-slate-500">
          <li>EliteLeads provides access to opportunities and systems, not guaranteed outcomes</li>
          <li>All estimates, projections, and AI recommendations are for informational purposes only</li>
          <li>I am responsible for my own business compliance, licensing, and regulations</li>
          <li>All payments are non-refundable as stated in the Terms of Service</li>
          <li>I consent to data processing and AI analysis as described in the Privacy Policy</li>
        </ul>
        <p className="text-slate-500">
          By checking this box, I confirm I have read and agree to the{' '}
          <Link to="/terms-of-service" className="text-amber-500 hover:underline" target="_blank">Terms of Service</Link>
          {' '}and{' '}
          <Link to="/privacy-policy" className="text-amber-500 hover:underline" target="_blank">Privacy Policy</Link>.
        </p>
      </div>
    </label>
  </div>
);

// AI Tool Disclaimer for calculators and AI-powered features
export const AIToolDisclaimer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`bg-amber-500/5 border border-amber-500/20 rounded-lg p-3 ${className}`}>
    <div className="flex items-start gap-2">
      <span className="text-amber-500">⚠️</span>
      <div className="text-xs text-slate-400">
        <p className="font-medium text-amber-400 mb-1">Important Disclaimer</p>
        <p>
          This AI-powered tool provides <strong className="text-white">estimates for informational purposes only</strong>. 
          Actual costs, measurements, and conditions may vary significantly. We do not guarantee accuracy of calculations, 
          AI analysis, or recommendations. Always consult with a licensed professional for accurate assessments.
        </p>
      </div>
    </div>
  </div>
);

// Estimate/Quote Disclaimer
export const EstimateDisclaimer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <p className={`text-xs text-slate-500 italic ${className}`}>
    * Estimates are approximate and based on satellite imagery and average market prices. Actual costs depend on 
    roof condition, materials, labor, permits, and other factors. This is not a binding quote. Contact a licensed 
    contractor for an accurate assessment.
  </p>
);

// Lead Form Disclaimer for contractor landing pages
export const LeadFormDisclaimer: React.FC<{ businessName?: string; className?: string }> = ({ 
  businessName = 'this contractor', 
  className = '' 
}) => (
  <div className={`text-xs text-slate-500 space-y-1 ${className}`}>
    <p>
      🔒 Your information is secure and will be shared with {businessName} to contact you about your project.
    </p>
    <p>
      By submitting, you agree to our{' '}
      <Link to="/terms-of-service" className="text-amber-500 hover:underline" target="_blank">Terms</Link>
      {' '}and{' '}
      <Link to="/privacy-policy" className="text-amber-500 hover:underline" target="_blank">Privacy Policy</Link>.
      EliteLeads is a platform connecting homeowners with contractors. We are not a party to any agreement 
      between you and the contractor.
    </p>
  </div>
);

// Main component with variant selection
const LegalDisclaimer: React.FC<LegalDisclaimerProps> = ({
  variant = 'minimal',
  showCheckbox = false,
  checked = false,
  onCheckedChange,
  className = ''
}) => {
  if (showCheckbox) {
    return <FullDisclaimer checked={checked} onCheckedChange={onCheckedChange} className={className} />;
  }

  switch (variant) {
    case 'full':
      return <FullDisclaimer checked={checked} onCheckedChange={onCheckedChange} className={className} />;
    case 'standard':
      return <StandardDisclaimer className={className} />;
    case 'minimal':
    default:
      return <MinimalDisclaimer className={className} />;
  }
};

export default LegalDisclaimer;
