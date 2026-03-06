import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export interface RoofLead {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  roofSize: number;
  roofType: string;
  material: string;
  estimatedCost: { min: number; max: number };
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}

export interface RoofEstimateDetails {
  baseSize: number;
  pitchMultiplier: number;
  actualSize: number;
  materialName: string;
  materialCostPerSqFt: { min: number; max: number };
  laborMultiplier: number;
  complexityMultiplier: number;
  totalEstimate: { min: number; max: number };
}

// Regional price adjustments (multipliers based on cost of living)
const REGIONAL_MULTIPLIERS: Record<string, number> = {
  // High cost states
  'CA': 1.35, 'NY': 1.30, 'MA': 1.25, 'CT': 1.20, 'NJ': 1.25,
  'HI': 1.45, 'AK': 1.40, 'WA': 1.15, 'CO': 1.10, 'MD': 1.15,
  // Average cost states
  'FL': 1.0, 'TX': 0.95, 'AZ': 1.0, 'GA': 0.95, 'NC': 0.95,
  'VA': 1.05, 'IL': 1.05, 'PA': 1.0, 'OH': 0.90, 'MI': 0.95,
  // Lower cost states
  'AL': 0.85, 'MS': 0.80, 'AR': 0.85, 'OK': 0.85, 'KS': 0.85,
  'NE': 0.85, 'IA': 0.85, 'WV': 0.80, 'KY': 0.85, 'TN': 0.90,
};

// Material specifications
export const MATERIALS = {
  asphalt: {
    name: 'Asphalt Shingles',
    pricePerSqFt: { min: 3.5, max: 5.5 },
    durability: '15-30 years',
    description: 'Most popular choice. Cost-effective with good durability.',
    pros: ['Affordable', 'Easy installation', 'Wide variety of colors'],
    cons: ['Shorter lifespan', 'Less eco-friendly', 'Can crack in extreme temps'],
  },
  metal: {
    name: 'Metal Roofing',
    pricePerSqFt: { min: 7, max: 14 },
    durability: '40-70 years',
    description: 'Long-lasting and energy efficient. Great for modern homes.',
    pros: ['Very durable', 'Energy efficient', 'Fire resistant', 'Recyclable'],
    cons: ['Higher upfront cost', 'Can be noisy in rain', 'Dents possible'],
  },
  tile: {
    name: 'Clay/Concrete Tile',
    pricePerSqFt: { min: 10, max: 18 },
    durability: '50-100 years',
    description: 'Classic Mediterranean look with exceptional durability.',
    pros: ['Extremely durable', 'Fire resistant', 'Low maintenance'],
    cons: ['Heavy - may need reinforcement', 'Expensive', 'Fragile if walked on'],
  },
  slate: {
    name: 'Slate',
    pricePerSqFt: { min: 15, max: 30 },
    durability: '75-200 years',
    description: 'Premium natural stone. The ultimate in longevity and beauty.',
    pros: ['Longest lifespan', 'Natural beauty', 'Fire resistant'],
    cons: ['Most expensive', 'Very heavy', 'Requires specialist installation'],
  },
  wood: {
    name: 'Wood Shakes',
    pricePerSqFt: { min: 6, max: 9 },
    durability: '20-40 years',
    description: 'Natural rustic look. Popular for craftsman-style homes.',
    pros: ['Natural appearance', 'Good insulation', 'Eco-friendly'],
    cons: ['Fire risk', 'High maintenance', 'Not allowed in some areas'],
  },
  flat: {
    name: 'Flat/TPO/EPDM',
    pricePerSqFt: { min: 4, max: 8 },
    durability: '15-25 years',
    description: 'Ideal for flat or low-slope roofs. Commercial-grade materials.',
    pros: ['Good for flat roofs', 'Energy efficient', 'Easy to repair'],
    cons: ['Requires proper drainage', 'Shorter lifespan', 'Limited aesthetics'],
  },
};

