import { GoogleGenAI, Type } from "@google/genai";
import { Industry, AIStrategyResponse } from "../types";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const generateBusinessStrategy = async (
  industry: Industry,
  revenue: string,
  company: string
): Promise<AIStrategyResponse> => {
  // Check if API key is configured
  if (!GEMINI_API_KEY) {
    console.warn("Gemini API key not configured, returning mock strategy");
    // Return a professional mock strategy when API key is not available
    return generateMockStrategy(industry, revenue, company);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    
    const prompt = `Act as an expert marketing consultant for home service businesses. 
    The company is named "${company}", they are in the ${industry} sector, and their current monthly revenue is ${revenue}.
    Provide an aggressive growth strategy based on high-quality lead generation. 
    The response must be in English.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keySteps: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            estimatedGrowth: { type: Type.STRING },
            marketInsight: { type: Type.STRING }
          },
          required: ["summary", "keySteps", "estimatedGrowth", "marketInsight"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Fallback to mock strategy on error
    return generateMockStrategy(industry, revenue, company);
  }
};

// Generate a professional mock strategy when API is unavailable
const generateMockStrategy = (
  industry: Industry,
  revenue: string,
  company: string
): AIStrategyResponse => {
  const industryStrategies: Record<string, { insight: string; growth: string }> = {
    "Roofing": {
      insight: "The roofing industry is experiencing a 12% annual growth, with storm damage repairs and energy-efficient upgrades driving demand. Homeowners increasingly search online for trusted contractors.",
      growth: "Based on your current revenue and industry benchmarks, we project a 40-65% increase in qualified leads within 90 days."
    },
    "Solar": {
      insight: "Solar installations are at an all-time high with 30% YoY growth. Federal tax incentives and rising energy costs make this the perfect time to capture market share.",
      growth: "With targeted campaigns, expect a 50-80% increase in consultation requests within the first quarter."
    },
    "HVAC": {
      insight: "HVAC services see peak demand during seasonal transitions. Emergency repairs and energy-efficient system upgrades represent the highest-margin opportunities.",
      growth: "Seasonal targeting combined with local SEO can drive 35-55% more qualified service calls."
    },
    "Plumbing": {
      insight: "Plumbing emergencies drive 60% of new customer acquisitions. Building brand awareness ensures you're the first call when issues arise.",
      growth: "Expect a 30-50% increase in emergency and scheduled service bookings."
    },
    "Painting": {
      insight: "Residential painting projects typically follow real estate trends. Home improvement and curb appeal remain top priorities for homeowners.",
      growth: "Visual marketing and before/after campaigns can increase quote requests by 45-70%."
    },
    "Landscaping": {
      insight: "Landscaping services peak in spring and fall. Maintenance contracts provide recurring revenue stability.",
      growth: "Seasonal campaigns combined with referral programs can boost new contracts by 40-60%."
    },
    "General Contracting": {
      insight: "General contracting benefits from home renovation trends. Kitchen and bathroom remodels represent the highest-value projects.",
      growth: "Targeted local campaigns can increase project inquiries by 35-55%."
    }
  };

  const strategyData = industryStrategies[industry] || industryStrategies["Roofing"];

  return {
    summary: `${company} is positioned for significant growth in the ${industry} sector. Our analysis reveals untapped potential in your local market, with competitors leaving opportunities on the table. By implementing a data-driven lead generation strategy combined with conversion optimization, you can dominate your service area and achieve sustainable growth.`,
    keySteps: [
      `Launch hyper-targeted Google Ads campaigns focusing on high-intent ${industry.toLowerCase()} keywords in your service area`,
      `Implement a review generation system to build social proof and improve local search rankings`,
      `Create a landing page optimized for conversions with clear CTAs and trust signals`,
      `Set up automated lead nurturing sequences to convert inquiries into booked appointments`,
      `Deploy retargeting campaigns to capture prospects who visited but didn't convert`,
      `Establish referral partnerships with complementary home service businesses`
    ],
    estimatedGrowth: strategyData.growth,
    marketInsight: strategyData.insight
  };
};
