import React from 'react';
import { LeadTracking, LeadStatus, STATUS_CONFIG, TimelineEvent } from '../types/tracking';
import ProcessStep from './ProcessStep';

interface TrackingTimelineProps {
  lead: LeadTracking;
}

const TrackingTimeline: React.FC<TrackingTimelineProps> = ({ lead }) => {
  const statusOrder: LeadStatus[] = [
    'received', 'analysis', 'strategy', 'consultation', 
    'proposal', 'contract', 'live', 'results'
  ];
  
  const currentStatusIndex = statusOrder.indexOf(lead.status);
  
  const getStepData = (status: LeadStatus, index: number) => {
    const isCompleted = index < currentStatusIndex;
    const isCurrent = index === currentStatusIndex;
    const isPending = index > currentStatusIndex;
    
    const timelineEvent = lead.timeline.find(t => t.step === status);
    const config = STATUS_CONFIG.find(s => s.id === status)!;
    
    // Calculate estimated date based on creation date and estimated days
    const estimatedDate = new Date(lead.createdAt);
    estimatedDate.setDate(estimatedDate.getDate() + config.estimatedDays);
    
    return {
      isCompleted,
      isCurrent,
      isPending,
      completedAt: timelineEvent?.completedAt,
      estimatedAt: !isCompleted ? estimatedDate : undefined
    };
  };

  // Calculate overall progress
  const progress = ((currentStatusIndex + 1) / statusOrder.length) * 100;

  return (
    <div className="relative">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-slate-400">Overall Progress</span>
          <span className="text-sm font-bold text-amber-400">{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {statusOrder.map((status, index) => {
          const config = STATUS_CONFIG.find(s => s.id === status)!;
          const stepData = getStepData(status, index);
          
          return (
            <ProcessStep
              key={status}
              config={config}
              isCompleted={stepData.isCompleted}
              isCurrent={stepData.isCurrent}
              isPending={stepData.isPending}
              completedAt={stepData.completedAt}
              estimatedAt={stepData.estimatedAt}
              isLast={index === statusOrder.length - 1}
            />
          );
        })}
      </div>

      {/* Completion Message */}
      {lead.status === 'results' && (
        <div className="mt-8 p-6 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-500/30 rounded-2xl text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h3 className="text-xl font-bold text-emerald-400 mb-2">Congratulations!</h3>
          <p className="text-slate-300">
            Your campaign is live and generating leads. Check your dashboard for real-time updates!
          </p>
        </div>
      )}
    </div>
  );
};

export default TrackingTimeline;
