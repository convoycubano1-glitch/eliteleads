// Test Apify Cold Email Templates - Sends sample emails to verify templates
import axios from 'axios';

const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const FROM_EMAIL = 'RoofingLeads <info@roofingleads.space>';
const TEST_EMAIL = 'convoycubano@gmail.com';
const APIFY_API_KEY = process.env.APIFY_API_KEY || '';
const DATASET_ID = process.env.APIFY_DATASET_ID || '';
const CALENDLY_LINK = 'https://calendly.com/convoycubano/roofing-lead';

// Template data for sender
const senderData = {
  senderName: 'Neiver Alvarez',
  senderTitle: 'Lead Generation Specialist',
  senderPhone: '+1 (786) 987-6934',
  senderEmail: 'info@roofingleads.space',
  unsubscribeLink: 'https://roofingleads.space/unsubscribe'
};

// Email templates
const emailStyles = `
  body { margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
  .header { padding: 32px 40px; border-bottom: 1px solid #e2e8f0; }
  .logo { font-size: 24px; font-weight: 800; color: #0f172a; }
  .logo span { color: #f59e0b; }
  .content { padding: 40px; color: #334155; font-size: 16px; line-height: 1.7; }
  .highlight { color: #f59e0b; font-weight: 600; }
  .cta-btn { display: inline-block; background-color: #f59e0b; color: #0f172a !important; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 700; font-size: 16px; margin: 24px 0; }
  .stats-box { background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0; color: #f8fafc; text-align: center; }
  .signature { padding: 24px 40px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; }
  .footer { padding: 24px 40px; text-align: center; font-size: 12px; color: #94a3b8; }
  .testimonial { background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin: 24px 0; border-radius: 0 8px 8px 0; }
`;

interface BusinessContact {
  name: string;
  email: string;
  phone?: string;
  website?: string;
  city?: string;
  state?: string;
  category?: string;
}

// Template 1: Introduction Email - AUTHORITY VERSION
function generateTemplate1(business: BusinessContact) {
  return {
    subject: `quick question about your roofing leads`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="color: #1a1a1a; font-size: 16px; line-height: 1.8;">
      <p>Hi,</p>
      
      <p>quick question —<br>
      how many quotes did you send last month that never turned into a job?</p>
      
      <p>Most roofing companies I speak with tell me the same thing:<br>
      they're busy… but the money doesn't match the effort.</p>
      
      <p>Not because of a lack of leads —<br>
      but because there's no real system to filter, follow up, and close.</p>
      
      <p><strong>That's what we build.</strong></p>
      
      <p>We don't sell ads.<br>
      We build systems that turn traffic into real roofing jobs.</p>
      
      <p>If it doesn't generate real opportunities,<br>
      we keep working until it does.</p>
      
      <p>Would it make sense to show you how this could work for ${business.name}?</p>
      
      <p style="margin-top: 32px;">
        <strong>Neiver</strong><br>
        <span style="color: #666;">WhatsApp: +1 786-543-2478</span>
      </p>
    </div>
  </div>
</body>
</html>`
  };
}

// Template 2: Case Study Email - AUTHORITY VERSION (Pain + Proof)
function generateTemplate2(business: BusinessContact) {
  return {
    subject: `the estimator problem`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="color: #1a1a1a; font-size: 16px; line-height: 1.8;">
      <p>Hey,</p>
      
      <p>I was talking to a roofer last week who told me something interesting.</p>
      
      <p>He said: <em>"My estimator drove 45 minutes for a quote last Tuesday. The homeowner ghosted him. Third time that week."</em></p>
      
      <p>Sound familiar?</p>
      
      <p>Here's what changed for him:</p>
      
      <p>We set up a simple system where every lead gets pre-qualified <strong>before</strong> his guy drives out.<br>
      Budget? Confirmed.<br>
      Timeline? This month.<br>
      Decision maker? On site.</p>
      
      <p>Now his close rate went from 20% to 48%.<br>
      Same leads. Same estimator. Different system.</p>
      
      <p>If your crew is wasting time on bad estimates,<br>
      that's a fixable problem.</p>
      
      <p>Want me to show you how we'd set this up for ${business.name}?</p>
      
      <p style="margin-top: 32px;">
        <strong>Neiver</strong><br>
        <span style="color: #666;">WhatsApp: +1 786-543-2478</span>
      </p>
    </div>
  </div>
</body>
</html>`
  };
}

