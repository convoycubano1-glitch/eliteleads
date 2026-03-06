// Test Email Script - Run with: npx ts-node scripts/testEmails.ts
// Or run directly in the browser console

import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const FROM_EMAIL = 'info@roofingleads.space';
const TEST_EMAIL = 'convoycubano@gmail.com';

const resend = new Resend(RESEND_API_KEY);

// Email Templates
const emailStyles = `
  body { margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
  .container { max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden; }
  .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center; }
  .header h1 { color: #0f172a; margin: 0; font-size: 28px; font-weight: 800; }
  .content { padding: 40px; color: #f8fafc; }
  .content p { color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0; }
  .highlight { color: #f59e0b; font-weight: bold; }
  .box { background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0; }
  .btn { display: inline-block; background-color: #f59e0b; color: #0f172a !important; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px 5px; }
  .btn-whatsapp { background-color: #22c55e; color: white !important; }
  .footer { background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155; }
  .footer p { color: #64748b; font-size: 14px; margin: 0 0 10px 0; }
  .timeline { border-left: 2px solid #334155; padding-left: 24px; margin-left: 16px; }
  .timeline-item { position: relative; padding-bottom: 24px; }
`;

const testLead = {
  name: 'Neiver Alvarez',
  company: 'Smith Roofing Co.',
  email: TEST_EMAIL,
  phone: '(786) 987-6934',
  industry: 'Roofing'
};

const trackingUrl = 'https://roofingleads.space/tracking/RL-DEMO1234';

// Email 1: Welcome
const welcomeEmail = {
  subject: `Welcome to RoofingLeads, ${testLead.name}! 🎉`,
  html: `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><style>${emailStyles}</style></head>
    <body>
      <div style="padding: 40px 20px; background-color: #0f172a;">
        <div class="container">
          <div class="header">
            <h1>🎉 Welcome to RoofingLeads!</h1>
          </div>
          <div class="content">
            <p style="color: #f8fafc; font-size: 18px;">Hi <strong>${testLead.name}</strong>,</p>
            <p>Thank you for taking the first step towards explosive growth for <span class="highlight">${testLead.company}</span>!</p>
            
            <div class="box">
              <h3 style="color: #f59e0b; margin-top: 0;">📋 Your Information Received:</h3>
              <ul style="color: #94a3b8; padding-left: 20px;">
                <li><strong>Company:</strong> ${testLead.company}</li>
                <li><strong>Industry:</strong> ${testLead.industry}</li>
                <li><strong>Phone:</strong> ${testLead.phone}</li>
                <li><strong>Email:</strong> ${testLead.email}</li>
              </ul>
            </div>
            
            <h2 style="color: #f8fafc;">🚀 What Happens Next?</h2>
            <div class="timeline">
              <div class="timeline-item">
                <strong style="color: #f8fafc;">Step 1: AI Analysis (Now)</strong>
                <p style="margin: 4px 0; color: #94a3b8;">Our AI is analyzing your market, competition, and opportunities.</p>
              </div>
              <div class="timeline-item">
                <strong style="color: #94a3b8;">Step 2: Custom Strategy (1-2 hours)</strong>
                <p style="margin: 4px 0; color: #64748b;">You'll receive your personalized marketing strategy.</p>
              </div>
              <div class="timeline-item">
                <strong style="color: #94a3b8;">Step 3: Strategy Call (24 hours)</strong>
                <p style="margin: 4px 0; color: #64748b;">Review your strategy with our lead generation expert.</p>
              </div>
              <div class="timeline-item">
                <strong style="color: #94a3b8;">Step 4: Launch Campaign</strong>
                <p style="margin: 4px 0; color: #64748b;">Start receiving qualified leads within 7 days!</p>
              </div>
            </div>
            
            <div style="text-align: center; margin-top: 40px;">
              <a href="${trackingUrl}" class="btn">📍 Track Your Progress</a>
              <a href="https://wa.me/17865432478" class="btn btn-whatsapp">💬 Chat on WhatsApp</a>
            </div>
          </div>
          <div class="footer">
            <p><strong style="color: #f59e0b;">RoofingLeads</strong> - Premium Lead Generation</p>
            <p>📧 info@roofingleads.space | 📞 +1 (786) 987-6934</p>
            <p><a href="https://www.roofingleads.space" style="color: #f59e0b;">www.roofingleads.space</a></p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
};

// Email 2: Strategy Ready
const strategyEmail = {
  subject: `Your Custom Marketing Strategy is Ready, ${testLead.name}! 📊`,
  html: `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><style>${emailStyles}</style></head>
    <body>
      <div style="padding: 40px 20px; background-color: #0f172a;">
        <div class="container">
          <div class="header">
            <h1>📊 Your Strategy is Ready!</h1>
          </div>
          <div class="content">
            <p style="color: #f8fafc; font-size: 18px;">Great news, <strong>${testLead.name}</strong>!</p>
            <p>Our AI has completed the analysis for <span class="highlight">${testLead.company}</span> and your personalized marketing strategy is now ready.</p>
            
            <div class="box">
              <h3 style="color: #f59e0b; margin-top: 0;">🎯 Strategy Highlights:</h3>
              <ul style="color: #94a3b8; padding-left: 20px;">
                <li><strong>Target Market:</strong> High-intent homeowners in your service area</li>
                <li><strong>Recommended Channels:</strong> Google Ads + Facebook Ads combo</li>
                <li><strong>Estimated Lead Cost:</strong> $25-45 per qualified lead</li>
                <li><strong>Monthly Lead Goal:</strong> 50-100+ exclusive leads</li>
              </ul>
            </div>
            
            <h2 style="color: #f8fafc;">📈 Projected Results (First 90 Days)</h2>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <td style="padding: 16px; background-color: #0f172a; border-radius: 8px 0 0 8px; text-align: center;">
                  <span style="display: block; font-size: 28px; color: #f59e0b; font-weight: bold;">150+</span>
                  <span style="color: #94a3b8; font-size: 12px;">Qualified Leads</span>
                </td>
                <td style="padding: 16px; background-color: #0f172a; text-align: center;">
                  <span style="display: block; font-size: 28px; color: #22c55e; font-weight: bold;">$45K+</span>
                  <span style="color: #94a3b8; font-size: 12px;">Potential Revenue</span>
                </td>
                <td style="padding: 16px; background-color: #0f172a; border-radius: 0 8px 8px 0; text-align: center;">
                  <span style="display: block; font-size: 28px; color: #3b82f6; font-weight: bold;">10x</span>
                  <span style="color: #94a3b8; font-size: 12px;">ROI Expected</span>
                </td>
              </tr>
            </table>
            
            <p><strong style="color: #f8fafc;">Ready to discuss your strategy?</strong> Book a free 15-minute call with our lead generation expert.</p>
            
            <div style="text-align: center; margin-top: 40px;">
              <a href="${trackingUrl}" class="btn">📅 Schedule Your Call</a>
              <a href="${trackingUrl}" class="btn" style="background-color: #334155; color: #f8fafc !important;">View Full Strategy</a>
            </div>
          </div>
          <div class="footer">
            <p><strong style="color: #f59e0b;">RoofingLeads</strong> - Premium Lead Generation</p>
            <p>📧 info@roofingleads.space | 📞 +1 (786) 987-6934</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
};

