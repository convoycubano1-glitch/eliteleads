import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

interface RoofAnalysisRequest {
  action: 'analyze-roof' | 'generate-report' | 'material-recommendation' | 'cost-breakdown';
  data: {
    roofSize: number;
    roofPitch: string;
    material: string;
    address: string;
    city: string;
    state: string;
    estimatedCost: { min: number; max: number };
    roofAge?: number;
    currentCondition?: string;
    concerns?: string[];
  };
}

// System prompts for different analysis types
const SYSTEM_PROMPTS = {
  'analyze-roof': `You are a professional roofing consultant with 25+ years of experience. Analyze the roof details provided and give:
1. A professional assessment of the roofing project
2. Key considerations for this specific location (weather, climate)
3. Potential challenges based on roof pitch and size
4. Timeline estimate for the project
5. Important questions the homeowner should ask contractors

Be specific, helpful, and use industry terminology. Format your response in clear sections.`,

  'generate-report': `You are a certified roofing inspector. Generate a comprehensive pre-inspection report based on the provided details. Include:
1. Executive Summary
2. Property Overview
3. Recommended Materials Analysis
4. Cost Breakdown Explanation
5. Maintenance Schedule Recommendations
6. Warranty Considerations
7. Next Steps for the Homeowner

Use professional language suitable for a formal report.`,

  'material-recommendation': `You are a roofing materials expert. Based on the location, roof specifications, and budget, provide:
1. Top 3 recommended materials with pros/cons
2. Best value option with justification
3. Premium option for long-term savings
4. Climate-specific considerations for this region
5. Material lifespan expectations
6. Energy efficiency ratings

Be specific about brands when possible and explain ROI calculations.`,

  'cost-breakdown': `You are a roofing cost estimator. Provide a detailed breakdown of costs including:
1. Material costs (itemized)
2. Labor costs (by task)
3. Permits and inspections
4. Waste removal and disposal
5. Additional items (flashing, vents, underlayment)
6. Contingency recommendations
7. Payment schedule suggestions
8. Financing options overview

Use realistic industry pricing and explain each line item.`
};

