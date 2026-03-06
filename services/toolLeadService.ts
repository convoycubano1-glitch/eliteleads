// Tool Lead Service - Captures leads from free tools and triggers email sequences
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { EMAIL_SEQUENCE_CONFIG, EmailRecord, LeadStatus, TimelineEvent } from '../types/tracking';

// Tool types for categorization
export type ToolType = 
  | 'roof_estimator' 
  | 'storm_damage_checker' 
  | 'financing_precheck' 
  | 'roof_health_scan'
  // Pool & Spa tools
  | 'pool_cost_calculator'
  | 'pool_quiz'
  | 'pool_checklist'
  | 'maintenance_savings'
  // Construction tools
  | 'construction_estimator'
  | 'renovation_roi'
  | 'construction_checklist'
  | 'construction_financing'
  // Solar tools
  | 'solar_savings'
  | 'solar_quiz'
  | 'solar_checklist'
  | 'solar_financing'
  // HVAC tools
  | 'hvac_cost'
  | 'hvac_quiz'
  | 'hvac_checklist'
  | 'hvac_financing'
  // Landscaping tools
  | 'landscaping_estimator'
  | 'landscaping_quiz'
  | 'landscaping_checklist'
  | 'landscaping_financing';

// Base interface for all tool leads
export interface ToolLeadBase {
  // Contact info
  name: string;
  email: string;
  phone: string;
  
  // Location (optional for some tools)
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  
  // Tool source
  toolType: ToolType;
  toolName: string;
}

// Roof Estimator Lead
export interface RoofEstimatorLead extends ToolLeadBase {
  toolType: 'roof_estimator';
  roofSize: number;
  measuredSize?: number;
  roofPitch: string;
  material: string;
  estimatedCost: { min: number; max: number };
  roofAge?: number;
  concerns?: string[];
  aiAnalysis?: string;
}

// Storm Damage Checker Lead
export interface StormDamageCheckerLead extends ToolLeadBase {
  toolType: 'storm_damage_checker';
  stormEvents: {
    id: string;
    name: string;
    type: string;
    date: string;
    severity: string;
  }[];
  qualifiesForInsurance: boolean;
  daysRemaining: number;
  urgencyLevel: string;
}

// Financing Pre-Check Lead
export interface FinancingPreCheckLead extends ToolLeadBase {
  toolType: 'financing_precheck';
  annualIncome: string;
  employmentStatus: string;
  homeOwnership: string;
  creditRating: string;
  projectCost: string;
  preQualificationResult: {
    approved: boolean;
    estimatedScore: number;
    maxLoanAmount: number;
    estimatedAPR: { min: number; max: number };
    monthlyPayment: { min: number; max: number };
  };
}

// Roof Health Scan Lead
export interface RoofHealthScanLead extends ToolLeadBase {
  toolType: 'roof_health_scan';
  analysisResult: {
    overallCondition: string;
    score: number;
    issues: {
      type: string;
      severity: string;
      estimatedCost: { min: number; max: number };
    }[];
    estimatedLifeRemaining: string;
    totalEstimatedRepairCost: { min: number; max: number };
  };
  imageUploaded: boolean;
}

// Pool Cost Calculator Lead
export interface PoolCostCalculatorLead extends ToolLeadBase {
  toolType: 'pool_cost_calculator';
  poolSize: string;
  poolSqft: number;
  poolType: string;
  finish: string;
  features: string[];
  estimatedCost: { min: number; max: number };
  monthlyPayment: number;
  projectTimeline: string;
}

// Pool Quiz Lead
export interface PoolQuizLead extends ToolLeadBase {
  toolType: 'pool_quiz';
  quizAnswers: Record<string, string>;
  recommendedProfile: string;
  profileTitle: string;
  estimatedBudget: { min: number; max: number };
  features: string[];
}

// Pool Checklist Lead
export interface PoolChecklistLead extends ToolLeadBase {
  toolType: 'pool_checklist';
  checklistProgress: number;
  completedItems: string[];
  pendingItems: string[];
}