// Email 3: Last Chance
const lastChanceEmail = {
  subject: `Last Chance: 20% Off for ${testLead.company} 🎯`,
  html: `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><style>${emailStyles}</style></head>
    <body>
      <div style="padding: 40px 20px; background-color: #0f172a;">
        <div class="container">
          <div class="header" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);">
            <h1>🎯 Final Opportunity</h1>
          </div>
          <div class="content">
            <p style="color: #f8fafc; font-size: 18px;"><strong>${testLead.name}</strong>,</p>
            <p>This is my last email about your lead generation strategy.</p>
            
            <p>I understand if now isn't the right time for <span class="highlight">${testLead.company}</span>. But before I close your file, I wanted to make you one final offer:</p>
            
            <div class="box" style="background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%); text-align: center;">
              <h2 style="color: white; margin: 0 0 16px 0; font-size: 36px;">20% OFF</h2>
              <p style="color: #e9d5ff; font-size: 24px; margin: 0;">Your First 3 Months</p>
              <p style="color: #c4b5fd; font-size: 14px; margin-top: 8px;">Use code: <strong style="color: white;">LASTCHANCE20</strong></p>
            </div>
            
            <p><strong style="color: #f8fafc;">Here's what you're missing:</strong></p>
            <ul style="color: #94a3b8; padding-left: 20px; line-height: 2;">
              <li>50-100+ exclusive leads per month</li>
              <li>No shared leads - 100% yours</li>
              <li>Phone-verified before delivery</li>
              <li>Real-time lead notifications</li>
              <li>CRM integration included</li>
              <li>No long-term contracts</li>
            </ul>
            
            <p>Your competitors are getting these leads right now. Don't let them win.</p>
            
            <div style="text-align: center; margin-top: 40px;">
              <a href="${trackingUrl}" class="btn" style="background-color: #ef4444;">🔥 Claim 20% Off Now</a>
            </div>
            
            <p style="margin-top: 30px; text-align: center; color: #64748b; font-size: 12px;">This offer expires at midnight tonight. After that, your strategy file will be archived.</p>
          </div>
          <div class="footer">
            <p><strong style="color: #f59e0b;">RoofingLeads</strong></p>
            <p>📧 info@roofingleads.space</p>
            <p style="font-size: 11px; color: #475569;">If you'd like to stop receiving emails, simply reply "unsubscribe".</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
};

// Send test emails
async function sendTestEmails() {
  console.log('🚀 Sending test emails to:', TEST_EMAIL);
  
  try {
    // Send Welcome Email
    const welcome = await resend.emails.send({
      from: FROM_EMAIL,
      to: TEST_EMAIL,
      subject: welcomeEmail.subject,
      html: welcomeEmail.html
    });
    console.log('✅ Welcome email sent:', welcome);

    // Wait 2 seconds between emails
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Send Strategy Email
    const strategy = await resend.emails.send({
      from: FROM_EMAIL,
      to: TEST_EMAIL,
      subject: strategyEmail.subject,
      html: strategyEmail.html
    });
    console.log('✅ Strategy email sent:', strategy);

    // Wait 2 seconds
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Send Last Chance Email
    const lastChance = await resend.emails.send({
      from: FROM_EMAIL,
      to: TEST_EMAIL,
      subject: lastChanceEmail.subject,
      html: lastChanceEmail.html
    });
    console.log('✅ Last Chance email sent:', lastChance);

    console.log('\n🎉 All test emails sent successfully!');
    console.log('📧 Check your inbox at:', TEST_EMAIL);
  } catch (error) {
    console.error('❌ Error sending emails:', error);
  }
}

sendTestEmails();
