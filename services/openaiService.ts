// AI Service - Client-side API calls (using Gemini)
import { Industry } from '../types';

const API_URL = '/.netlify/functions/gemini';

export type GenerationType = 'tagline' | 'description' | 'faq' | 'testimonial' | 'urgency' | 'financing' | 'full-content';
export type ImageType = 'gallery' | 'hero' | 'logo';

interface GenerateTextParams {
  type: GenerationType;
  businessName: string;
  niche: Industry | string;
  city: string;
  state: string;
  services?: string[];
  yearsInBusiness?: number;
  existingContent?: string;
}

interface GenerateImageParams {
  type: ImageType;
  niche: Industry | string;
  businessName: string;
  style?: string;
  description?: string;
}

interface TextGenerationResult {
  success: boolean;
  content: string | object;
  type: GenerationType;
  error?: string;
}

interface ImageGenerationResult {
  success: boolean;
  imageUrl?: string;
  revisedPrompt?: string;
  type: ImageType;
  error?: string;
}

export const generateText = async (params: GenerateTextParams): Promise<TextGenerationResult> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate-text',
        data: params,
      }),
    });

    if (response.status === 404) {
      throw new Error('AI service not available. Please run "npm run dev:netlify" instead of "npm run dev" to test AI features locally, or deploy to Netlify.');
    }

    if (!response.ok) {
      let errorMessage = 'Failed to generate text';
      let errorDetails = '';
      try {
        const error = await response.json();
        errorMessage = error.error || errorMessage;
        errorDetails = error.details || '';
        console.error('API Error Details:', error);
      } catch {
        // Response body might be empty
      }
      throw new Error(errorDetails ? `${errorMessage}: ${errorDetails}` : errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Generate text error:', error);
    return {
      success: false,
      content: '',
      type: params.type,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

export const generateImage = async (params: GenerateImageParams): Promise<ImageGenerationResult> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate-image',
        data: params,
      }),
    });

    if (response.status === 404) {
      throw new Error('AI service not available. Please run "npm run dev:netlify" instead of "npm run dev" to test AI features locally, or deploy to Netlify.');
    }

    if (!response.ok) {
      let errorMessage = 'Failed to generate image';
      try {
        const error = await response.json();
        errorMessage = error.error || errorMessage;
      } catch {
        // Response body might be empty
      }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Generate image error:', error);
    return {
      success: false,
      type: params.type,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

// Generate all content at once
export const generateAllContent = async (params: Omit<GenerateTextParams, 'type'>): Promise<{
  tagline?: string;
  description?: string;
  faqs?: { question: string; answer: string }[];
  testimonials?: { customerName: string; rating: number; review: string; projectType: string }[];
  urgencyText?: string;
  financingText?: string;
  error?: string;
}> => {
  const result = await generateText({ ...params, type: 'full-content' });
  
  if (!result.success || typeof result.content !== 'object') {
    return { error: result.error || 'Failed to generate content' };
  }

  return result.content as {
    tagline: string;
    description: string;
    faqs: { question: string; answer: string }[];
    testimonials: { customerName: string; rating: number; review: string; projectType: string }[];
    urgencyText: string;
    financingText: string;
  };
};
