// Test OpenAI API directly
const testOpenAI = async () => {
  try {
    console.log('Testing OpenAI function...\n');
    
    const response = await fetch('http://localhost:8888/.netlify/functions/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate-text',
        data: {
          type: 'tagline',
          businessName: 'Test Roofing Pro',
          niche: 'Roofing',
          city: 'Miami',
          state: 'FL'
        }
      })
    });
    
    console.log('Response status:', response.status);
    
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
    
  } catch (error) {
    console.error('Error:', error);
  }
};

testOpenAI();
