// Test script to send a sample ROI Calculator email
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const FROM_EMAIL = 'EliteLeads <info@roofingleads.space>';
const TEST_EMAIL = 'convoycubano@gmail.com';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
};

const generateScriptDownloadEmail = (email: string, niche: string, calculatorData: any): string => {
  const nicheScripts: Record<string, { title: string; color: string; steps: string[] }> = {
    'Swimming Pools & Spas': {
      title: 'Pool Contractor',
      color: '#06b6d4',
      steps: [
        '<strong>Opening:</strong> "Hi [Name], this is [Your Name] from [Company]. I saw you\'re interested in a pool project - that\'s exciting! Before we talk numbers, can you tell me a bit about what you\'re envisioning?"',
        '<strong>Discovery:</strong> "What made you decide this is the right time for a pool? Is there a specific event or season you\'re hoping to have it ready for?"',
        '<strong>Budget Frame:</strong> "Pool projects typically range from $40K to $80K depending on features. Where does your vision fall in that range?"',
        '<strong>Urgency:</strong> "Our construction schedule fills up fast in the warm months. When were you hoping to start enjoying your pool?"',
        '<strong>Close:</strong> "Based on what you\'ve told me, I can put together a detailed proposal. I have availability for a site visit [tomorrow/this week] - would morning or afternoon work better?"'
      ]
    },
    'General Construction': {
      title: 'Construction Contractor',
      color: '#f97316',
      steps: [
        '<strong>Opening:</strong> "Hi [Name], this is [Your Name] from [Company]. I got your inquiry about your [project type]. I\'d love to learn more - what\'s driving this project for you?"',
        '<strong>Discovery:</strong> "Have you gotten any other quotes yet? What has your experience been so far?"',
        '<strong>Budget Frame:</strong> "Projects like this typically range from $X to $Y. Have you set aside a budget range you\'re comfortable with?"',
        '<strong>Differentiation:</strong> "What matters most to you - is it the timeline, the quality of materials, or staying on budget?"',
        '<strong>Close:</strong> "I\'d love to walk the property with you and give you a detailed scope. I have time [specific time] - does that work for your schedule?"'
      ]
    },
    'Solar Energy': {
      title: 'Solar Contractor',
      color: '#eab308',
      steps: [
        '<strong>Opening:</strong> "Hi [Name], this is [Your Name] from [Company]. I saw you\'re interested in solar - smart move with where energy prices are going. What got you thinking about solar right now?"',
        '<strong>Discovery:</strong> "Do you know what your average monthly electric bill is? That helps me calculate your potential savings."',
        '<strong>Value Build:</strong> "Based on that, you\'re looking at saving roughly $X per month. Over 25 years, that\'s $X in savings - plus the tax credits available right now."',
        '<strong>Urgency:</strong> "The federal tax credit is [current %] but it\'s scheduled to decrease. Are you looking to take advantage of that this tax year?"',
        '<strong>Close:</strong> "I can have a proposal with exact numbers in 24 hours. All I need is a copy of your electric bill. Can you text me a photo of it?"'
      ]
    },
    'HVAC Services': {
      title: 'HVAC Contractor',
      color: '#3b82f6',
      steps: [
        '<strong>Opening:</strong> "Hi [Name], this is [Your Name] from [Company]. I understand you\'re having [AC/heating] issues. How long has this been going on?"',
        '<strong>Urgency Assessment:</strong> "On a scale of 1-10, how urgent is this? Is your family comfortable right now?"',
        '<strong>Discovery:</strong> "How old is your current system? Do you know the last time it was serviced?"',
        '<strong>Options Frame:</strong> "I can come out today to diagnose the issue. If it\'s repairable, I\'ll give you options. If replacement makes more sense, I\'ll show you why and what the investment looks like."',
        '<strong>Close:</strong> "I can be there in [timeframe]. Let me confirm your address - is [address] correct?"'
      ]
    },
    'Landscaping': {
      title: 'Landscaping Contractor',
      color: '#10b981',
      steps: [
        '<strong>Opening:</strong> "Hi [Name], this is [Your Name] from [Company]. I love that you\'re thinking about transforming your outdoor space. What\'s your vision?"',
        '<strong>Discovery:</strong> "Is this more about curb appeal, outdoor living and entertaining, or both?"',
        '<strong>Budget Frame:</strong> "Projects like what you\'re describing typically range from $X to $Y. Where are you comfortable?"',
        '<strong>Timeline:</strong> "Are you hoping to have this done for a specific season or event?"',
        '<strong>Close:</strong> "I\'d love to walk your property and sketch out some ideas. I have availability [time] - would that work for you?"'
      ]
    }
  };

  const script = nicheScripts[niche] || nicheScripts['General Construction'];
  const CALENDLY_LINK = 'https://calendly.com/convoycubano/roofing-lead';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, ${script.color} 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800;">📄 Your ${script.title} Sales Script</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">+ Your Personalized ROI Report</p>
      </div>
      
      <!-- ROI Report Section -->
      ${calculatorData ? `
      <div style="padding: 30px; background-color: #0f172a;">
        <h2 style="color: #ffffff; text-align: center; margin: 0 0 24px 0;">📊 Your Projected Growth</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 16px; text-align: center; background-color: #1e293b; border-radius: 8px 0 0 8px;">
              <div style="color: #94a3b8; font-size: 12px; text-transform: uppercase;">Current Revenue</div>
              <div style="color: #94a3b8; font-size: 24px; font-weight: bold;">${formatCurrency(calculatorData.currentRevenue)}/mo</div>
            </td>
            <td style="padding: 16px; text-align: center; background-color: ${script.color}20;">
              <div style="color: ${script.color}; font-size: 12px; text-transform: uppercase;">With Elite Leads</div>
              <div style="color: ${script.color}; font-size: 24px; font-weight: bold;">${formatCurrency(calculatorData.projectedRevenue)}/mo</div>
            </td>
            <td style="padding: 16px; text-align: center; background-color: #22c55e20; border-radius: 0 8px 8px 0;">
              <div style="color: #22c55e; font-size: 12px; text-transform: uppercase;">Monthly Increase</div>
              <div style="color: #22c55e; font-size: 24px; font-weight: bold;">+${formatCurrency(calculatorData.increase)}</div>
            </td>
          </tr>
        </table>
        <div style="text-align: center; margin-top: 16px; padding: 16px; background-color: #22c55e15; border-radius: 8px; border: 1px solid #22c55e30;">
          <div style="color: #22c55e; font-size: 14px;">Annual Revenue Increase Potential</div>
          <div style="color: #22c55e; font-size: 32px; font-weight: bold;">+${formatCurrency(calculatorData.increase * 12)}</div>
        </div>
      </div>
      ` : ''}
      
      <!-- Sales Script Section -->
      <div style="padding: 30px;">
        <h2 style="color: #ffffff; margin: 0 0 8px 0;">🎯 The 5-Step Closing Script</h2>
        <p style="color: #94a3b8; margin: 0 0 24px 0; font-size: 14px;">Use this proven framework to close more ${niche.toLowerCase()} leads:</p>
        
        ${script.steps.map((step, index) => `
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; margin-bottom: 16px; border-left: 4px solid ${script.color};">
          <div style="color: ${script.color}; font-weight: bold; margin-bottom: 8px;">Step ${index + 1}</div>
          <p style="color: #f8fafc; margin: 0; font-size: 14px; line-height: 1.6;">${step}</p>
        </div>
        `).join('')}
        
        <!-- Pro Tips -->
        <div style="background-color: #fef3c7; border-radius: 12px; padding: 20px; margin-top: 24px;">
          <h3 style="color: #92400e; margin: 0 0 12px 0;">💡 Pro Tips to Close More Deals</h3>
          <ul style="color: #92400e; margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.8;">
            <li><strong>Speed to Lead:</strong> Call leads within 5 minutes of receiving them - close rates drop 80% after 30 minutes</li>
            <li><strong>Always Book Next Step:</strong> Never end a call without scheduling the next action (site visit, follow-up call, proposal review)</li>
            <li><strong>Text Summary:</strong> Send a personalized text summary after every call with key points discussed</li>
            <li><strong>Video Message:</strong> Send a 30-second personalized video to stand out from competitors</li>
            <li><strong>Follow-Up Cadence:</strong> Day 1, Day 3, Day 7, Day 14 - most deals close between touches 5-12</li>
          </ul>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="padding: 30px; text-align: center; background-color: #0f172a;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0;">Ready to Get More Leads to Practice On?</h3>
        <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${script.color}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">Book Your Strategy Call →</a>
        <p style="color: #64748b; font-size: 12px; margin-top: 16px;">Or reply to this email with any questions</p>
      </div>
      
      <!-- Footer -->
      <div style="background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${script.color}; font-weight: bold; margin: 0 0 10px 0;">EliteLeads</p>
        <p style="color: #64748b; font-size: 14px; margin: 0;">Premium Lead Generation for ${niche}</p>
        <p style="color: #475569; font-size: 12px; margin: 16px 0 0 0;">
          <a href="https://www.roofingleads.space" style="color: ${script.color}; text-decoration: none;">www.roofingleads.space</a>
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;
};