// Maintenance Savings Lead
export interface MaintenanceSavingsLead extends ToolLeadBase {
  toolType: 'maintenance_savings';
  poolSize: string;
  poolGallons: number;
  currentSanitationMethod: string;
  monthlySpending: number;
  hasHeater: boolean;
  hasAutomation: boolean;
  currentAnnualCost: number;
  projectedSavings: number;
  fiveYearSavings: number;
  topRecommendations: string[];
}

// Construction Estimator Lead
export interface ConstructionEstimatorLead extends ToolLeadBase {
  toolType: 'construction_estimator';
  projectType: string;
  squareFootage: number;
  finishLevel: string;
  features: string[];
  timeline: string;
  lowEstimate: number;
  highEstimate: number;
  breakdown: { item: string; cost: number }[];
  estimatedTimeline: string;
}

// Renovation ROI Lead
export interface RenovationROILead extends ToolLeadBase {
  toolType: 'renovation_roi';
  homeValue: number;
  projectType: string;
  investmentAmount: number;
  location: string;
  roiPercentage: number;
  valueAdded: number;
  netGain: number;
  marketComparison: string;
}

// Construction Checklist Lead
export interface ConstructionChecklistLead extends ToolLeadBase {
  toolType: 'construction_checklist';
  projectType: string;
  completedItems: string[];
  totalItems: number;
  readinessScore: number;
}

// Construction Financing Lead
export interface ConstructionFinancingLead extends ToolLeadBase {
  toolType: 'construction_financing';
  homeValue: number;
  mortgageBalance: number;
  projectCost: number;
  creditScore: string;
  employmentStatus: string;
  annualIncome: number;
  availableEquity: number;
  maxHELOC: number;
  estimatedRate: string;
  recommendedOption: string;
}

// Solar Savings Calculator Lead
export interface SolarSavingsLead extends ToolLeadBase {
  toolType: 'solar_savings';
  monthlyBill: number;
  roofType: string;
  shading: string;
  monthlySavings: number;
  annualSavings: number;
  twentyYearSavings: number;
  systemSize: number;
  estimatedCost: number;
  paybackYears: number;
  co2Offset: number;
}

// Solar Quiz Lead
export interface SolarQuizLead extends ToolLeadBase {
  toolType: 'solar_quiz';
  quizAnswers: { questionId: string; answerId: string }[];
  score: number;
  rating: 'excellent' | 'good' | 'fair' | 'poor';
  recommendations: string[];
}

// Solar Checklist Lead
export interface SolarChecklistLead extends ToolLeadBase {
  toolType: 'solar_checklist';
  completedItems: string[];
  totalItems: number;
  readinessScore: number;
}

// Solar Financing Lead
export interface SolarFinancingLead extends ToolLeadBase {
  toolType: 'solar_financing';
  systemCost: number;
  creditScore: string;
  annualIncome: number;
  financingPreference: string;
  approved: boolean;
  loanAmount: number;
  monthlyPayment: number;
  apr: number;
  taxCredit: number;
  netCost: number;
}

// Union type for all tool leads
export type ToolLead = 
  | RoofEstimatorLead 
  | StormDamageCheckerLead 
  | FinancingPreCheckLead 
  | RoofHealthScanLead
  | PoolCostCalculatorLead
  | ConstructionEstimatorLead
  | RenovationROILead
  | ConstructionChecklistLead
  | ConstructionFinancingLead
  | PoolQuizLead
  | PoolChecklistLead
  | MaintenanceSavingsLead
  | SolarSavingsLead
  | SolarQuizLead
  | SolarChecklistLead
  | SolarFinancingLead;