// Fallback responses when API is unavailable
const generateFallbackAnalysis = (data: RoofAnalysisRequest['data'], action: string): string => {
  const { roofSize, roofPitch, material, city, state, estimatedCost } = data;
  
  const pitchDescriptions: Record<string, string> = {
    low: 'low-slope (suitable for membrane roofing)',
    medium: 'standard pitch (versatile for most materials)',
    steep: 'steep pitch (excellent water runoff, premium installation)'
  };

  if (action === 'analyze-roof') {
    return `
## Professional Roof Assessment

### Project Overview
Your ${roofSize.toLocaleString()} sq ft roof in ${city}, ${state} presents a ${pitchDescriptions[roofPitch] || 'standard'} roofing project.

### Climate Considerations for ${state}
${getClimateConsiderations(state)}

### Project Scope
- **Roof Area**: ${roofSize.toLocaleString()} sq ft (actual surface area)
- **Pitch Classification**: ${roofPitch.charAt(0).toUpperCase() + roofPitch.slice(1)}
- **Selected Material**: ${material}
- **Estimated Investment**: $${estimatedCost.min.toLocaleString()} - $${estimatedCost.max.toLocaleString()}

### Timeline Estimate
- **Small roofs (< 1,500 sq ft)**: 1-2 days
- **Medium roofs (1,500-2,500 sq ft)**: 2-3 days
- **Large roofs (> 2,500 sq ft)**: 3-5 days

*Weather delays may extend timeline. Premium materials may require additional time.*

### Key Questions for Contractors
1. What warranty do you offer on both materials and labor?
2. Are you licensed and insured in ${state}?
3. How do you handle unexpected repairs (rotted decking, etc.)?
4. What is included in your quote vs. potential add-ons?
5. Can you provide references from jobs in ${city}?

### Professional Recommendations
✅ Get at least 3 quotes from licensed contractors
✅ Verify contractor insurance and licenses
✅ Ask about manufacturer certifications
✅ Review contract details before signing
✅ Consider timing - off-season may offer better pricing
`;
  }

  if (action === 'generate-report') {
    return `
# Roof Assessment Report

## Property Information
- **Location**: ${city}, ${state}
- **Roof Size**: ${roofSize.toLocaleString()} sq ft
- **Roof Pitch**: ${roofPitch}

---

## Executive Summary
This pre-assessment report provides an overview of your roofing project requirements. Based on the property specifications, we've calculated an estimated investment range of **$${estimatedCost.min.toLocaleString()} - $${estimatedCost.max.toLocaleString()}** for a complete roof replacement using ${material}.

---

## Material Analysis: ${material}

### Specifications
${getMaterialSpecs(material)}

### Suitability Score: ${getMaterialScore(material, state, roofPitch)}/10
${getMaterialReasons(material, state)}

---

## Cost Breakdown Summary

| Category | Estimated Range |
|----------|-----------------|
| Materials | $${Math.round(estimatedCost.min * 0.4).toLocaleString()} - $${Math.round(estimatedCost.max * 0.4).toLocaleString()} |
| Labor | $${Math.round(estimatedCost.min * 0.35).toLocaleString()} - $${Math.round(estimatedCost.max * 0.35).toLocaleString()} |
| Tear-off & Disposal | $${Math.round(estimatedCost.min * 0.1).toLocaleString()} - $${Math.round(estimatedCost.max * 0.1).toLocaleString()} |
| Permits & Inspection | $${Math.round(estimatedCost.min * 0.05).toLocaleString()} - $${Math.round(estimatedCost.max * 0.05).toLocaleString()} |
| Underlayment & Accessories | $${Math.round(estimatedCost.min * 0.1).toLocaleString()} - $${Math.round(estimatedCost.max * 0.1).toLocaleString()} |

---

## Maintenance Schedule

| Timeframe | Action |
|-----------|--------|
| Annually | Visual inspection from ground level |
| Every 2-3 years | Professional inspection |
| After major storms | Check for damage |
| Every 5 years | Clean gutters, check flashing |

---

## Next Steps
1. Schedule on-site inspection with 2-3 contractors
2. Verify all quotes include same scope of work
3. Check contractor references and reviews
4. Review contract and warranty terms
5. Schedule work during optimal weather window

---

*This is a preliminary assessment. On-site inspection required for final pricing.*
`;
  }

  if (action === 'material-recommendation') {
    return `
## Material Recommendations for ${city}, ${state}

Based on your ${roofSize.toLocaleString()} sq ft ${roofPitch} pitch roof, here are our recommendations:

### 🥇 Best Overall: ${getBestMaterial(state, roofPitch).name}
${getBestMaterial(state, roofPitch).description}

**Pros:**
${getBestMaterial(state, roofPitch).pros.map((p: string) => `- ${p}`).join('\n')}

**Estimated Cost**: $${getBestMaterial(state, roofPitch).priceRange}

---

### 💰 Best Value: Architectural Asphalt Shingles
Premium asphalt shingles offer excellent value with:
- 30-50 year lifespan
- Wide color selection
- Good wind resistance
- Most economical option

**Estimated Cost**: $${Math.round(roofSize * 5).toLocaleString()} - $${Math.round(roofSize * 8).toLocaleString()}

---

### ⭐ Premium Choice: Standing Seam Metal
For maximum longevity and energy efficiency:
- 50-70+ year lifespan
- Superior wind/hail resistance
- Energy efficient (reflects heat)
- Increases home value

**Estimated Cost**: $${Math.round(roofSize * 12).toLocaleString()} - $${Math.round(roofSize * 18).toLocaleString()}

---

### Climate Considerations for ${state}
${getClimateConsiderations(state)}

### Energy Efficiency Ratings
| Material | Energy Star | Reflectivity |
|----------|-------------|--------------|
| Metal (light color) | ✅ Yes | High |
| Tile | ✅ Yes | Medium-High |
| Asphalt (cool roof) | ✅ Yes | Medium |
| Standard Asphalt | ❌ No | Low |
`;
  }

  if (action === 'cost-breakdown') {
    const materialCost = estimatedCost.min * 0.4;
    const laborCost = estimatedCost.min * 0.35;
    const tearOff = estimatedCost.min * 0.08;
    const permits = estimatedCost.min * 0.03;
    const accessories = estimatedCost.min * 0.14;

    return `
## Detailed Cost Breakdown

### Your Project: ${roofSize.toLocaleString()} sq ft ${material} Roof

---

### 1. Materials ($${Math.round(materialCost).toLocaleString()} - $${Math.round(materialCost * 1.3).toLocaleString()})

| Item | Quantity | Unit Cost | Total |
|------|----------|-----------|-------|
| ${material} | ${Math.ceil(roofSize / 100)} squares | $${Math.round(materialCost / (roofSize / 100))}/sq | $${Math.round(materialCost).toLocaleString()} |
| Underlayment | ${Math.ceil(roofSize / 400)} rolls | $150/roll | $${Math.round(Math.ceil(roofSize / 400) * 150).toLocaleString()} |
| Ice & Water Shield | ${Math.ceil(roofSize * 0.1 / 66)} rolls | $200/roll | $${Math.round(Math.ceil(roofSize * 0.1 / 66) * 200).toLocaleString()} |
| Starter Shingles | ${Math.ceil(roofSize / 1000) * 3} bundles | $50/bundle | $${Math.round(Math.ceil(roofSize / 1000) * 3 * 50).toLocaleString()} |
| Ridge Cap | ${Math.ceil(roofSize / 2000) * 2} bundles | $60/bundle | $${Math.round(Math.ceil(roofSize / 2000) * 2 * 60).toLocaleString()} |

---

### 2. Labor ($${Math.round(laborCost).toLocaleString()} - $${Math.round(laborCost * 1.4).toLocaleString()})

| Task | Hours | Rate | Total |
|------|-------|------|-------|
| Tear-off | ${Math.ceil(roofSize / 200)} hrs | $45/hr | $${Math.round(Math.ceil(roofSize / 200) * 45).toLocaleString()} |
| Installation | ${Math.ceil(roofSize / 100)} hrs | $55/hr | $${Math.round(Math.ceil(roofSize / 100) * 55).toLocaleString()} |
| Flashing Work | 4-8 hrs | $65/hr | $${Math.round(6 * 65).toLocaleString()} |
| Cleanup | 2-4 hrs | $35/hr | $${Math.round(3 * 35).toLocaleString()} |

*Labor rates vary by region. ${state} rates reflected.*

---

### 3. Tear-Off & Disposal ($${Math.round(tearOff).toLocaleString()})
- Dumpster rental: $400-600
- Disposal fees: $${Math.round(roofSize * 0.15).toLocaleString()}
- Additional layers: +$500-1,000 per layer

---

### 4. Permits & Inspections ($${Math.round(permits).toLocaleString()})
- Building permit: $150-400
- Final inspection: Included
- HOA approval: Varies

---

### 5. Accessories & Add-ons ($${Math.round(accessories).toLocaleString()})
- New flashing: $300-800
- Pipe boots: $20-50 each
- Roof vents: $50-150 each
- Drip edge: $${Math.round(roofSize * 0.02).toLocaleString()}

---

### Total Project Estimate
| Scenario | Amount |
|----------|--------|
| **Budget** | $${estimatedCost.min.toLocaleString()} |
| **Average** | $${Math.round((estimatedCost.min + estimatedCost.max) / 2).toLocaleString()} |
| **Premium** | $${estimatedCost.max.toLocaleString()} |

---

### Financing Options
- **Cash discount**: 3-5% off total
- **0% financing**: 12-18 months (credit approval required)
- **Low-rate financing**: 6.99% APR for 5-10 years
- **Monthly payment**: ~$${Math.round((estimatedCost.min + estimatedCost.max) / 2 / 60).toLocaleString()}/month (60 months)

---

### Payment Schedule (Typical)
1. **Deposit**: 10-20% at contract signing
2. **Materials**: 30-40% when materials delivered
3. **Completion**: 40-60% upon final inspection
`;
  }

  return 'Analysis not available. Please try again.';
};

