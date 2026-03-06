// Test script to send emails directly via Resend API
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const FROM_EMAIL = 'RoofingLeads <info@roofingleads.space>';
const ADMIN_EMAIL = 'convoycubano@gmail.com';
const CALENDLY_LINK = 'https://calendly.com/convoycubano/roofing-lead';

const testLead = {
  name: 'Test User',
  email: 'convoycubano@gmail.com', // Send to your email for testing
  phone: '+1 (786) 555-1234',
  company: 'Test Roofing LLC',
  industry: 'Roofing',
  trackingUrl: 'https://roofingleads.space/tracking/RL-TEST123'
};

const generateLeadEmail = () => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: Arial, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center;">
        <h1 style="color: #0f172a; margin: 0; font-size: 28px;">🎉 Welcome to RoofingLeads!</h1>
      </div>
      
      <div style="padding: 40px; color: #f8fafc;">
        <p style="font-size: 18px; margin: 0 0 20px 0;">Hi <strong>${testLead.name}</strong>,</p>
        
        <p style="color: #94a3b8; font-size: 16px; line-height: 1.6;">
          Thank you for taking the first step towards explosive growth for <span style="color: #f59e0b; font-weight: bold;">${testLead.company}</span>!
        </p>
        
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0;">
          <h3 style="color: #f59e0b; margin: 0 0 16px 0;">📋 Your Information:</h3>
          <p style="color: #94a3b8; margin: 4px 0;">Company: ${testLead.company}</p>
          <p style="color: #94a3b8; margin: 4px 0;">Industry: ${testLead.industry}</p>
          <p style="color: #94a3b8; margin: 4px 0;">Phone: ${testLead.phone}</p>
        </div>
        
        <div style="text-align: center; margin-top: 40px;">
          <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: #f59e0b; color: #0f172a; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold;">📅 Book Your Strategy Call</a>
        </div>
        
        <div style="text-align: center; margin-top: 16px;">
          <a href="https://wa.me/17865432478" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: bold;">💬 Chat on WhatsApp</a>
        </div>
        
      </div>
      
      <div style="background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: #f59e0b; font-weight: bold; margin: 0 0 10px 0;">RoofingLeads</p>
        <p style="color: #64748b; font-size: 14px; margin: 0;">📧 info@roofingleads.space | 📞 +1 (786) 987-6934</p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

const generateAdminEmail = () => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: Arial, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
      
      <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🎯 ¡NUEVO LEAD!</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">${testLead.company}</p>
      </div>
      
      <div style="padding: 30px;">
        <div style="background-color: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="color: #1e293b; margin: 0 0 20px 0;">📋 Información del Lead</h2>
          <p style="margin: 8px 0;"><strong>Nombre:</strong> ${testLead.name}</p>
          <p style="margin: 8px 0;"><strong>Empresa:</strong> ${testLead.company}</p>
          <p style="margin: 8px 0;"><strong>Industria:</strong> ${testLead.industry}</p>
          <p style="margin: 8px 0;"><strong>Email:</strong> ${testLead.email}</p>
          <p style="margin: 8px 0;"><strong>Teléfono:</strong> ${testLead.phone}</p>
        </div>
        
        <div style="text-align: center;">
          <a href="https://wa.me/${testLead.phone.replace(/\D/g, '')}" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; margin: 6px;">💬 WhatsApp</a>
          <a href="tel:${testLead.phone}" style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; margin: 6px;">📞 Llamar</a>
        </div>
        
        <div style="background-color: #fef3c7; border-radius: 8px; padding: 16px; margin-top: 24px; border-left: 4px solid #f59e0b;">
          <p style="color: #92400e; margin: 0; font-size: 14px;">
            <strong>⏰ Recordatorio:</strong> Los leads tienen mayor conversión si se contactan dentro de los primeros 5 minutos.
          </p>
        </div>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

async function sendTestEmails() {
  console.log('🚀 Starting email test...\n');
  
  // Test 1: Send welcome email to lead
  console.log('📧 Test 1: Sending welcome email to lead...');
  try {
    const response1 = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: testLead.email,
        subject: `Welcome to RoofingLeads, ${testLead.name}! 🎉 Your Growth Journey Starts Now`,
        html: generateLeadEmail(),
        reply_to: 'info@roofingleads.space',
      }),
    });
    
    const result1 = await response1.json();
    console.log('   Status:', response1.ok ? '✅ SUCCESS' : '❌ FAILED');
    console.log('   Response:', JSON.stringify(result1, null, 2));
  } catch (error) {
    console.log('   ❌ Error:', error);
  }
  
  console.log('\n');
  
  // Test 2: Send admin notification
  console.log('📧 Test 2: Sending admin notification...');
  try {
    const response2 = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject: `🎯 NUEVO LEAD: ${testLead.name} - ${testLead.company} (${testLead.industry})`,
        html: generateAdminEmail(),
        reply_to: testLead.email,
      }),
    });
    
    const result2 = await response2.json();
    console.log('   Status:', response2.ok ? '✅ SUCCESS' : '❌ FAILED');
    console.log('   Response:', JSON.stringify(result2, null, 2));
  } catch (error) {
    console.log('   ❌ Error:', error);
  }
  
  console.log('\n✅ Test complete! Check convoycubano@gmail.com for the emails.');
}

sendTestEmails();
