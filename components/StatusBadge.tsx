import React from 'react';
import { LeadStatus } from '../types/tracking';

interface StatusBadgeProps {
  status: LeadStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

const statusConfig: Record<LeadStatus, { label: string; icon: string; color: string; bgColor: string }> = {
  received: {
    label: 'Received',
    icon: '📥',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/20 border-emerald-500/30'
  },
  analysis: {
    label: 'Analyzing',
    icon: '🔍',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/20 border-blue-500/30'
  },
  strategy: {
    label: 'Strategy Ready',
    icon: '📊',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/20 border-purple-500/30'
  },
  consultation: {
    label: 'Consultation',
    icon: '📞',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/20 border-amber-500/30'
  },
  proposal: {
    label: 'Proposal Sent',
    icon: '📝',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/20 border-orange-500/30'
  },
  contract: {
    label: 'Contract Signed',
    icon: '✍️',
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/20 border-pink-500/30'
  },
  live: {
    label: 'Campaign Live',
    icon: '🚀',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/20 border-rose-500/30'
  },
  results: {
    label: 'Getting Results',
    icon: '📈',
    color: 'text-green-400',
    bgColor: 'bg-green-500/20 border-green-500/30'
  }
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', showIcon = true }) => {
  const config = statusConfig[status];
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${config.color} ${config.bgColor} ${sizeClasses[size]}`}>
      {showIcon && <span>{config.icon}</span>}
      <span>{config.label}</span>
    </span>
  );
};

export default StatusBadge;