// Calculate detailed estimate
export const calculateDetailedEstimate = (
  roofSize: number,
  pitchType: 'low' | 'medium' | 'steep',
  materialKey: string,
  state: string
): RoofEstimateDetails => {
  const pitchMultipliers = { low: 1.0, medium: 1.12, steep: 1.3 };
  const pitchMultiplier = pitchMultipliers[pitchType];
  
  const actualSize = Math.round(roofSize * pitchMultiplier);
  const material = MATERIALS[materialKey as keyof typeof MATERIALS];
  
  // Base material cost
  let minCost = actualSize * material.pricePerSqFt.min;
  let maxCost = actualSize * material.pricePerSqFt.max;
  
  // Labor multiplier (50-70% of material cost)
  const laborMultiplier = 1.6;
  minCost *= laborMultiplier;
  maxCost *= laborMultiplier;
  
  // Complexity for steep roofs
  const complexityMultiplier = pitchType === 'steep' ? 1.15 : 1.0;
  minCost *= complexityMultiplier;
  maxCost *= complexityMultiplier;
  
  // Regional adjustment
  const regionalMultiplier = REGIONAL_MULTIPLIERS[state] || 1.0;
  minCost *= regionalMultiplier;
  maxCost *= regionalMultiplier;
  
  return {
    baseSize: roofSize,
    pitchMultiplier,
    actualSize,
    materialName: material.name,
    materialCostPerSqFt: material.pricePerSqFt,
    laborMultiplier,
    complexityMultiplier,
    totalEstimate: {
      min: Math.round(minCost / 100) * 100,
      max: Math.round(maxCost / 100) * 100,
    },
  };
};

// Save roof estimate lead to Firebase
export const saveRoofLead = async (lead: RoofLead): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'roof_leads'), {
      ...lead,
      createdAt: serverTimestamp(),
      status: 'new',
      source: 'roof_estimator',
      followUpStatus: 'pending',
    });
    
    console.log('✅ Roof lead saved:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving roof lead:', error);
    throw error;
  }
};

// Send roof estimate email notification
export const sendRoofEstimateEmail = async (lead: RoofLead): Promise<boolean> => {
  try {
    console.log('📧 Sending roof estimate email to:', lead.email);
    
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'roof-estimate',
        data: {
          to: lead.email,
          name: lead.name,
          address: `${lead.address}, ${lead.city}, ${lead.state} ${lead.zipCode}`,
          roofSize: lead.roofSize,
          material: lead.material,
          estimate: lead.estimatedCost,
        },
      }),
    });
    
    console.log('📧 Roof estimate email response:', response.ok);
    return response.ok;
  } catch (error) {
    console.error('❌ Error sending roof estimate email:', error);
    return false;
  }
};

// Get material recommendations based on region and budget
export const getMaterialRecommendations = (
  state: string,
  budget: 'low' | 'medium' | 'high'
): string[] => {
  // States with extreme weather considerations
  const hurricaneStates = ['FL', 'TX', 'LA', 'MS', 'AL', 'GA', 'SC', 'NC'];
  const snowStates = ['MN', 'WI', 'MI', 'NY', 'VT', 'NH', 'ME', 'MT', 'ND', 'SD'];
  const hotStates = ['AZ', 'NV', 'CA', 'TX', 'NM'];
  
  const recommendations: string[] = [];
  
  if (budget === 'low') {
    recommendations.push('asphalt');
    if (!hurricaneStates.includes(state)) {
      recommendations.push('flat');
    }
  } else if (budget === 'medium') {
    recommendations.push('metal');
    if (!hurricaneStates.includes(state) && !hotStates.includes(state)) {
      recommendations.push('wood');
    }
    recommendations.push('asphalt');
  } else {
    recommendations.push('metal', 'tile');
    if (!hurricaneStates.includes(state)) {
      recommendations.push('slate');
    }
  }
  
  // Regional considerations
  if (hurricaneStates.includes(state) && !recommendations.includes('metal')) {
    recommendations.unshift('metal'); // Metal is best for hurricane areas
  }
  
  if (hotStates.includes(state) && !recommendations.includes('tile')) {
    recommendations.push('tile'); // Tile is great for hot climates
  }
  
  return [...new Set(recommendations)].slice(0, 3);
};

// Format currency helper
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Calculate monthly payment estimate
export const calculateMonthlyPayment = (
  totalCost: number,
  termMonths: number = 60,
  interestRate: number = 0.0699
): number => {
  const monthlyRate = interestRate / 12;
  const payment = (totalCost * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
                  (Math.pow(1 + monthlyRate, termMonths) - 1);
  return Math.round(payment);
};
