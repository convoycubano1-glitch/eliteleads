// Lead Status Types
export type LeadStatus = 
  | 'received'      // Form submitted
  | 'analysis'      // Analyzing business
  | 'strategy'      // Strategy ready
  | 'consultation'  // Call scheduled
  | 'proposal'      // Proposal sent
  | 'contract'      // Contract signed
  | 'live'          // Campaign active
  | 'results';      // Generating leads

// Email Sequence Types
export type EmailType = 
  | 'welcome'
  | 'strategy'
  | 'appointment'
  | 'tips'
  | 'reminder'
  | 'lastChance';

export interface EmailRecord {
  type: EmailType;
  sent: boolean;
  sentAt?: Date;
  scheduledAt?: Date;
  opened?: boolean;
  openedAt?: Date;
  clicked?: boolean;
  clickedAt?: Date;
}

export interface TimelineEvent {
  step: LeadStatus;
  title: string;
  description: string;
  completedAt?: Date;
  estimatedAt?: Date;
}

export interface LeadTracking {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  status: LeadStatus;
  createdAt: Date;
  updatedAt: Date;
  emailSequence: EmailRecord[];
  timeline: TimelineEvent[];
  assignedTo?: string;
  notes?: string[];
  aiStrategy?: string;
}

// Status Configuration
export interface StatusConfig {
  id: LeadStatus;
  label: string;
  description: string;
  icon: string;
  color: string;
  estimatedDays: number;
}

export const STATUS_CONFIG: StatusConfig[] = [
  {
    id: 'received',
    label: 'Lead Received',
    description: 'Your information has been received and is being processed.',
    icon: '📥',
    color: 'emerald',
    estimatedDays: 0
  },
  {
    id: 'analysis',
    label: 'Business Analysis',
    description: 'Our AI is analyzing your market and competition.',
    icon: '🔍',
    color: 'blue',
    estimatedDays: 1
  },
  {
    id: 'strategy',
    label: 'Strategy Ready',
    description: 'Your personalized marketing strategy is complete.',
    icon: '📊',
    color: 'purple',
    estimatedDays: 2
  },
  {
    id: 'consultation',
    label: 'Consultation Call',
    description: 'Schedule your strategy review call with our experts.',
    icon: '📞',
    color: 'amber',
    estimatedDays: 3
  },
  {
    id: 'proposal',
    label: 'Proposal Sent',
    description: 'Review your custom proposal and pricing.',
    icon: '📝',
    color: 'orange',
    estimatedDays: 5
  },
  {
    id: 'contract',
    label: 'Contract Signed',
    description: 'Welcome aboard! Setting up your campaigns.',
    icon: '✍️',
    color: 'pink',
    estimatedDays: 7
  },
  {
    id: 'live',
    label: 'Campaign Live',
    description: 'Your lead generation campaigns are now active.',
    icon: '🚀',
    color: 'rose',
    estimatedDays: 10
  },
  {
    id: 'results',
    label: 'Getting Results',
    description: 'Leads are flowing in! Check your dashboard.',
    icon: '📈',
    color: 'green',
    estimatedDays: 14
  }
];

// Email Sequence Configuration
export interface EmailSequenceConfig {
  type: EmailType;
  subject: string;
  delay: number; // in hours
  description: string;
}

export const EMAIL_SEQUENCE_CONFIG: EmailSequenceConfig[] = [
  {
    type: 'welcome',
    subject: 'Welcome to RoofingLeads! 🎉',
    delay: 0,
    description: 'Immediate welcome email with confirmation'
  },
  {
    type: 'strategy',
    subject: 'Your Custom Marketing Strategy is Ready 📊',
    delay: 1,
    description: 'AI-generated strategy delivery'
  },
  {
    type: 'appointment',
    subject: 'Let\'s Talk About Your Growth 📞',
    delay: 24,
    description: 'Consultation call invitation'
  },
  {
    type: 'tips',
    subject: '5 Tips to Get More Roofing Leads 💡',
    delay: 72,
    description: 'Value-add content if no response'
  },
  {
    type: 'reminder',
    subject: 'Quick Reminder: Your Strategy is Waiting ⏰',
    delay: 120,
    description: 'Gentle reminder with special offer'
  },
  {
    type: 'lastChance',
    subject: 'Last Chance: Exclusive 20% Off 🎯',
    delay: 168,
    description: 'Final follow-up with discount'
  }
];