// Helper functions
function getClimateConsiderations(state: string): string {
  const hurricaneStates = ['FL', 'TX', 'LA', 'MS', 'AL', 'GA', 'SC', 'NC'];
  const snowStates = ['MN', 'WI', 'MI', 'NY', 'VT', 'NH', 'ME', 'MT', 'ND', 'SD', 'CO', 'WY'];
  const hotStates = ['AZ', 'NV', 'CA', 'TX', 'NM'];
  const hailStates = ['TX', 'OK', 'KS', 'NE', 'CO', 'SD', 'ND'];

  const considerations: string[] = [];

  if (hurricaneStates.includes(state)) {
    considerations.push('🌀 **Hurricane Zone**: Consider impact-resistant materials rated for 130+ mph winds');
  }
  if (snowStates.includes(state)) {
    considerations.push('❄️ **Snow Load**: Ensure proper structural support and ice dam prevention');
  }
  if (hotStates.includes(state)) {
    considerations.push('☀️ **High Heat**: Reflective/cool roof materials recommended for energy savings');
  }
  if (hailStates.includes(state)) {
    considerations.push('🌨️ **Hail Risk**: Impact-resistant Class 3 or 4 rated materials advised');
  }

  if (considerations.length === 0) {
    considerations.push('🌤️ **Moderate Climate**: Standard materials suitable with proper installation');
  }

  return considerations.join('\n');
}

