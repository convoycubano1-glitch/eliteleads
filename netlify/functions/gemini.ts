import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

interface GenerateTextRequest {
  type: 'tagline' | 'description' | 'faq' | 'testimonial' | 'urgency' | 'financing' | 'full-content';
  businessName: string;
  niche: string;
  city: string;
  state: string;
  services?: string[];
  yearsInBusiness?: number;
  existingContent?: string;
}

interface GenerateImageRequest {
  type: 'gallery' | 'hero' | 'logo';
  niche: string;
  businessName: string;
  style?: string;
  description?: string;
}

// Fallback content when API is not available
const generateFallbackContent = (data: GenerateTextRequest) => {
  const { type, businessName, niche, city, state, yearsInBusiness } = data;
  const years = yearsInBusiness || 10;
  
  const fallbacks: Record<string, any> = {
    tagline: `${city}'s Most Trusted ${niche} Experts`,
    description: `Welcome to ${businessName}, ${city}'s premier ${niche.toLowerCase()} company serving ${state} and surrounding areas. With over ${years} years of experience, we've built our reputation on quality workmanship, honest pricing, and exceptional customer service.\n\nOur team of licensed and insured professionals is committed to exceeding your expectations on every project. We use only the highest quality materials and stand behind our work with comprehensive warranties.\n\nContact us today for a free estimate and discover why homeowners throughout ${city} choose ${businessName} for all their ${niche.toLowerCase()} needs. We look forward to serving you!`,
    faq: [
      { question: `How long have you been in business?`, answer: `${businessName} has been proudly serving ${city} and ${state} for over ${years} years. Our experience allows us to handle any project with confidence.` },
      { question: `Are you licensed and insured?`, answer: `Yes! We are fully licensed, bonded, and insured. We carry comprehensive liability insurance and workers' compensation to protect you and our team.` },
      { question: `Do you offer free estimates?`, answer: `Absolutely! We provide free, no-obligation estimates for all projects. Contact us today to schedule your consultation.` },
      { question: `What areas do you serve?`, answer: `We proudly serve ${city}, ${state} and all surrounding communities. Contact us to confirm we service your area.` }
    ],
    testimonial: [
      { customerName: "Michael R.", rating: 5, review: `Outstanding work from ${businessName}! Professional, on-time, and the quality exceeded our expectations. Highly recommend!`, projectType: niche },
      { customerName: "Sarah L.", rating: 5, review: `Best decision we made was choosing ${businessName}. Fair pricing, excellent communication, and beautiful results. Will definitely use again!`, projectType: niche },
      { customerName: "James T.", rating: 5, review: `From estimate to completion, the team was fantastic. They treated our home with respect and delivered exactly what they promised.`, projectType: niche }
    ],
    urgency: `⚡ Limited spots available this month! Book your free estimate today and save 10% on your project.`,
    financing: `💰 Flexible financing available! $0 down and affordable monthly payments to fit any budget. Get started today!`,
    'full-content': {
      tagline: `${city}'s Most Trusted ${niche} Experts`,
      description: `Welcome to ${businessName}, ${city}'s premier ${niche.toLowerCase()} company serving ${state} and surrounding areas. With over ${years} years of experience, we've built our reputation on quality workmanship, honest pricing, and exceptional customer service.\n\nOur team of licensed and insured professionals is committed to exceeding your expectations on every project. We use only the highest quality materials and stand behind our work with comprehensive warranties.\n\nContact us today for a free estimate and discover why homeowners throughout ${city} choose ${businessName} for all their ${niche.toLowerCase()} needs. We look forward to serving you!`,
      faqs: [
        { question: `How long have you been in business?`, answer: `${businessName} has been proudly serving ${city} and ${state} for over ${years} years.` },
        { question: `Are you licensed and insured?`, answer: `Yes! We are fully licensed, bonded, and insured for your protection.` },
        { question: `Do you offer free estimates?`, answer: `Absolutely! We provide free, no-obligation estimates for all projects.` },
        { question: `What areas do you serve?`, answer: `We proudly serve ${city}, ${state} and all surrounding communities.` }
      ],
      testimonials: [
        { customerName: "Michael R.", rating: 5, review: `Outstanding work! Professional and on-time.`, projectType: niche },
        { customerName: "Sarah L.", rating: 5, review: `Best decision we made. Fair pricing and excellent results!`, projectType: niche },
        { customerName: "James T.", rating: 5, review: `Fantastic team, delivered exactly what they promised.`, projectType: niche }
      ],
      urgencyText: `⚡ Limited spots available! Book your free estimate today.`,
      financingText: `💰 Flexible financing available! $0 down and affordable monthly payments.`
    }
  };
  
  return fallbacks[type] || '';
};

