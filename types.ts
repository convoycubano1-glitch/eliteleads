
export enum Industry {
  ROOFING = 'Roofing',
  CONSTRUCTION = 'General Construction',
  POOLS = 'Swimming Pools',
  SOLAR = 'Solar Energy',
  HVAC = 'HVAC Services',
  LANDSCAPING = 'Landscaping',
  REMODELING = 'Remodeling'
}

export interface LeadFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: Industry;
  monthlyRevenue: string;
}

export interface AIStrategyResponse {
  summary: string;
  keySteps: string[];
  estimatedGrowth: string;
  marketInsight: string;
  strategy?: string; // Full strategy text for storage
}

// ============================================
// FREE LANDING PAGE SYSTEM TYPES
// ============================================

export interface ContractorProfile {
  id?: string;
  // Basic Info
  businessName: string;
  slug: string; // URL-friendly unique identifier
  ownerName: string;
  email: string;
  phone: string;
  niche: Industry;
  
  // Location
  city: string;
  state: string;
  serviceArea: string; // e.g., "50 miles radius"
  
  // Branding
  tagline: string;
  description: string;
  primaryColor: string;
  logoUrl?: string;
  
  // Social & Links
  website?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  googleBusinessUrl?: string;
  
  // Trust Elements
  yearsInBusiness: number;
  licenseNumber?: string;
  isInsured: boolean;
  isBonded: boolean;
  
  // Services (list of services they offer)
  services: string[];
  
  // Gallery
  galleryImages?: string[];
  
  // Testimonials
  testimonials?: ContractorTestimonial[];
  
  // FAQ
  faqs?: { question: string; answer: string }[];
  
  // Video
  videoUrl?: string; // YouTube or Vimeo URL
  
  // Trust Badges (certifications, associations)
  badges?: { name: string; imageUrl?: string }[];
  
  // Financing
  offerFinancing: boolean;
  financingText?: string;
  
  // Urgency/Scarcity
  showUrgency: boolean;
  urgencyText?: string;
  spotsAvailable?: number;
  
  // Service Areas (cities list)
  serviceCities?: string[];
  
  // Settings
  showCalculator: boolean;
  showWhatsApp: boolean;
  whatsappNumber?: string;
  calendlyUrl?: string;
  showFAQ: boolean;
  showGallery: boolean;
  showTestimonials: boolean;
  showVideo: boolean;
  showBadges: boolean;
  showServiceAreas: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  isPremium: boolean;
  leadCount: number;
  viewCount: number;
}

export interface ContractorTestimonial {
  id: string;
  customerName: string;
  rating: number; // 1-5
  review: string;
  projectType?: string;
  date: string;
}

export interface ContractorLead {
  id?: string;
  contractorId: string;
  contractorSlug: string;
  
  // Lead Info
  name: string;
  email: string;
  phone: string;
  
  // Project Details
  projectType: string;
  projectDescription: string;
  estimatedBudget?: string;
  preferredContactMethod: 'phone' | 'email' | 'whatsapp';
  preferredContactTime?: string;
  
  // Location
  address?: string;
  city?: string;
  zipCode?: string;
  
  // Metadata
  source: 'landing_page' | 'calculator' | 'contact_form';
  createdAt: Date;
  status: 'new' | 'contacted' | 'qualified' | 'quoted' | 'won' | 'lost';
  notes?: string;
  
