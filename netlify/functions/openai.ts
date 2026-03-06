import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

interface GenerateTextRequest {
  type: 'tagline' | 'description' | 'faq' | 'testimonial' | 'urgency' | 'financing' | 'full-content';
  businessName: string;
  niche: string;
  city: string;
  state: string;
  services?: string[];
  yearsInBusiness?: number;
  existingContent?: string; // For improving existing content
}

interface GenerateImageRequest {
  type: 'gallery' | 'hero' | 'logo';
  niche: string;
  businessName: string;
  style?: string;
  description?: string;
}

const SYSTEM_PROMPTS = {
  tagline: `You are an expert marketing copywriter specializing in home services businesses. 
Generate a compelling, professional tagline that:
- Is 5-10 words maximum
- Emphasizes trust, quality, and local expertise
- Is memorable and unique
- Avoids clichés
Return ONLY the tagline, nothing else.`,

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
Return as JSON array: [{"question": "...", "answer": "..."}]
Return ONLY the JSON array, nothing else.`,

  testimonial: `You are creating realistic customer testimonials for a home services business.
Generate 3 realistic, diverse customer reviews that:
- Sound authentic (not too perfect)
- Mention specific aspects of the service
- Include the type of project when relevant
- Have ratings of 4-5 stars
Return as JSON array: [{"customerName": "First L.", "rating": 5, "review": "...", "projectType": "..."}]
Return ONLY the JSON array, nothing else.`,

  urgency: `You are a marketing expert creating urgency messaging.
Generate a compelling urgency message that:
- Creates FOMO without being pushy
- Mentions limited availability or seasonal timing
- Is 1-2 sentences maximum
- Feels authentic, not salesy
Return ONLY the urgency text, nothing else.`,

  financing: `You are a marketing expert.
Generate a professional financing message that:
- Highlights affordability and flexibility
- Mentions $0 down or low monthly payments
- Is 1-2 sentences
- Builds trust
Return ONLY the financing text, nothing else.`,

  'full-content': `You are an expert marketing copywriter for home services businesses.
Generate complete landing page content including:
1. tagline: A compelling 5-10 word tagline
2. description: A 2-3 paragraph business description (150-250 words)
3. faqs: 4 FAQs with answers as array
4. testimonials: 3 realistic reviews as array
5. urgencyText: A compelling urgency message
6. financingText: A financing promotion message

Return as JSON object with all these fields.
For faqs: [{"question": "...", "answer": "..."}]
For testimonials: [{"customerName": "First L.", "rating": 5, "review": "...", "projectType": "..."}]`
};

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  // CORS headers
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

  if (!OPENAI_API_KEY) {
    console.error('OPENAI_API_KEY is not set in environment variables');
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ 
        error: 'OpenAI API key not configured',
        details: 'Please add OPENAI_API_KEY to your .env file or Netlify environment variables'
      }) 
    };
  }
  
  // Log that we have the key (but not the key itself for security)
  console.log('OpenAI API Key loaded:', OPENAI_API_KEY.substring(0, 10) + '...');

  try {
    const body = JSON.parse(event.body || '{}');
    const { action } = body;

    if (action === 'generate-text') {
      return await handleTextGeneration(body.data as GenerateTextRequest, headers);
    } else if (action === 'generate-image') {
      return await handleImageGeneration(body.data as GenerateImageRequest, headers);
    } else {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid action' }) };
    }
  } catch (error) {
    console.error('OpenAI function error:', error);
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

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenAI API error:', errorData);
      return { 
        statusCode: response.status, 
        headers, 
        body: JSON.stringify({ error: 'OpenAI API error', details: errorData }) 
      };
    }

    const result = await response.json();
    const content = result.choices[0]?.message?.content?.trim();

    // Parse JSON responses for FAQ, testimonials, and full-content
    let parsedContent = content;
    if (type === 'faq' || type === 'testimonial') {
      try {
        // Extract JSON from the response (handles markdown code blocks)
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          parsedContent = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        console.error('JSON parse error:', e);
      }
    } else if (type === 'full-content') {
      try {
        // Extract JSON object from the response
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedContent = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        console.error('JSON parse error:', e);
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ 
        success: true, 
        content: parsedContent,
        type 
      }),
    };
  } catch (error) {
    console.error('Text generation error:', error);
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ error: 'Failed to generate text' }) 
    };
  }
}

async function handleImageGeneration(data: GenerateImageRequest, headers: Record<string, string>) {
  const { type, niche, businessName, style = 'professional photography', description } = data;

  // Build image prompt based on type and niche
  let imagePrompt = '';
  
  const nicheImageDescriptions: Record<string, string> = {
    'Roofing': 'beautiful residential home with a new roof installation, sunny day, professional roofing work',
    'Swimming Pools': 'stunning backyard swimming pool with crystal clear water, modern design, landscaping',
    'Solar Energy': 'modern home with solar panels on roof, clean energy, bright sunny day',
    'HVAC Services': 'modern HVAC system installation, clean home interior, comfortable living space',
    'General Construction': 'beautiful home renovation, modern kitchen or bathroom remodel, high-end finishes',
    'Landscaping': 'gorgeous landscaped backyard, green lawn, flower beds, outdoor living space',
    'Remodeling': 'stunning home interior remodel, modern kitchen with island, high-end finishes'
  };

  if (type === 'gallery') {
    const baseDescription = nicheImageDescriptions[niche] || 'professional home improvement project';
    imagePrompt = description 
      ? `${description}, ${style}, high quality, realistic`
      : `${baseDescription}, ${style}, high quality, realistic, portfolio photo for ${businessName}`;
  } else if (type === 'hero') {
    const baseDescription = nicheImageDescriptions[niche] || 'professional home improvement';
    imagePrompt = `${baseDescription}, wide angle shot, professional ${style}, hero image for website, high quality`;
  } else if (type === 'logo') {
    imagePrompt = `Professional modern logo design for ${businessName}, ${niche} company, clean minimal design, white background`;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: imagePrompt,
        n: 1,
        size: type === 'logo' ? '1024x1024' : '1792x1024',
        quality: 'hd',
        style: 'natural',
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('DALL-E API error:', errorData);
      return { 
        statusCode: response.status, 
        headers, 
        body: JSON.stringify({ error: 'Image generation failed', details: errorData }) 
      };
    }

    const result = await response.json();
    const imageUrl = result.data[0]?.url;
    const revisedPrompt = result.data[0]?.revised_prompt;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ 
        success: true, 
        imageUrl,
        revisedPrompt,
        type 
      }),
    };
  } catch (error) {
    console.error('Image generation error:', error);
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ error: 'Failed to generate image' }) 
    };
  }
}

export { handler };