const SYSTEM_PROMPTS = {
  tagline: `You are an expert marketing copywriter specializing in home services businesses. 
Generate a compelling, professional tagline that:
- Is 5-10 words maximum
- Emphasizes trust, quality, and local expertise
- Is memorable and unique
- Avoids clichés
Return ONLY the tagline, nothing else. No quotes.`,

  description: `You are an expert marketing copywriter specializing in home services businesses.
Generate a professional business description that:
- Is 2-3 paragraphs (150-250 words total)
- Highlights experience, quality, and customer satisfaction
- Mentions the service area naturally
- Builds trust and credibility
- Uses a professional but friendly tone
- Includes a call-to-action at the end
Return ONLY the description, no quotes or labels.`,

  faq: `You are an expert in home services marketing.
Generate 4 frequently asked questions with answers for this business.
Each answer should be 2-3 sentences, helpful and professional.
Return ONLY a valid JSON array with this exact format, no markdown, no code blocks:
[{"question": "...", "answer": "..."}]`,

  testimonial: `You are creating realistic customer testimonials for a home services business.
Generate 3 realistic, diverse customer reviews that:
- Sound authentic (not too perfect)
- Mention specific aspects of the service
- Include the type of project when relevant
- Have ratings of 4-5 stars
Return ONLY a valid JSON array with this exact format, no markdown, no code blocks:
[{"customerName": "First L.", "rating": 5, "review": "...", "projectType": "..."}]`,

  urgency: `You are a marketing expert creating urgency messaging.
Generate a compelling urgency message that:
- Creates FOMO without being pushy
- Mentions limited availability or seasonal timing
- Is 1-2 sentences maximum
- Feels authentic, not salesy
Return ONLY the urgency text, nothing else. No quotes.`,

  financing: `You are a marketing expert.
Generate a professional financing message that:
- Highlights affordability and flexibility
- Mentions $0 down or low monthly payments
- Is 1-2 sentences
- Builds trust
Return ONLY the financing text, nothing else. No quotes.`,

  'full-content': `You are an expert marketing copywriter for home services businesses.
Generate complete landing page content. Return ONLY a valid JSON object (no markdown, no code blocks) with these fields:
{
  "tagline": "A compelling 5-10 word tagline",
  "description": "A 2-3 paragraph business description (150-250 words)",
  "faqs": [{"question": "...", "answer": "..."}, ...4 items],
  "testimonials": [{"customerName": "First L.", "rating": 5, "review": "...", "projectType": "..."}, ...3 items],
  "urgencyText": "A compelling urgency message",
  "financingText": "A financing promotion message"
}`
};

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  if (!GEMINI_API_KEY) {
    console.warn('GEMINI_API_KEY is not set, using fallback content');
    // Use fallback content instead of failing
    try {
      const body = JSON.parse(event.body || '{}');
      if (body.action === 'generate-text') {
        const fallbackContent = generateFallbackContent(body.data as GenerateTextRequest);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            content: fallbackContent,
            type: body.data?.type,
            fallback: true
          })
        };
      }
    } catch (e) {
      // Continue to error response
    }
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ 
        error: 'Gemini API key not configured',
        details: 'Please add GEMINI_API_KEY to your .env file'
      }) 
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { action } = body;

    if (action === 'generate-text') {
      return await handleTextGeneration(body.data as GenerateTextRequest, headers);
    } else if (action === 'generate-image') {
      // Gemini doesn't generate images directly, return a placeholder message
      return { 
        statusCode: 200, 
        headers, 
        body: JSON.stringify({ 
          success: true,
          type: body.data?.type,
          imageUrl: null,
          message: 'Image generation not available with Gemini. Please upload your own images.'
        }) 
      };
    } else {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid action' }) };
    }
  } catch (error) {
    console.error('Gemini function error:', error);
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ error: 'Internal server error', details: String(error) }) 
    };
  }
};

async function handleTextGeneration(data: GenerateTextRequest, headers: Record<string, string>) {
  const { type, businessName, niche, city, state, services, yearsInBusiness, existingContent } = data;

  const systemPrompt = SYSTEM_PROMPTS[type];
  if (!systemPrompt) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid generation type' }) };
  }

  let userPrompt = `Business: ${businessName}
Industry: ${niche}
Location: ${city}, ${state}`;

  if (services && services.length > 0) {
    userPrompt += `\nServices: ${services.join(', ')}`;
  }
  if (yearsInBusiness) {
    userPrompt += `\nYears in business: ${yearsInBusiness}`;
  }
  if (existingContent) {
    userPrompt += `\n\nImprove this existing content:\n${existingContent}`;
  }

  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: fullPrompt }]
        }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 2000,
        }
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Gemini API error, using fallback:', errorData);
      // Return fallback content instead of error
      const fallbackContent = generateFallbackContent(data);
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          content: fallbackContent,
          type,
          fallback: true
        })
      };
    }

    const result = await response.json();
    const content = result.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Parse JSON responses for faq, testimonial, and full-content
    let parsedContent: string | object = content.trim();
    
    if (type === 'faq' || type === 'testimonial' || type === 'full-content') {
      try {
        // Remove markdown code blocks if present
        let jsonStr = content.trim();
        if (jsonStr.startsWith('```json')) {
          jsonStr = jsonStr.replace(/^```json\n?/, '').replace(/\n?```$/, '');
        } else if (jsonStr.startsWith('```')) {
          jsonStr = jsonStr.replace(/^```\n?/, '').replace(/\n?```$/, '');
        }
        parsedContent = JSON.parse(jsonStr.trim());
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.log('Raw content:', content);
        // Return raw content if parsing fails
        parsedContent = content.trim();
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        content: parsedContent,
        type,
      }),
    };
  } catch (error) {
    console.error('Gemini generation error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Generation failed', details: String(error) }),
    };
  }
}

export { handler };
