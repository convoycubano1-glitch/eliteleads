import type { Context } from "@netlify/functions";

// Get API keys from environment - Netlify functions use process.env directly
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GOOGLE_MAPS_API_KEY = process.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8';

interface RoofAnalysisRequest {
  address: string;
  lat?: number;
  lng?: number;
  imageUrl?: string;
}

interface RoofAnalysisResult {
  success: boolean;
  analysis?: {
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
    rawAnalysis: string;
  };
  imageUrl?: string;
  error?: string;
}

export default async (req: Request, context: Context): Promise<Response> => {
  console.log('🏠 [ROOF-AI] Function invoked');
  console.log('🔑 [ROOF-AI] OpenAI Key present:', !!OPENAI_API_KEY);
  console.log('🗺️ [ROOF-AI] Google Maps Key present:', !!GOOGLE_MAPS_API_KEY);

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }

  try {
    let body: RoofAnalysisRequest;
    try {
      body = await req.json();
    } catch (parseError) {
      console.error('❌ [ROOF-AI] Failed to parse request body');
      return new Response(JSON.stringify({ success: false, error: 'Invalid request body' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    console.log('🏠 [ROOF-AI] Analyzing roof for:', body.address);

    if (!OPENAI_API_KEY) {
      console.error('❌ [ROOF-AI] OpenAI API key not configured');
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'AI service not configured. Please add OPENAI_API_KEY to environment variables.' 
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    // Get satellite image URL
    let imageUrl = body.imageUrl;
    
    if (!imageUrl && body.lat && body.lng && GOOGLE_MAPS_API_KEY) {
      // Generate Google Maps Static API URL for satellite view
      imageUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${body.lat},${body.lng}&zoom=20&size=640x640&maptype=satellite&key=${GOOGLE_MAPS_API_KEY}`;
      console.log('🗺️ [ROOF-AI] Generated satellite image URL');
    }

    if (!imageUrl) {
      // If no coordinates, try to geocode the address first
      if (body.address && GOOGLE_MAPS_API_KEY) {
        const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(body.address)}&key=${GOOGLE_MAPS_API_KEY}`;
        const geocodeResponse = await fetch(geocodeUrl);
        const geocodeData = await geocodeResponse.json();
        
        if (geocodeData.results && geocodeData.results.length > 0) {
          const location = geocodeData.results[0].geometry.location;
          imageUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${location.lat},${location.lng}&zoom=20&size=640x640&maptype=satellite&key=${GOOGLE_MAPS_API_KEY}`;
          console.log('🗺️ [ROOF-AI] Geocoded address and generated satellite image');
        }
      }
    }

    if (!imageUrl) {
      throw new Error('Could not generate satellite image for this address');
    }

    // Call OpenAI GPT-4 Vision to analyze the roof
    console.log('🤖 [ROOF-AI] Sending image to GPT-4 Vision for analysis...');
    
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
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
- For square footage, consider the roof footprint and pitch multiplier
- A typical single-story home is 1,500-2,500 sq ft footprint
- A typical 2-story home is 1,000-1,800 sq ft footprint per floor
- Apply pitch multipliers: flat=1.0, low=1.05, medium=1.15, steep=1.3, very_steep=1.45
- Always provide a range (±15-20% for uncertainty)
- Consider shadows and angles for pitch estimation
- Look for color patterns, texture, and aging signs for material and condition

Return ONLY valid JSON, no other text.`
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Analyze this satellite image of the roof at "${body.address}". Provide a detailed assessment including estimated square footage, roof type, pitch, material, condition, and any visible issues. Return your analysis as JSON.`
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageUrl,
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

    if (!openaiResponse.ok) {
      const errorText = await openaiResponse.text();
      console.error('❌ [ROOF-AI] OpenAI error:', errorText);
      throw new Error(`OpenAI API error: ${openaiResponse.status}`);
    }

    const openaiData = await openaiResponse.json();
    const analysisText = openaiData.choices[0]?.message?.content;
    
    console.log('✅ [ROOF-AI] Received analysis from GPT-4 Vision');
    console.log('📊 [ROOF-AI] Raw response:', analysisText);

    // Parse the JSON response
    let analysis;
    try {
      // Try to extract JSON from the response (in case there's extra text)
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('⚠️ [ROOF-AI] Failed to parse JSON, using raw text');
      analysis = {
        estimatedSquareFootage: { min: 1500, max: 2500 },
        roofType: 'unknown',
        roofPitch: 'medium',
        material: 'unknown',
        materialConfidence: 0,
        condition: 'unknown',
        conditionScore: 50,
        issues: ['Unable to fully analyze image'],
        recommendations: ['Schedule in-person inspection'],
        complexity: 'moderate',
        stories: 1,
        features: [],
        rawAnalysis: analysisText
      };
    }

    // Add raw analysis for reference
    analysis.rawAnalysis = analysisText;

    const result: RoofAnalysisResult = {
      success: true,
      analysis,
      imageUrl,
    };

    console.log('✅ [ROOF-AI] Analysis complete:', JSON.stringify(analysis, null, 2));

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });

  } catch (error: any) {
    console.error('❌ [ROOF-AI] Error:', error.message);
    
    return new Response(JSON.stringify({
      success: false,
      error: error.message || 'Failed to analyze roof',
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }
};

export const config = {
  path: "/api/analyze-roof"
};