// Generate unique tracking ID
const generateTrackingId = (prefix: string = 'TL'): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = `${prefix}-`;
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Get tool-specific prefix for tracking ID
const getToolPrefix = (toolType: ToolType): string => {
  switch (toolType) {
    case 'roof_estimator': return 'RE';
    case 'storm_damage_checker': return 'SD';
    case 'financing_precheck': return 'FP';
    case 'roof_health_scan': return 'RH';
    // Pool & Spa tools
    case 'pool_cost_calculator': return 'PC';
    case 'pool_quiz': return 'PQ';
    case 'pool_checklist': return 'PL';
    case 'maintenance_savings': return 'MS';
    // Construction tools
    case 'construction_estimator': return 'CE';
    case 'renovation_roi': return 'RR';
    case 'construction_checklist': return 'CC';
    case 'construction_financing': return 'CF';
    // Solar tools
    case 'solar_savings': return 'SS';
    case 'solar_quiz': return 'SQ';
    case 'solar_checklist': return 'SC';
    case 'solar_financing': return 'SF';
    default: return 'TL';
  }
};

// Get tool display name
const getToolDisplayName = (toolType: ToolType): string => {
  switch (toolType) {
    case 'roof_estimator': return 'Roof Estimator Pro';
    case 'storm_damage_checker': return 'Storm Damage Checker';
    case 'financing_precheck': return 'Financing Pre-Check';
    case 'roof_health_scan': return 'Roof Health Scan';
    // Pool & Spa tools
    case 'pool_cost_calculator': return 'Pool Cost Calculator';
    case 'pool_quiz': return 'Pool Dream Quiz';
    case 'pool_checklist': return 'Pool Construction Checklist';
    case 'maintenance_savings': return 'Maintenance Savings Calculator';
    // Construction tools
    case 'construction_estimator': return 'Construction Cost Estimator';
    case 'renovation_roi': return 'Renovation ROI Calculator';
    case 'construction_checklist': return 'Pre-Construction Checklist';
    case 'construction_financing': return 'Home Improvement Financing Pre-Check';
    // Solar tools
    case 'solar_savings': return 'Solar Savings Calculator';
    case 'solar_quiz': return 'Solar Readiness Quiz';
    case 'solar_checklist': return 'Solar Readiness Checklist';
    case 'solar_financing': return 'Solar Financing Pre-Check';
    default: return 'Free Tool';
  }
};

// Email sequence config for tool leads (different from main leads)
const TOOL_EMAIL_SEQUENCE = [
  { type: 'tool_welcome', delay: 0 },           // Immediate
  { type: 'tool_results', delay: 0.1 },         // 6 minutes after (with full results)
  { type: 'tool_followup', delay: 24 },         // 24 hours
  { type: 'tool_value_add', delay: 72 },        // 3 days
  { type: 'tool_final', delay: 168 },           // 7 days
];

// Save tool lead to Firebase
export const saveToolLead = async (leadData: ToolLead): Promise<{ 
  docId: string; 
  trackingId: string;
  success: boolean;
  emailSent: boolean;
}> => {
  // Generate tracking ID first - this is needed for emails even if Firebase fails
  const trackingId = generateTrackingId(getToolPrefix(leadData.toolType));
  const now = new Date();
  let docId = '';
  let firebaseSaved = false;
  let emailSent = false;
  
  console.log('📋 [TOOL] Processing lead from:', leadData.email, 'Tool:', leadData.toolType);
  
  // STEP 1: Send emails FIRST (most important for lead capture)
  try {
    console.log('📧 [TOOL] Step 1: Sending welcome email...');
    emailSent = await triggerToolWelcomeEmail(leadData, trackingId);
    console.log('📧 [TOOL] Email result:', emailSent ? 'SUCCESS' : 'FAILED');
  } catch (emailError) {
    console.error('❌ [TOOL] Email sending failed:', emailError);
  }
  
  // STEP 2: Try to save to Firebase (optional - don't fail if this doesn't work)
  try {
    console.log('💾 [TOOL] Step 2: Saving to Firebase...');
    const toolLeadsCollection = collection(db, 'tool_leads');
    
    // Initialize email sequence with scheduled times
    const emailSequence: EmailRecord[] = TOOL_EMAIL_SEQUENCE.map((config, index) => {
      const record: EmailRecord = {
        type: config.type as any,
        sent: index === 0, // Welcome email marked as sent immediately
        scheduledAt: new Date(now.getTime() + config.delay * 60 * 60 * 1000)
      };
      if (index === 0) {
        record.sentAt = now;
      }
      return record;
    });
    
    // Initialize timeline
    const timeline: TimelineEvent[] = [
      {
        step: 'received' as LeadStatus,
        title: `${getToolDisplayName(leadData.toolType)} Lead Received`,
        description: `Lead captured from ${leadData.toolName}`,
        completedAt: now
      }
    ];
    
    // Remove undefined values (Firebase doesn't accept them)
    const cleanLeadData = Object.fromEntries(
      Object.entries(leadData).filter(([_, value]) => value !== undefined)
    );
    
    const leadDocument = {
      ...cleanLeadData,
      trackingId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'received' as LeadStatus,
      source: `/tools/${leadData.toolType}`,
      sourceUrl: window.location.href,
      userAgent: navigator.userAgent,
      emailSequence,
      timeline,
      // Marketing metadata
      leadType: 'tool_generated',
      leadQuality: calculateLeadQuality(leadData),
      priority: calculatePriority(leadData),
      emailSent, // Track if email was sent
    };

    const docRef = await addDoc(toolLeadsCollection, leadDocument);
    docId = docRef.id;
    firebaseSaved = true;
    console.log('✅ [TOOL] Lead saved to Firebase:', docRef.id, 'Tracking:', trackingId);
  } catch (error) {
    console.warn('⚠️ [TOOL] Firebase save failed (email still sent):', error);
  }
  
  // Return success if email was sent (even if Firebase failed)
  const success = emailSent || firebaseSaved;
  console.log('📋 [TOOL] Final result - Email:', emailSent, 'Firebase:', firebaseSaved, 'Success:', success);
  
  return { docId, trackingId, success, emailSent };
};

