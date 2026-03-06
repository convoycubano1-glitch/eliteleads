import type { Handler } from '@netlify/functions';

const GOOGLE_MAPS_API_KEY = process.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8';

export const handler: Handler = async (event) => {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { address } = JSON.parse(event.body || '{}');

    if (!address) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Address is required' }),
      };
    }

    console.log('📍 Fetching satellite image for:', address);

    // Generate satellite image URL
    const encodedAddress = encodeURIComponent(address);
    const imageUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${encodedAddress}&zoom=20&size=640x640&maptype=satellite&key=${GOOGLE_MAPS_API_KEY}`;

    // Fetch the image from server-side (no CORS/referrer restrictions)
    const response = await fetch(imageUrl);
    
    if (!response.ok) {
      console.error('❌ Failed to fetch image:', response.status, response.statusText);
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ 
          error: `Failed to fetch satellite image: ${response.status}`,
          details: response.statusText
        }),
      };
    }

    // Convert to base64
    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    const mimeType = response.headers.get('content-type') || 'image/png';
    const dataUrl = `data:${mimeType};base64,${base64}`;

    console.log('✅ Image fetched successfully, base64 length:', base64.length);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        imageBase64: dataUrl,
        imageUrl: imageUrl,
      }),
    };

  } catch (error: any) {
    console.error('❌ Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: error.message || 'Failed to get satellite image',
      }),
    };
  }
};
