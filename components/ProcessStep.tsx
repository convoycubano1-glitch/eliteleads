import React from 'react';
import { LeadStatus, StatusConfig, STATUS_CONFIG } from '../types/tracking';

interface ProcessStepProps {
  config: StatusConfig;
  isCompleted: boolean;
  isCurrent: boolean;
  isPending: boolean;
  completedAt?: Date;
  estimatedAt?: Date;
  isLast: boolean;
}

const ProcessStep: React.FC<ProcessStepProps> = ({
  config,
  isCompleted,
  isCurrent,
  isPending,
  completedAt,
  estimatedAt,
  isLast
}) => {
  const getStatusColor = () => {
    if (isCompleted) return 'bg-emerald-500';
    if (isCurrent) return 'bg-amber-500 animate-pulse';
    return 'bg-slate-700';
  };

  const getLineColor = () => {
    if (isCompleted) return 'bg-emerald-500';
    return 'bg-slate-700';
  };

  const getIconBgColor = () => {
    if (isCompleted) return 'bg-emerald-500/20 border-emerald-500';
    if (isCurrent) return 'bg-amber-500/20 border-amber-500';
    return 'bg-slate-800 border-slate-700';
  };

  const getTextColor = () => {
    if (isCompleted) return 'text-emerald-400';
    if (isCurrent) return 'text-amber-400';
    return 'text-slate-500';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="relative flex gap-6">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-6 top-14 w-0.5 h-full -translate-x-1/2">
          <div className={`w-full h-full ${getLineColor()} transition-colors duration-500`}></div>
        </div>
      )}
      
      {/* Icon */}
      <div className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-500 ${getIconBgColor()}`}>
        {isCompleted ? (
          <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        ) : isCurrent ? (
          <span className="text-2xl animate-bounce">{config.icon}</span>
        ) : (
          <span className="text-2xl grayscale opacity-50">{config.icon}</span>
        )}
      </div>
      
      {/* Content */}
      <div className={`flex-1 pb-12 transition-all duration-500 ${isPending ? 'opacity-50' : ''}`}>
        <div className="flex items-center gap-3 mb-2">
          <h3 className={`text-lg font-bold ${getTextColor()}`}>
            {config.label}
          </h3>
          {isCurrent && (
            <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-xs font-bold rounded-full animate-pulse">
              IN PROGRESS
            </span>
          )}
          {isCompleted && (
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full">
              COMPLETED
            </span>
          )}
        </div>
        
        <p className="text-slate-400 text-sm mb-3">{config.description}</p>
        
        {completedAt && (
          <p className="text-emerald-400 text-xs flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Completed on {formatDate(completedAt)}
          </p>
        )}
        
        {!isCompleted && estimatedAt && (
          <p className="text-slate-500 text-xs flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Estimated: {formatDate(estimatedAt)}
          </p>
        )}
        
        {isCurrent && (
          <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <p className="text-amber-200 text-sm">
              We're currently working on this step. You'll receive an email notification when it's complete.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProcessStep;