// Calculate lead quality score based on tool data
const calculateLeadQuality = (lead: ToolLead): 'hot' | 'warm' | 'cold' => {
  switch (lead.toolType) {
    case 'roof_estimator':
      const estimatorLead = lead as RoofEstimatorLead;
      // Higher budget = hotter lead
      if (estimatorLead.estimatedCost.min >= 15000) return 'hot';
      if (estimatorLead.estimatedCost.min >= 8000) return 'warm';
      return 'cold';
      
    case 'storm_damage_checker':
      const stormLead = lead as StormDamageCheckerLead;
      // Insurance eligible = hot lead
      if (stormLead.qualifiesForInsurance && stormLead.urgencyLevel === 'critical') return 'hot';
      if (stormLead.qualifiesForInsurance) return 'warm';
      return 'cold';
      
    case 'financing_precheck':
      const financingLead = lead as FinancingPreCheckLead;
      // Pre-approved = hot lead
      if (financingLead.preQualificationResult.approved && 
          financingLead.preQualificationResult.maxLoanAmount >= 20000) return 'hot';
      if (financingLead.preQualificationResult.approved) return 'warm';
      return 'cold';
      
    case 'roof_health_scan':
      const scanLead = lead as RoofHealthScanLead;
      // Critical condition = hot lead
      if (scanLead.analysisResult.overallCondition === 'critical') return 'hot';
      if (scanLead.analysisResult.overallCondition === 'poor') return 'warm';
      return 'cold';
    
    // Pool & Spa tools
    case 'pool_cost_calculator':
      const poolCostLead = lead as PoolCostCalculatorLead;
      // Higher budget = hotter lead
      if (poolCostLead.estimatedCost.min >= 70000) return 'hot';
      if (poolCostLead.estimatedCost.min >= 40000) return 'warm';
      return 'cold';
      
    case 'pool_quiz':
      const quizLead = lead as PoolQuizLead;
      // Premium profiles = hot leads
      if (quizLead.recommendedProfile === 'luxury') return 'hot';
      if (quizLead.recommendedProfile === 'premium') return 'warm';
      return 'cold';
      
    case 'pool_checklist':
      const checklistLead = lead as PoolChecklistLead;
      // High completion = serious buyer
      if (checklistLead.checklistProgress >= 80) return 'hot';
      if (checklistLead.checklistProgress >= 50) return 'warm';
      return 'cold';
      
    case 'maintenance_savings':
      const savingsLead = lead as MaintenanceSavingsLead;
      // High savings potential = motivated
      if (savingsLead.projectedSavings >= 1500) return 'hot';
      if (savingsLead.projectedSavings >= 800) return 'warm';
      return 'cold';
    
    // Construction tools
    case 'construction_estimator':
      const constEstLead = lead as ConstructionEstimatorLead;
      // Higher budget = hotter lead
      if (constEstLead.lowEstimate >= 50000) return 'hot';
      if (constEstLead.lowEstimate >= 25000) return 'warm';
      return 'cold';
      
    case 'renovation_roi':
      const roiLead = lead as RenovationROILead;
      // Higher investment = hotter lead
      if (roiLead.investmentAmount >= 75000) return 'hot';
      if (roiLead.investmentAmount >= 35000) return 'warm';
      return 'cold';
      
    case 'construction_checklist':
      const constCheckLead = lead as ConstructionChecklistLead;
      // High readiness = serious buyer
      if (constCheckLead.readinessScore >= 80) return 'hot';
      if (constCheckLead.readinessScore >= 50) return 'warm';
      return 'cold';
      
    case 'construction_financing':
      const constFinLead = lead as ConstructionFinancingLead;
      // High equity = qualified buyer
      if (constFinLead.availableEquity >= 100000) return 'hot';
      if (constFinLead.availableEquity >= 50000) return 'warm';
      return 'cold';
    
    // Solar tools
    case 'solar_savings':
      const solarSavingsLead = lead as SolarSavingsLead;
      // Higher savings = hotter lead
      if (solarSavingsLead.monthlySavings >= 200) return 'hot';
      if (solarSavingsLead.monthlySavings >= 100) return 'warm';
      return 'cold';
      
    case 'solar_quiz':
      const solarQuizLead = lead as SolarQuizLead;
      // Better score = hotter lead
      if (solarQuizLead.rating === 'excellent') return 'hot';
      if (solarQuizLead.rating === 'good') return 'warm';
      return 'cold';
      
    case 'solar_checklist':
      const solarCheckLead = lead as SolarChecklistLead;
      // High readiness = serious buyer
      if (solarCheckLead.readinessScore >= 80) return 'hot';
      if (solarCheckLead.readinessScore >= 50) return 'warm';
      return 'cold';
      
    case 'solar_financing':
      const solarFinLead = lead as SolarFinancingLead;
      // Approved = hot lead
      if (solarFinLead.approved && solarFinLead.systemCost >= 25000) return 'hot';
      if (solarFinLead.approved) return 'warm';
      return 'cold';
      
    default:
      return 'warm';
  }
};