function getMaterialSpecs(material: string): string {
  const specs: Record<string, string> = {
    asphalt: `- **Type**: Architectural/Dimensional Shingles
- **Weight**: 2-4 lbs/sq ft
- **Fire Rating**: Class A
- **Wind Rating**: 110-130 mph
- **Warranty**: 25-50 years`,
    metal: `- **Type**: Standing Seam or Metal Shingles
- **Weight**: 1-2 lbs/sq ft
- **Fire Rating**: Class A
- **Wind Rating**: 140+ mph
- **Warranty**: 40-70 years`,
    tile: `- **Type**: Clay or Concrete Tile
- **Weight**: 9-12 lbs/sq ft
- **Fire Rating**: Class A
- **Wind Rating**: 125+ mph
- **Warranty**: 50-100 years`,
    slate: `- **Type**: Natural Slate
- **Weight**: 10-15 lbs/sq ft
- **Fire Rating**: Class A
- **Wind Rating**: 110+ mph
- **Warranty**: 75-200 years`,
    wood: `- **Type**: Cedar Shakes
- **Weight**: 3-4 lbs/sq ft
- **Fire Rating**: Class B-C (treated)
- **Wind Rating**: 80-100 mph
- **Warranty**: 20-40 years`,
    flat: `- **Type**: TPO/EPDM Membrane
- **Weight**: 0.5-1 lbs/sq ft
- **Fire Rating**: Class A
- **Wind Rating**: 100+ mph
- **Warranty**: 15-25 years`,
  };
  return specs[material] || specs.asphalt;
}

function getMaterialScore(material: string, state: string, pitch: string): number {
  let score = 7;
  const hurricaneStates = ['FL', 'TX', 'LA', 'MS', 'AL', 'GA', 'SC', 'NC'];
  const hotStates = ['AZ', 'NV', 'CA', 'TX', 'NM'];

  if (material === 'metal' && hurricaneStates.includes(state)) score = 9;
  if (material === 'tile' && hotStates.includes(state)) score = 9;
  if (material === 'asphalt') score = 8;
  if (material === 'flat' && pitch === 'low') score = 9;
  if (material === 'slate') score = 9;

  return score;
}