  // UTM Tracking
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

// Niche-specific configurations
export interface NicheConfig {
  name: string;
  displayName: string;
  color: string;
  icon: string;
  avgTicket: number;
  closeRate: number;
  services: string[];
  calculatorFields: CalculatorField[];
}

export interface CalculatorField {
  id: string;
  label: string;
  type: 'number' | 'select' | 'range';
  options?: { value: string; label: string; multiplier: number }[];
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | string;
}

// Niche configurations with services and calculator fields
export const NICHE_CONFIGS: Record<string, NicheConfig> = {
  [Industry.ROOFING]: {
    name: 'roofing',
    displayName: 'Roofing',
    color: '#f59e0b',
    icon: '🏠',
    avgTicket: 12000,
    closeRate: 32,
    services: [
      'Roof Replacement',
      'Roof Repair',
      'Roof Inspection',
      'Storm Damage Repair',
      'Gutter Installation',
      'Skylight Installation',
      'Roof Maintenance',
      'Emergency Repairs'
    ],
    calculatorFields: [
      {
        id: 'roofSize',
        label: 'Roof Size (sq ft)',
        type: 'range',
        min: 1000,
        max: 5000,
        step: 100,
        defaultValue: 2000,
        unit: 'sq ft'
      },
      {
        id: 'roofType',
        label: 'Roof Type',
        type: 'select',
        options: [
          { value: 'asphalt', label: 'Asphalt Shingles', multiplier: 1 },
          { value: 'metal', label: 'Metal Roofing', multiplier: 1.8 },
          { value: 'tile', label: 'Tile Roofing', multiplier: 2.2 },
          { value: 'slate', label: 'Slate Roofing', multiplier: 3 }
        ],
        defaultValue: 'asphalt'
      }
    ]
  },
  [Industry.POOLS]: {
    name: 'pools',
    displayName: 'Swimming Pools & Spas',
    color: '#06b6d4',
    icon: '🏊',
    avgTicket: 45000,
    closeRate: 24,
    services: [
      'Inground Pool Construction',
      'Above Ground Pools',
      'Pool Renovation',
      'Spa & Hot Tub Installation',
      'Pool Decking',
      'Pool Lighting',
      'Water Features',
      'Pool Maintenance',
      'Pool Opening/Closing'
    ],
    calculatorFields: [
      {
        id: 'poolSize',
        label: 'Pool Size',
        type: 'select',
        options: [
          { value: 'small', label: 'Small (12x24)', multiplier: 0.7 },
          { value: 'medium', label: 'Medium (16x32)', multiplier: 1 },
          { value: 'large', label: 'Large (20x40)', multiplier: 1.4 },
          { value: 'custom', label: 'Custom/Freeform', multiplier: 1.6 }
        ],
        defaultValue: 'medium'
      },
      {
        id: 'poolType',
        label: 'Pool Type',
        type: 'select',
        options: [
          { value: 'vinyl', label: 'Vinyl Liner', multiplier: 0.6 },
          { value: 'fiberglass', label: 'Fiberglass', multiplier: 1 },
          { value: 'concrete', label: 'Concrete/Gunite', multiplier: 1.4 }
        ],
        defaultValue: 'fiberglass'
      }
    ]
  },
  [Industry.SOLAR]: {
    name: 'solar',
    displayName: 'Solar Energy',
    color: '#eab308',
    icon: '☀️',
    avgTicket: 22000,
    closeRate: 35,
    services: [
      'Solar Panel Installation',
      'Battery Storage',
      'Solar Roof',
      'Commercial Solar',
      'Solar Maintenance',
      'Energy Audit',
      'EV Charger Installation',
      'Solar Pool Heating'
    ],
    calculatorFields: [
      {
        id: 'monthlyBill',
        label: 'Monthly Electric Bill',
        type: 'range',
        min: 100,
        max: 500,
        step: 25,
        defaultValue: 200,
        unit: '$'
      },
      {
        id: 'roofCondition',
        label: 'Roof Condition',
        type: 'select',
        options: [
          { value: 'new', label: 'New (0-5 years)', multiplier: 1 },
          { value: 'good', label: 'Good (5-10 years)', multiplier: 1.05 },
          { value: 'fair', label: 'Fair (10-15 years)', multiplier: 1.15 },
          { value: 'old', label: 'Needs Replacement', multiplier: 1.5 }
        ],
        defaultValue: 'good'
      }
    ]
  },
  [Industry.HVAC]: {
    name: 'hvac',
    displayName: 'HVAC Services',
    color: '#3b82f6',
    icon: '❄️',
    avgTicket: 7500,
    closeRate: 38,
    services: [
      'AC Installation',
      'AC Repair',
      'Heating Installation',
      'Furnace Repair',
      'Heat Pump Installation',
      'Ductwork',
      'Maintenance Plans',
      'Indoor Air Quality',
      '24/7 Emergency Service'
    ],
    calculatorFields: [
      {
        id: 'homeSize',
        label: 'Home Size (sq ft)',
        type: 'range',
        min: 1000,
        max: 4000,
        step: 250,
        defaultValue: 2000,
        unit: 'sq ft'
      },
      {
        id: 'systemType',
        label: 'System Type',
        type: 'select',
        options: [
          { value: 'central', label: 'Central AC', multiplier: 1 },
          { value: 'heatpump', label: 'Heat Pump', multiplier: 1.3 },
          { value: 'mini', label: 'Mini-Split', multiplier: 0.8 },
          { value: 'furnace', label: 'Furnace + AC', multiplier: 1.4 }
        ],
        defaultValue: 'central'
      }
    ]
  },
  [Industry.CONSTRUCTION]: {
    name: 'construction',
    displayName: 'General Construction',
    color: '#f97316',
    icon: '🏗️',
    avgTicket: 28000,
    closeRate: 28,
    services: [
      'Home Additions',
      'Kitchen Remodeling',
      'Bathroom Remodeling',
      'Basement Finishing',
      'Deck Building',
      'Garage Construction',
      'Structural Repairs',
      'Commercial Build-Out'
    ],
    calculatorFields: [
      {
        id: 'projectSize',
        label: 'Project Size (sq ft)',
        type: 'range',
        min: 100,
        max: 2000,
        step: 50,
        defaultValue: 500,
        unit: 'sq ft'
      },
      {
        id: 'projectType',
        label: 'Project Type',
        type: 'select',
        options: [
          { value: 'basic', label: 'Basic Renovation', multiplier: 0.7 },
          { value: 'standard', label: 'Standard Remodel', multiplier: 1 },
          { value: 'premium', label: 'Premium Finish', multiplier: 1.5 },
          { value: 'luxury', label: 'Luxury/Custom', multiplier: 2.2 }
        ],
        defaultValue: 'standard'
      }
    ]
  },
  [Industry.LANDSCAPING]: {
    name: 'landscaping',
    displayName: 'Landscaping',
    color: '#10b981',
    icon: '🌳',
    avgTicket: 12000,
    closeRate: 30,
    services: [
      'Landscape Design',
      'Hardscaping',
      'Patio Installation',
      'Outdoor Lighting',
      'Irrigation Systems',
      'Lawn Installation',
      'Tree Services',
      'Garden Design',
      'Outdoor Kitchens'
    ],
    calculatorFields: [
      {
        id: 'yardSize',
        label: 'Yard Size (sq ft)',
        type: 'range',
        min: 500,
        max: 10000,
        step: 500,
        defaultValue: 3000,
        unit: 'sq ft'
      },
      {
        id: 'projectScope',
        label: 'Project Scope',
        type: 'select',
        options: [
          { value: 'plants', label: 'Plantings Only', multiplier: 0.3 },
          { value: 'basic', label: 'Basic Landscaping', multiplier: 0.6 },
          { value: 'full', label: 'Full Design + Hardscape', multiplier: 1 },
          { value: 'outdoor', label: 'Outdoor Living Space', multiplier: 1.8 }
        ],
        defaultValue: 'basic'
      }
    ]
  },
  [Industry.REMODELING]: {
    name: 'remodeling',
    displayName: 'Remodeling',
    color: '#8b5cf6',
    icon: '🔨',
    avgTicket: 35000,
    closeRate: 25,
    services: [
      'Kitchen Remodeling',
      'Bathroom Remodeling',
      'Basement Finishing',
      'Whole Home Renovation',
      'Room Additions',
      'Flooring Installation',
      'Cabinet Refacing',
      'Countertop Installation',
      'Custom Closets'
    ],
    calculatorFields: [
      {
        id: 'projectSize',
        label: 'Project Size (sq ft)',
        type: 'range',
        min: 50,
        max: 1500,
        step: 25,
        defaultValue: 200,
        unit: 'sq ft'
      },
      {
        id: 'finishLevel',
        label: 'Finish Level',
        type: 'select',
        options: [
          { value: 'budget', label: 'Budget-Friendly', multiplier: 0.6 },
          { value: 'standard', label: 'Standard Quality', multiplier: 1 },
          { value: 'premium', label: 'Premium Finishes', multiplier: 1.6 },
          { value: 'luxury', label: 'Luxury/Custom', multiplier: 2.5 }
        ],
        defaultValue: 'standard'
      }
    ]
  }
};