// Template 3: Direct Offer Email - AUTHORITY VERSION (Scarcity + Value)
function generateTemplate3(business: BusinessContact) {
  return {
    subject: `slow months ahead?`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="color: #1a1a1a; font-size: 16px; line-height: 1.8;">
      <p>Hey,</p>
      
      <p>February and March are usually the slowest months for roofing in ${business.state || 'Florida'}.</p>
      
      <p>Most contractors wait until April to figure out where the work is coming from.<br>
      By then, they're behind.</p>
      
      <p>The ones who stay booked year-round?<br>
      They have systems running <strong>before</strong> they need them.</p>
      
      <p>Right now I'm taking on 3 new roofing companies in ${business.city || 'South Florida'}.<br>
      I have one spot left this month.</p>
      
      <p>If you want to see what we'd build for ${business.name},<br>
      let me know and I'll send you a quick breakdown.</p>
      
      <p>No pitch. Just the plan.</p>
      
      <p style="margin-top: 32px;">
        <strong>Neiver</strong><br>
        <span style="color: #666;">WhatsApp: +1 786-543-2478</span>
      </p>
    </div>
  </div>
</body>
</html>`
  };
}

// Template 4: Follow-up Email - AUTHORITY VERSION (Direct + Exit)
function generateTemplate4(business: BusinessContact) {
  return {
    subject: `closing the loop`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="color: #1a1a1a; font-size: 16px; line-height: 1.8;">
      <p>Hey,</p>
      
      <p>I sent a couple emails about helping ${business.name} get more roofing jobs.</p>
      
      <p>Haven't heard back, so I'm guessing one of three things:</p>
      
      <p>
        1. You're swamped and this fell through the cracks<br>
        2. You're not looking for more work right now<br>
        3. You tried something similar before and it didn't work
      </p>
      
      <p>If it's #1 — just reply "later" and I'll follow up in a few weeks.</p>
      
      <p>If it's #2 — congrats, that's a good problem to have.</p>
      
      <p>If it's #3 — I'd actually love to hear what happened.<br>
      Helps me understand what's broken in this industry.</p>
      
      <p>Either way, I'll leave it here.</p>
      
      <p style="margin-top: 32px;">
        <strong>Neiver</strong><br>
        <span style="color: #666;">WhatsApp: +1 786-543-2478</span>
      </p>
    </div>
  </div>
</body>
</html>`
  };
}

// Fetch sample data from Apify
async function fetchApifySample(): Promise<BusinessContact[]> {
  console.log('📊 Fetching sample data from Apify...\n');
  
  try {
    const url = `https://api.apify.com/v2/datasets/${DATASET_ID}/items?token=${APIFY_API_KEY}&limit=10&format=json`;
    const response = await axios.get(url);
    const items = response.data;
    
    console.log(`✅ Fetched ${items.length} items from Apify\n`);
    
    // Transform data
    const contacts: BusinessContact[] = items.map((item: any) => ({
      name: item.title || item.name || 'Business',
      email: item.email || (item.emails && item.emails[0]) || '',
      phone: item.phone || (item.phones && item.phones[0]) || '',
      website: item.website || item.url || '',
      city: item.city || 'Miami',
      state: item.state || 'FL',
      category: item.categoryName || (item.categories && item.categories[0]) || 'Contractor'
    })).filter((c: BusinessContact) => c.email && c.email.includes('@'));
    
    return contacts;
  } catch (error) {
    console.error('❌ Error fetching from Apify:', error);
    // Return mock data if API fails
    return [{
      name: 'ABC Roofing Company',
      email: TEST_EMAIL,
      phone: '+1 (305) 555-1234',
      website: 'www.abcroofing.com',
      city: 'Miami',
      state: 'FL',
      category: 'Roofing Contractor'
    }];
  }
}

// Send test emails
async function sendTestEmails() {
  console.log('🚀 Testing Apify Cold Email Templates\n');
  console.log('=' .repeat(50) + '\n');
  
  // Fetch sample from Apify
  const contacts = await fetchApifySample();
  
  // Use first contact or mock data
  const sampleBusiness = contacts[0] || {
    name: 'Sample Roofing Co',
    email: TEST_EMAIL,
    city: 'Miami',
    state: 'FL',
    category: 'Roofing Contractor'
  };
  
  console.log('📧 Sample Business Data:');
  console.log(`   Name: ${sampleBusiness.name}`);
  console.log(`   City: ${sampleBusiness.city}`);
  console.log(`   Category: ${sampleBusiness.category}`);
  console.log(`   Email: ${sampleBusiness.email}\n`);
  
  // Generate all 4 templates
  const templates = [
    { name: 'Template 1: Introduction', ...generateTemplate1(sampleBusiness) },
    { name: 'Template 2: Case Study', ...generateTemplate2(sampleBusiness) },
    { name: 'Template 3: Free Leads Offer', ...generateTemplate3(sampleBusiness) },
    { name: 'Template 4: Follow-up', ...generateTemplate4(sampleBusiness) }
  ];
  
  // Send each template to test email
  for (let i = 0; i < templates.length; i++) {
    const template = templates[i];
    console.log(`\n📨 Sending ${template.name}...`);
    console.log(`   Subject: ${template.subject}`);
    
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: TEST_EMAIL,
          subject: `[TEST ${i + 1}/4] ${template.subject}`,
          html: template.html,
          reply_to: senderData.senderEmail,
        }),
      });
      
      const result = await response.json();
      console.log(`   Status: ${response.ok ? '✅ SUCCESS' : '❌ FAILED'}`);
      if (response.ok) {
        console.log(`   ID: ${result.id}`);
      } else {
        console.log(`   Error: ${JSON.stringify(result)}`);
      }
    } catch (error) {
      console.log(`   ❌ Error: ${error}`);
    }
    
    // Small delay between emails
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n' + '=' .repeat(50));
  console.log('\n✅ Test complete! Check convoycubano@gmail.com for 4 test emails.');
  console.log('\nEach email shows a different template that will be used for cold outreach:');
  console.log('  1. Introduction - Problem awareness');
  console.log('  2. Case Study - Social proof');
  console.log('  3. Free Leads Offer - Special promotion');
  console.log('  4. Follow-up - Last attempt\n');
  
  // Also show Apify data summary
  console.log('📊 Apify Database Summary:');
  console.log(`   Total contacts fetched: ${contacts.length}`);
  if (contacts.length > 0) {
    console.log('\n   Sample businesses in database:');
    contacts.slice(0, 5).forEach((c, i) => {
      console.log(`   ${i + 1}. ${c.name} (${c.city}, ${c.state}) - ${c.category}`);
    });
  }
}

sendTestEmails();