async function sendTestEmail() {
  // Simulated calculator data
  const calculatorData = {
    currentRevenue: 45000,
    projectedRevenue: 142500,
    increase: 97500,
    employees: 8,
    avgTicket: 45000
  };

  const niche = 'Swimming Pools & Spas';
  const emailHtml = generateScriptDownloadEmail(TEST_EMAIL, niche, calculatorData);

  console.log('📧 Sending test ROI + Script email...\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: TEST_EMAIL,
      subject: `🎯 Your Pool Contractor Sales Script + ROI Report`,
      html: emailHtml,
      reply_to: 'info@roofingleads.space',
    }),
  });

  const data = await response.json();
  
  if (response.ok) {
    console.log('✅ Email sent successfully!');
    console.log('   Email ID:', data.id);
    console.log('\n📊 ROI Report included:');
    console.log('   Current Revenue: $45,000/mo');
    console.log('   Projected Revenue: $142,500/mo');
    console.log('   Monthly Increase: +$97,500');
    console.log('   Annual Increase: +$1,170,000');
    console.log('\n📄 Script included: 5-Step Pool Contractor Sales Script');
    console.log('💡 Pro Tips included: 5 tips for closing more deals');
  } else {
    console.log('❌ Error sending email:', data);
  }
}

sendTestEmail();
