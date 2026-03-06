// AI Roof Analysis Service
// Analyzes roof images using OpenAI GPT-4 Vision

export interface AIRoofAnalysis {
  estimatedSquareFootage: { min: number; max: number };
  roofType: string;
  roofPitch: string;
  material: string;
  materialConfidence: number;
  condition: string;
  conditionScore: number;
  issues: string[];
  recommendations: string[];
  complexity: string;
  stories: number;
  features: string[];
  rawAnalysis?: string;
}

export interface AIRoofAnalysisResult {
  success: boolean;
  analysis?: AIRoofAnalysis;
  imageUrl?: string;
  error?: string;
}

// Convert file to base64
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Call OpenAI with base64 image
async function callOpenAIWithBase64(base64Image: string, address: string): Promise<AIRoofAnalysis> {
  const apiEndpoint = '/api/openai/v1/chat/completions';

  console.log('🤖 [AI-Service] Calling OpenAI with image...');

  const response = await fetch(apiEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert roofing contractor and estimator with 30+ years of experience. You analyze satellite/aerial images of residential and commercial properties to provide accurate roof assessments.

Your analysis must be in JSON format with these exact fields:
{
  "estimatedSquareFootage": { "min": number, "max": number },
  "roofType": "gable" | "hip" | "flat" | "mansard" | "gambrel" | "shed" | "combination",
  "roofPitch": "flat" | "low" | "medium" | "steep" | "very_steep",
  "material": "asphalt_shingles" | "metal" | "tile" | "slate" | "wood_shake" | "flat_membrane" | "unknown",
  "materialConfidence": number (0-100),
  "condition": "excellent" | "good" | "fair" | "poor" | "critical",
  "conditionScore": number (0-100),
  "issues": string[] (visible problems like moss, missing shingles, staining, sagging, debris),
  "recommendations": string[] (suggested actions),
  "complexity": "simple" | "moderate" | "complex" (based on shape, valleys, dormers, etc),
  "stories": number (estimated building stories),
  "features": string[] (dormers, skylights, chimneys, solar panels, vents, etc)
}

Important estimation guidelines:
- A typical single-story home is 1,500-2,500 sq ft footprint
- A typical 2-story home is 1,000-1,800 sq ft footprint per floor
- Apply pitch multipliers: flat=1.0, low=1.05, medium=1.15, steep=1.3, very_steep=1.45
- Always provide a range (±15-20% for uncertainty)

Return ONLY valid JSON, no other text.`
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Analyze this satellite/aerial image of the roof at "${address}". Provide a detailed assessment including estimated square footage, roof type, pitch, material, condition, and any visible issues. Return your analysis as JSON.`
            },
            {
              type: 'image_url',
              image_url: {
                url: base64Image,
                detail: 'high'
              }
            }
          ]
        }
      ],
      max_tokens: 1500,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('❌ [AI-Service] OpenAI error:', response.status, errorText);
    throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const analysisText = data.choices[0]?.message?.content;
  
  console.log('✅ [AI-Service] OpenAI response received');

  const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    const analysis = JSON.parse(jsonMatch[0]);
    analysis.rawAnalysis = analysisText;
    return analysis;
  }

  throw new Error('Could not parse AI response');
}

// Main analysis function - now accepts an image file
export async function analyzeRoofWithAI(address: string, imageFile?: File): Promise<AIRoofAnalysisResult> {
  console.log('🏠 [AI-Service] Starting analysis for:', address);
  
  try {
    if (!imageFile) {
      throw new Error('Please upload a satellite image of the roof');
    }

    // Convert file to base64
    console.log('📷 [AI-Service] Converting image to base64...');
    const base64Image = await fileToBase64(imageFile);

    // Call OpenAI with base64 image
    const analysis = await callOpenAIWithBase64(base64Image, address);

    return {
      success: true,
      analysis,
    };

  } catch (error: any) {
    console.error('❌ [AI-Service] Analysis failed:', error);
    return {
      success: false,
      error: error.message || 'Failed to analyze roof',
    };
  }
}