// Calculate priority for lead routing
const calculatePriority = (lead: ToolLead): 'urgent' | 'high' | 'normal' | 'low' => {
  const quality = calculateLeadQuality(lead);
  
  // Storm damage with deadline = urgent
  if (lead.toolType === 'storm_damage_checker') {
    const stormLead = lead as StormDamageCheckerLead;
    if (stormLead.urgencyLevel === 'critical') return 'urgent';
    if (stormLead.urgencyLevel === 'high') return 'high';
  }
  
  // Critical roof condition = urgent
  if (lead.toolType === 'roof_health_scan') {
    const scanLead = lead as RoofHealthScanLead;
    if (scanLead.analysisResult.overallCondition === 'critical') return 'urgent';
  }
  
  if (quality === 'hot') return 'high';
  if (quality === 'warm') return 'normal';
  return 'low';
};

// Trigger welcome email for tool leads
const triggerToolWelcomeEmail = async (lead: ToolLead, trackingId: string): Promise<boolean> => {
  try {
    console.log('📧 [TOOL] Sending welcome email to:', lead.email);
    console.log('📧 [TOOL] Tool type:', lead.toolType, 'Tracking:', trackingId);
    
    const requestBody = {
      type: 'tool_welcome',
      to: lead.email,
      data: {
        name: lead.name,
        toolName: getToolDisplayName(lead.toolType),
        toolType: lead.toolType,
        trackingId,
        trackingUrl: `${window.location.origin}/track/${trackingId}`,
        leadData: lead,
      }
    };
    
    console.log('📧 [TOOL] Request body:', JSON.stringify(requestBody));
    
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });
    
    const responseText = await response.text();
    console.log('📧 [TOOL] Response status:', response.status);
    console.log('📧 [TOOL] Response body:', responseText);
    
    if (!response.ok) {
      console.error('📧 [TOOL] Email API error:', responseText);
      return false;
    }
    
    console.log('✅ [TOOL] Welcome email sent successfully to:', lead.email);
    return true;
  } catch (error) {
    console.error('❌ [TOOL] Error sending tool welcome email:', error);
    return false;
  }
};

