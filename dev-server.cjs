// Development server to handle Netlify functions locally
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

const GOOGLE_MAPS_API_KEY = process.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8';
const OPENAI_API_KEY = process.env.VITE_OPENAI_API_KEY;

// Get satellite image endpoint - fetches from Google and returns base64
app.post('/api/get-satellite-image', async (req, res) => {
  try {
    const { address, lat, lng, zoom = 20 } = req.body;
    
    console.log('📍 Fetching satellite image...');
    console.log('   Address:', address);
    console.log('   Coords:', lat, lng);
    console.log('   Zoom:', zoom);

    let imageUrl;
    
    if (lat && lng) {
      // Use coordinates directly
      imageUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=${zoom}&size=640x640&maptype=satellite&key=${GOOGLE_MAPS_API_KEY}`;
    } else if (address) {
      // Use address
      const encodedAddress = encodeURIComponent(address);
      imageUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${encodedAddress}&zoom=${zoom}&size=640x640&maptype=satellite&key=${GOOGLE_MAPS_API_KEY}`;
    } else {
      return res.status(400).json({ error: 'Address or coordinates required' });
    }

    console.log('🗺️ Fetching:', imageUrl);

    const response = await fetch(imageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    if (!response.ok) {
      console.error('❌ Google Maps error:', response.status, response.statusText);
      return res.status(500).json({ 
        error: `Google Maps error: ${response.status}`,
        details: response.statusText
      });
    }

    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    const mimeType = response.headers.get('content-type') || 'image/png';
    const dataUrl = `data:${mimeType};base64,${base64}`;

    console.log('✅ Image fetched, size:', base64.length);

    res.json({
      success: true,
      imageBase64: dataUrl,
    });

  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// OpenAI proxy endpoint
app.post('/api/openai/v1/chat/completions', async (req, res) => {
  try {
    console.log('🤖 Proxying to OpenAI...');
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ OpenAI error:', data);
    } else {
      console.log('✅ OpenAI response received');
    }
    
    res.status(response.status).json(data);

  } catch (error) {
    console.error('❌ OpenAI Error:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3088;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Dev API server running on http://localhost:${PORT}`);
  console.log('📍 Endpoints:');
  console.log('   POST /api/get-satellite-image');
  console.log('   POST /api/openai/v1/chat/completions');
  console.log('');
  console.log('🔑 API Keys:');
  console.log('   OpenAI:', OPENAI_API_KEY ? '✅ Configured' : '❌ Missing');
  console.log('   Google Maps:', GOOGLE_MAPS_API_KEY ? '✅ Configured' : '❌ Missing');
  console.log('');
  console.log('⏳ Waiting for requests...');
});