function getMaterialReasons(material: string, state: string): string {
  const hurricaneStates = ['FL', 'TX', 'LA', 'MS', 'AL', 'GA', 'SC', 'NC'];
  
  if (hurricaneStates.includes(state) && material === 'metal') {
    return '✅ Excellent choice for hurricane-prone areas with superior wind resistance.';
  }
  return '✅ Good selection for your region with proper installation.';
}

function getBestMaterial(state: string, pitch: string): any {
  const hurricaneStates = ['FL', 'TX', 'LA', 'MS', 'AL', 'GA', 'SC', 'NC'];
  const hotStates = ['AZ', 'NV', 'CA', 'NM'];

  if (hurricaneStates.includes(state)) {
    return {
      name: 'Standing Seam Metal',
      description: 'Ideal for hurricane-prone regions with exceptional wind resistance.',
      pros: ['140+ mph wind rating', 'No exposed fasteners', 'Long lifespan', 'Low maintenance'],
      priceRange: '$10-18/sq ft installed'
    };
  }

  if (hotStates.includes(state)) {
    return {
      name: 'Cool Roof Tile',
      description: 'Excellent heat reflection and durability for hot climates.',
      pros: ['Superior heat reflection', '50+ year lifespan', 'Fire resistant', 'Classic aesthetic'],
      priceRange: '$12-20/sq ft installed'
    };
  }

  return {
    name: 'Architectural Asphalt Shingles',
    description: 'Best balance of cost, durability, and appearance for most regions.',
    pros: ['Cost-effective', '30-50 year warranty', 'Wide color selection', 'Easy to repair'],
    priceRange: '$4-7/sq ft installed'
  };
}

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const request: RoofAnalysisRequest = JSON.parse(event.body || '{}');
    const { action, data } = request;

    if (!action || !data) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing action or data' }),
      };
    }

    const systemPrompt = SYSTEM_PROMPTS[action];
    if (!systemPrompt) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid action' }),
      };
    }

    // Build user prompt with all details
    const userPrompt = `
Analyze this roofing project:

**Property Details:**
- Address: ${data.address}, ${data.city}, ${data.state}
- Roof Size: ${data.roofSize.toLocaleString()} square feet
- Roof Pitch: ${data.roofPitch}
- Selected Material: ${data.material}
- Estimated Cost Range: $${data.estimatedCost.min.toLocaleString()} - $${data.estimatedCost.max.toLocaleString()}
${data.roofAge ? `- Current Roof Age: ${data.roofAge} years` : ''}
${data.currentCondition ? `- Current Condition: ${data.currentCondition}` : ''}
${data.concerns?.length ? `- Homeowner Concerns: ${data.concerns.join(', ')}` : ''}

Please provide your professional ${action.replace('-', ' ')}.
`;

    // Try API call first
    if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your-gemini-api-key-here') {
      try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `${systemPrompt}\n\n${userPrompt}`
              }]
            }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2000,
            }
          })
        });

        if (response.ok) {
          const result = await response.json();
          const content = result.candidates?.[0]?.content?.parts?.[0]?.text;
          
          if (content) {
            return {
              statusCode: 200,
              headers: {
                'Access-Control-Allow-Origin': '*',
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                success: true,
                analysis: content,
                source: 'ai',
              }),
            };
          }
        }
      } catch (apiError) {
        console.error('API error, using fallback:', apiError);
      }
    }

    // Use fallback if API fails or no key
    const fallbackAnalysis = generateFallbackAnalysis(data, action);
    
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        success: true,
        analysis: fallbackAnalysis,
        source: 'fallback',
      }),
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};

export { handler };