// Helper function to format tool results for display/email
export const formatToolResults = (lead: ToolLead): string => {
  switch (lead.toolType) {
    case 'roof_estimator':
      const re = lead as RoofEstimatorLead;
      return `Roof Size: ${re.roofSize.toLocaleString()} sq ft\nMaterial: ${re.material}\nEstimated Cost: $${re.estimatedCost.min.toLocaleString()} - $${re.estimatedCost.max.toLocaleString()}`;
      
    case 'storm_damage_checker':
      const sd = lead as StormDamageCheckerLead;
      return `Storms Found: ${sd.stormEvents.length}\nInsurance Eligible: ${sd.qualifiesForInsurance ? 'Yes' : 'No'}\nDays Remaining: ${sd.daysRemaining}`;
      
    case 'financing_precheck':
      const fp = lead as FinancingPreCheckLead;
      return `Pre-Qualified: ${fp.preQualificationResult.approved ? 'Yes' : 'No'}\nMax Loan: $${fp.preQualificationResult.maxLoanAmount.toLocaleString()}\nEst. APR: ${fp.preQualificationResult.estimatedAPR.min}% - ${fp.preQualificationResult.estimatedAPR.max}%`;
      
    case 'roof_health_scan':
      const rh = lead as RoofHealthScanLead;
      return `Condition: ${rh.analysisResult.overallCondition.toUpperCase()}\nHealth Score: ${rh.analysisResult.score}/100\nIssues Found: ${rh.analysisResult.issues.length}\nEst. Repairs: $${rh.analysisResult.totalEstimatedRepairCost.min.toLocaleString()} - $${rh.analysisResult.totalEstimatedRepairCost.max.toLocaleString()}`;
    
    // Pool & Spa tools
    case 'pool_cost_calculator':
      const pc = lead as PoolCostCalculatorLead;
      return `Pool Size: ${pc.poolSize}\nPool Type: ${pc.poolType}\nFinish: ${pc.finish}\nFeatures: ${pc.features.join(', ')}\nEstimated Cost: $${pc.estimatedCost.min.toLocaleString()} - $${pc.estimatedCost.max.toLocaleString()}\nMonthly Payment: $${pc.monthlyPayment.toLocaleString()}/mo`;
      
    case 'pool_quiz':
      const pq = lead as PoolQuizLead;
      return `Profile: ${pq.profileTitle}\nBudget Range: $${pq.estimatedBudget.min.toLocaleString()} - $${pq.estimatedBudget.max.toLocaleString()}\nFeatures: ${pq.features.join(', ')}`;
      
    case 'pool_checklist':
      const pl = lead as PoolChecklistLead;
      return `Progress: ${pl.checklistProgress}%\nCompleted: ${pl.completedItems.join(', ')}\nPending: ${pl.pendingItems.join(', ')}`;
      
    case 'maintenance_savings':
      const ms = lead as MaintenanceSavingsLead;
      return `Pool Size: ${ms.poolSize}\nCurrent Annual Cost: $${ms.currentAnnualCost.toLocaleString()}\nProjected Savings: $${ms.projectedSavings.toLocaleString()}/year\n5-Year Savings: $${ms.fiveYearSavings.toLocaleString()}\nTop Recommendations: ${ms.topRecommendations.join(', ')}`;
    
    // Construction tools
    case 'construction_estimator':
      const ce = lead as ConstructionEstimatorLead;
      return `Project: ${ce.projectType}\nSize: ${ce.squareFootage} sq ft\nFinish Level: ${ce.finishLevel}\nFeatures: ${ce.features.join(', ')}\nEstimate: $${ce.lowEstimate.toLocaleString()} - $${ce.highEstimate.toLocaleString()}\nTimeline: ${ce.estimatedTimeline}`;
      
    case 'renovation_roi':
      const rr = lead as RenovationROILead;
      return `Project: ${rr.projectType}\nHome Value: $${rr.homeValue.toLocaleString()}\nInvestment: $${rr.investmentAmount.toLocaleString()}\nROI: ${rr.roiPercentage}%\nValue Added: $${rr.valueAdded.toLocaleString()}\nNet Gain: $${rr.netGain.toLocaleString()}`;
      
    case 'construction_checklist':
      const cc = lead as ConstructionChecklistLead;
      return `Project: ${cc.projectType}\nReadiness: ${cc.readinessScore}%\nCompleted: ${cc.completedItems.length}/${cc.totalItems} items`;
      
    case 'construction_financing':
      const cf = lead as ConstructionFinancingLead;
      return `Project Cost: $${cf.projectCost.toLocaleString()}\nHome Value: $${cf.homeValue.toLocaleString()}\nAvailable Equity: $${cf.availableEquity.toLocaleString()}\nMax HELOC: $${cf.maxHELOC.toLocaleString()}\nEst. Rate: ${cf.estimatedRate}\nRecommended: ${cf.recommendedOption}`;
    
    // Solar tools
    case 'solar_savings':
      const ss = lead as SolarSavingsLead;
      return `Monthly Bill: $${ss.monthlyBill}\nSystem Size: ${ss.systemSize} kW\nMonthly Savings: $${ss.monthlySavings}\nAnnual Savings: $${ss.annualSavings}\n20-Year Savings: $${ss.twentyYearSavings.toLocaleString()}\nPayback: ${ss.paybackYears} years\nCO₂ Offset: ${ss.co2Offset} tons/year`;
      
    case 'solar_quiz':
      const sq = lead as SolarQuizLead;
      return `Score: ${sq.score}%\nRating: ${sq.rating.toUpperCase()}\nRecommendations: ${sq.recommendations.join(', ')}`;
      
    case 'solar_checklist':
      const sc = lead as SolarChecklistLead;
      return `Readiness: ${sc.readinessScore}%\nCompleted: ${sc.completedItems.length}/${sc.totalItems} items`;
      
    case 'solar_financing':
      const sf = lead as SolarFinancingLead;
      return `System Cost: $${sf.systemCost.toLocaleString()}\nTax Credit: $${sf.taxCredit.toLocaleString()}\nNet Cost: $${sf.netCost.toLocaleString()}\nMonthly Payment: $${sf.monthlyPayment}\nAPR: ${sf.apr}%\nApproved: ${sf.approved ? 'Yes' : 'No'}`;
      
    default:
      return '';
  }
};

export default {
  saveToolLead,
  formatToolResults,
  getToolDisplayName,
};

// Simplified wrapper for tool lead submission from pages
export const submitToolLead = async (data: {
  toolType: ToolType;
  niche: string;
  contactInfo: {
    name: string;
    email: string;
    phone: string;
    zipCode?: string;
    address?: string;
  };
  toolData: Record<string, any>;
}): Promise<{ success: boolean; trackingId?: string }> => {
  try {
    const toolName = getToolDisplayName(data.toolType);
    
    // Build the lead object based on tool type
    const leadBase: ToolLeadBase = {
      name: data.contactInfo.name,
      email: data.contactInfo.email,
      phone: data.contactInfo.phone,
      zipCode: data.contactInfo.zipCode,
      address: data.contactInfo.address,
      toolType: data.toolType,
      toolName,
    };

    // Merge with tool-specific data
    const fullLead = {
      ...leadBase,
      ...data.toolData,
    } as ToolLead;

    const result = await saveToolLead(fullLead);
    return { success: result.success, trackingId: result.trackingId };
  } catch (error) {
    console.error('Error submitting tool lead:', error);
    return { success: false };
  }
};
