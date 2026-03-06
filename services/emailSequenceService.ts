// Email Sequence Service - Professional Email Templates with Smart Automation
import { 
  EmailType, 
  EmailRecord, 
  EMAIL_SEQUENCE_CONFIG,
  LeadTracking,
  LeadStatus 
} from '../types/tracking';

const RESEND_API_KEY = import.meta.env.VITE_RESEND_API_KEY;
const FROM_EMAIL = import.meta.env.VITE_RESEND_FROM_EMAIL || 'info@roofingleads.space';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'info@roofingleads.space';
const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || '17869876934';
const CONTACT_WHATSAPP = import.meta.env.VITE_CONTACT_WHATSAPP || '17865432478';
const WEBSITE = import.meta.env.VITE_CONTACT_WEBSITE || 'www.roofingleads.space';

// Base email styles
const emailStyles = `
  body { margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
  .container { max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden; }
  .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center; }
  .header h1 { color: #0f172a; margin: 0; font-size: 28px; font-weight: 800; }
  .content { padding: 40px; color: #f8fafc; }
  .content p { color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0; }
  .content h2 { color: #f8fafc; margin: 0 0 16px 0; }
  .content h3 { color: #f59e0b; margin: 20px 0 12px 0; }
  .highlight { color: #f59e0b; font-weight: bold; }
  .box { background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0; }
  .btn { display: inline-block; background-color: #f59e0b; color: #0f172a !important; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px 5px; }
  .btn-secondary { background-color: #334155; color: #f8fafc !important; }
  .btn-whatsapp { background-color: #22c55e; color: white !important; }
  .footer { background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155; }
  .footer p { color: #64748b; font-size: 14px; margin: 0 0 10px 0; }
  .footer a { color: #f59e0b; text-decoration: none; }
  .step { display: flex; align-items: flex-start; margin-bottom: 16px; }
  .step-number { width: 32px; height: 32px; background-color: #f59e0b; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #0f172a; font-weight: bold; margin-right: 16px; flex-shrink: 0; }
  .step-content { flex: 1; }
  .timeline { border-left: 2px solid #334155; padding-left: 24px; margin-left: 16px; }
  .timeline-item { position: relative; padding-bottom: 24px; }
  .timeline-item::before { content: ''; position: absolute; left: -30px; top: 4px; width: 12px; height: 12px; background-color: #f59e0b; border-radius: 50%; }
  .timeline-item.pending::before { background-color: #475569; }
  ul { padding-left: 20px; }
  li { color: #94a3b8; margin-bottom: 8px; }
`;

// Email Templates
const emailTemplates: Record<EmailType, (lead: LeadTracking, trackingUrl: string) => { subject: string; html: string }> = {
  
  welcome: (lead, trackingUrl) => ({
    subject: `Welcome to RoofingLeads, ${lead.name}! 🎉`,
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
              <p style="color: #f8fafc; font-size: 18px;">Hi <strong>${lead.name}</strong>,</p>
              <p>Thank you for taking the first step towards explosive growth for <span class="highlight">${lead.company}</span>!</p>
              
              <div class="box">
                <h3>📋 Your Information Received:</h3>
                <ul>
                  <li><strong>Company:</strong> ${lead.company}</li>
                  <li><strong>Industry:</strong> ${lead.industry}</li>
                  <li><strong>Phone:</strong> ${lead.phone}</li>
                  <li><strong>Email:</strong> ${lead.email}</li>
                </ul>
              </div>
              
              <h2>🚀 What Happens Next?</h2>
              <div class="timeline">
                <div class="timeline-item">
                  <strong style="color: #f8fafc;">Step 1: AI Analysis (Now)</strong>
                  <p style="margin: 4px 0;">Our AI is analyzing your market, competition, and opportunities.</p>
                </div>
                <div class="timeline-item pending">
                  <strong style="color: #94a3b8;">Step 2: Custom Strategy (1-2 hours)</strong>
                  <p style="margin: 4px 0;">You'll receive your personalized marketing strategy.</p>
                </div>
                <div class="timeline-item pending">
                  <strong style="color: #94a3b8;">Step 3: Strategy Call (24 hours)</strong>
                  <p style="margin: 4px 0;">Review your strategy with our lead generation expert.</p>
                </div>
                <div class="timeline-item pending">
                  <strong style="color: #94a3b8;">Step 4: Launch Campaign</strong>
                  <p style="margin: 4px 0;">Start receiving qualified leads within 7 days!</p>
                </div>
              </div>
              
              <div style="text-align: center; margin-top: 40px;">
                <a href="${trackingUrl}" class="btn">📍 Track Your Progress</a>
                <a href="https://wa.me/${CONTACT_WHATSAPP}" class="btn btn-whatsapp">💬 Chat on WhatsApp</a>
              </div>
            </div>
            <div class="footer">
              <p><strong style="color: #f59e0b;">RoofingLeads</strong> - Premium Lead Generation</p>
              <p>📧 ${CONTACT_EMAIL} | 📞 +1 (786) 987-6934</p>
              <p><a href="https://${WEBSITE}">${WEBSITE}</a></p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  strategy: (lead, trackingUrl) => ({
    subject: `Your Custom Marketing Strategy is Ready, ${lead.name}! 📊`,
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
              <p style="color: #f8fafc; font-size: 18px;">Great news, <strong>${lead.name}</strong>!</p>
              <p>Our AI has completed the analysis for <span class="highlight">${lead.company}</span> and your personalized marketing strategy is now ready.</p>
              
              <div class="box">
                <h3>🎯 Strategy Highlights:</h3>
                ${lead.aiStrategy ? `<p style="white-space: pre-line;">${lead.aiStrategy.substring(0, 500)}...</p>` : `
                <ul>
                  <li><strong>Target Market:</strong> High-intent homeowners in your service area</li>
                  <li><strong>Recommended Channels:</strong> Google Ads + Facebook Ads combo</li>
                  <li><strong>Estimated Lead Cost:</strong> $25-45 per qualified lead</li>
                  <li><strong>Monthly Lead Goal:</strong> 50-100+ exclusive leads</li>
                </ul>
                `}
              </div>
              
              <h2>📈 Projected Results (First 90 Days)</h2>
              <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <tr>
                  <td style="padding: 12px; background-color: #0f172a; border-radius: 8px 0 0 0;">
                    <span style="display: block; font-size: 24px; color: #f59e0b; font-weight: bold;">150+</span>
                    <span style="color: #94a3b8; font-size: 12px;">Qualified Leads</span>
                  </td>
                  <td style="padding: 12px; background-color: #0f172a;">
                    <span style="display: block; font-size: 24px; color: #22c55e; font-weight: bold;">$45K+</span>
                    <span style="color: #94a3b8; font-size: 12px;">Potential Revenue</span>
                  </td>
                  <td style="padding: 12px; background-color: #0f172a; border-radius: 0 8px 0 0;">
                    <span style="display: block; font-size: 24px; color: #3b82f6; font-weight: bold;">10x</span>
                    <span style="color: #94a3b8; font-size: 12px;">ROI Expected</span>
                  </td>
                </tr>
              </table>
              
              <p><strong style="color: #f8fafc;">Ready to discuss your strategy?</strong> Book a free 15-minute call with our lead generation expert.</p>
              
              <div style="text-align: center; margin-top: 40px;">
                <a href="${trackingUrl}" class="btn">📅 Schedule Your Call</a>
                <a href="${trackingUrl}" class="btn btn-secondary">View Full Strategy</a>
              </div>
            </div>
            <div class="footer">
              <p><strong style="color: #f59e0b;">RoofingLeads</strong> - Premium Lead Generation</p>
              <p>📧 ${CONTACT_EMAIL} | 📞 +1 (786) 987-6934</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  appointment: (lead, trackingUrl) => ({
    subject: `${lead.name}, Let's Talk About Growing ${lead.company} 📞`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><style>${emailStyles}</style></head>
      <body>
        <div style="padding: 40px 20px; background-color: #0f172a;">
          <div class="container">
            <div class="header">
              <h1>📞 Let's Connect!</h1>
            </div>
            <div class="content">
              <p style="color: #f8fafc; font-size: 18px;">Hi <strong>${lead.name}</strong>,</p>
              <p>I wanted to personally reach out about your marketing strategy for <span class="highlight">${lead.company}</span>.</p>
              
              <p>I've reviewed your information and I'm excited about the potential we see for your ${lead.industry} business. Our clients in your industry typically see:</p>
              
              <div class="box">
                <div style="display: flex; justify-content: space-around; text-align: center;">
                  <div>
                    <div style="font-size: 32px; color: #f59e0b; font-weight: bold;">47%</div>
                    <div style="color: #94a3b8; font-size: 12px;">More Leads</div>
                  </div>
                  <div>
                    <div style="font-size: 32px; color: #22c55e; font-weight: bold;">35%</div>
                    <div style="color: #94a3b8; font-size: 12px;">Lower Cost</div>
                  </div>
                  <div>
                    <div style="font-size: 32px; color: #3b82f6; font-weight: bold;">3x</div>
                    <div style="color: #94a3b8; font-size: 12px;">Faster Growth</div>
                  </div>
                </div>
              </div>
              
              <p><strong style="color: #f8fafc;">I'd love to spend 15 minutes with you to:</strong></p>
              <ul>
                <li>Review your personalized strategy</li>
                <li>Answer any questions you have</li>
                <li>Show you exactly how we'd generate leads for ${lead.company}</li>
                <li>Give you a realistic timeline and ROI projection</li>
              </ul>
              
              <p>No pressure, no hard sell. Just valuable insights you can use whether you work with us or not.</p>
              
              <div style="text-align: center; margin-top: 40px;">
                <a href="${trackingUrl}" class="btn">📅 Book My Free Call</a>
                <a href="https://wa.me/${CONTACT_WHATSAPP}?text=Hi! I'm ${encodeURIComponent(lead.name)} from ${encodeURIComponent(lead.company)}. I'd like to discuss my lead generation strategy." class="btn btn-whatsapp">💬 WhatsApp Me</a>
              </div>
              
              <p style="margin-top: 30px; font-style: italic; color: #64748b;">P.S. Our calendar fills up quickly. Book your spot now to ensure you get the time that works best for you.</p>
            </div>
            <div class="footer">
              <p><strong>Neiver Alvarez</strong></p>
              <p style="color: #f59e0b;">Lead Generation Specialist</p>
              <p>📧 ${CONTACT_EMAIL} | 📞 +1 (786) 987-6934</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  tips: (lead, trackingUrl) => ({
    subject: `5 Tips to Get More ${lead.industry} Leads 💡`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><style>${emailStyles}</style></head>
      <body>
        <div style="padding: 40px 20px; background-color: #0f172a;">
          <div class="container">
            <div class="header">
              <h1>💡 5 Tips for More Leads</h1>
            </div>
            <div class="content">
              <p style="color: #f8fafc; font-size: 18px;">Hi <strong>${lead.name}</strong>,</p>
              <p>I know you're busy running <span class="highlight">${lead.company}</span>, so I wanted to share 5 quick tips that our top-performing ${lead.industry} clients use to generate more leads:</p>
              
              <div class="box">
                <div class="step">
                  <div class="step-number">1</div>
                  <div class="step-content">
                    <strong style="color: #f8fafc;">Optimize Your Google Business Profile</strong>
                    <p style="margin: 4px 0; font-size: 14px;">Complete every field, add photos weekly, and respond to all reviews within 24 hours.</p>
                  </div>
                </div>
                <div class="step">
                  <div class="step-number">2</div>
                  <div class="step-content">
                    <strong style="color: #f8fafc;">Use Geo-Targeted Ads</strong>
                    <p style="margin: 4px 0; font-size: 14px;">Target homeowners within 25 miles of your service area with specific neighborhood names.</p>
                  </div>
                </div>
                <div class="step">
                  <div class="step-number">3</div>
                  <div class="step-content">
                    <strong style="color: #f8fafc;">Follow Up in Under 5 Minutes</strong>
                    <p style="margin: 4px 0; font-size: 14px;">Leads contacted within 5 minutes are 21x more likely to convert.</p>
                  </div>
                </div>
                <div class="step">
                  <div class="step-number">4</div>
                  <div class="step-content">
                    <strong style="color: #f8fafc;">Showcase Before/After Photos</strong>
                    <p style="margin: 4px 0; font-size: 14px;">Visual proof increases conversion rates by up to 45%.</p>
                  </div>
                </div>
                <div class="step">
                  <div class="step-number">5</div>
                  <div class="step-content">
                    <strong style="color: #f8fafc;">Get Video Testimonials</strong>
                    <p style="margin: 4px 0; font-size: 14px;">1 video testimonial is worth 10 written reviews for building trust.</p>
                  </div>
                </div>
              </div>
              
              <p><strong style="color: #f8fafc;">Want us to implement all of this for you?</strong></p>
              <p>Your custom strategy is still waiting. Let us show you how we can generate 50+ qualified leads per month for ${lead.company}.</p>
              
              <div style="text-align: center; margin-top: 40px;">
                <a href="${trackingUrl}" class="btn">📊 View My Strategy</a>
              </div>
            </div>
            <div class="footer">
              <p><strong style="color: #f59e0b;">RoofingLeads</strong></p>
              <p>📧 ${CONTACT_EMAIL}</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  reminder: (lead, trackingUrl) => ({
    subject: `Quick Reminder: Your Strategy is Waiting, ${lead.name} ⏰`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><style>${emailStyles}</style></head>
      <body>
        <div style="padding: 40px 20px; background-color: #0f172a;">
          <div class="container">
            <div class="header">
              <h1>⏰ Don't Miss Out!</h1>
            </div>
            <div class="content">
              <p style="color: #f8fafc; font-size: 18px;">Hi <strong>${lead.name}</strong>,</p>
              <p>I noticed you haven't had a chance to review your custom lead generation strategy for <span class="highlight">${lead.company}</span> yet.</p>
              
              <p>No worries - I know how busy running a ${lead.industry} business can be!</p>
              
              <div class="box" style="border: 2px solid #f59e0b;">
                <h3 style="margin-top: 0;">🎁 Special Offer Just For You</h3>
                <p>Book your strategy call this week and get:</p>
                <ul>
                  <li><strong>FREE competitor analysis</strong> (Value: $297)</li>
                  <li><strong>FREE first week of ads management</strong></li>
                  <li><strong>10% off your first month</strong></li>
                </ul>
                <p style="color: #f59e0b; font-weight: bold;">Offer expires in 48 hours!</p>
              </div>
              
              <p>I've helped dozens of ${lead.industry} businesses just like ${lead.company} grow from struggling to find leads to having more work than they can handle.</p>
              
              <p><strong style="color: #f8fafc;">Let me do the same for you.</strong></p>
              
              <div style="text-align: center; margin-top: 40px;">
                <a href="${trackingUrl}" class="btn">🎯 Claim My Offer</a>
                <a href="tel:+${CONTACT_PHONE}" class="btn btn-secondary">📞 Call Me Now</a>
              </div>
            </div>
            <div class="footer">
              <p><strong>Neiver Alvarez</strong></p>
              <p style="color: #f59e0b;">RoofingLeads</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  lastChance: (lead, trackingUrl) => ({
    subject: `Last Chance: 20% Off for ${lead.company} 🎯`,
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
              <p style="color: #f8fafc; font-size: 18px;"><strong>${lead.name}</strong>,</p>
              <p>This is my last email about your lead generation strategy.</p>
              
              <p>I understand if now isn't the right time for <span class="highlight">${lead.company}</span>. But before I close your file, I wanted to make you one final offer:</p>
              
              <div class="box" style="background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%); text-align: center;">
                <h2 style="color: white; margin: 0 0 16px 0;">20% OFF</h2>
                <p style="color: #e9d5ff; font-size: 24px; margin: 0;">Your First 3 Months</p>
                <p style="color: #c4b5fd; font-size: 14px; margin-top: 8px;">Use code: <strong style="color: white;">LASTCHANCE20</strong></p>
              </div>
              
              <p><strong style="color: #f8fafc;">Here's what you're missing:</strong></p>
              <ul>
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
              <p>📧 ${CONTACT_EMAIL}</p>
              <p style="font-size: 11px; color: #475569;">If you'd like to stop receiving emails, simply reply "unsubscribe".</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  })
};

// Generate email for a specific type
export const generateEmail = (
  type: EmailType, 
  lead: LeadTracking, 
  trackingUrl: string
): { subject: string; html: string } => {
  return emailTemplates[type](lead, trackingUrl);
};

// Get scheduled emails for a lead
export const getScheduledEmails = (lead: LeadTracking): EmailRecord[] => {
  const baseTime = lead.createdAt.getTime();
  
  return EMAIL_SEQUENCE_CONFIG.map(config => {
    const existingRecord = lead.emailSequence.find(e => e.type === config.type);
    
    if (existingRecord) {
      return existingRecord;
    }
    
    return {
      type: config.type,
      sent: false,
      scheduledAt: new Date(baseTime + config.delay * 60 * 60 * 1000)
    };
  });
};

// Check which emails should be sent now
export const getEmailsToSend = (lead: LeadTracking): EmailType[] => {
  const now = new Date();
  const scheduledEmails = getScheduledEmails(lead);
  
  return scheduledEmails
    .filter(email => !email.sent && email.scheduledAt && email.scheduledAt <= now)
    .map(email => email.type);
};

// Send email via Netlify Function
export const sendEmail = async (
  to: string,
  subject: string,
  html: string,
  replyTo?: string
): Promise<boolean> => {
  try {
    console.log('📧 Sending email to:', to);
    
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to,
        subject,
        html,
        replyTo: replyTo || CONTACT_EMAIL,
        type: 'lead'
      })
    });
    
    const result = await response.json();
    console.log('📧 Email response:', result);
    return response.ok && result.success;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

// Process email sequence for a lead
export const processEmailSequence = async (
  lead: LeadTracking,
  trackingUrl: string
): Promise<{ sent: EmailType[]; failed: EmailType[] }> => {
  const emailsToSend = getEmailsToSend(lead);
  const sent: EmailType[] = [];
  const failed: EmailType[] = [];
  
  for (const emailType of emailsToSend) {
    const { subject, html } = generateEmail(emailType, lead, trackingUrl);
    const success = await sendEmail(lead.email, subject, html);
    
    if (success) {
      sent.push(emailType);
    } else {
      failed.push(emailType);
    }
  }
  
  return { sent, failed };
};

// Send immediate welcome email to lead AND admin notification
export const sendWelcomeSequence = async (
  lead: LeadTracking,
  trackingUrl: string
): Promise<boolean> => {
  try {
    console.log('📧 Sending welcome sequence for:', lead.email);
    console.log('📧 Lead data:', JSON.stringify({ name: lead.name, company: lead.company, industry: lead.industry }));
    
    // Use Netlify Function in production, direct API in development
    const isProduction = window.location.hostname !== 'localhost';
    console.log('📧 Environment:', isProduction ? 'PRODUCTION' : 'DEVELOPMENT');
    
    if (isProduction) {
      // Production: Use Netlify Function
      const requestBody = {
        type: 'both',
        leadData: {
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          company: lead.company,
          industry: lead.industry,
          trackingUrl
        }
      };
      console.log('📧 Sending request to /api/send-email with body:', JSON.stringify(requestBody));
      
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });
      
      const responseText = await response.text();
      console.log('📧 Raw response:', responseText);
      
      let result;
      try {
        result = JSON.parse(responseText);
      } catch (e) {
        console.error('📧 Failed to parse response as JSON:', e);
        return false;
      }
      
      console.log('📧 Welcome sequence response:', result);
      console.log('📧 Response OK:', response.ok, 'Success:', result.success);
      
      if (!response.ok || !result.success) {
        console.error('📧 Email sending failed:', result.error || 'Unknown error');
      }
      
      return response.ok && result.success;
    } else {
      // Development: Call Resend API directly
      const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
      const FROM_EMAIL = 'RoofingLeads <info@roofingleads.space>';
      const ADMIN_EMAIL = 'convoycubano@gmail.com';
      const CALENDLY_LINK = 'https://calendly.com/convoycubano/roofing-lead';
      
      // Send to lead
      const leadEmailHtml = generateWelcomeEmailHtml(lead, trackingUrl, CALENDLY_LINK);
      const leadResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: lead.email,
          subject: `Welcome to RoofingLeads, ${lead.name}! 🎉 Your Growth Journey Starts Now`,
          html: leadEmailHtml,
          reply_to: 'info@roofingleads.space',
        }),
      });
      
      // Send to admin
      const adminEmailHtml = generateAdminEmailHtml(lead);
      const adminResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `🎯 NUEVO LEAD: ${lead.name} - ${lead.company} (${lead.industry})`,
          html: adminEmailHtml,
          reply_to: lead.email,
        }),
      });
      
      console.log('📧 Lead email:', leadResponse.ok ? 'SUCCESS' : 'FAILED');
      console.log('📧 Admin email:', adminResponse.ok ? 'SUCCESS' : 'FAILED');
      
      return leadResponse.ok && adminResponse.ok;
    }
  } catch (error) {
    console.error('Error sending welcome sequence:', error);
    return false;
  }
};

// Generate welcome email HTML for direct API calls
const generateWelcomeEmailHtml = (lead: LeadTracking, trackingUrl: string, calendlyLink: string): string => {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: Arial, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center;">
        <h1 style="color: #0f172a; margin: 0; font-size: 28px;">🎉 Welcome to RoofingLeads!</h1>
      </div>
      <div style="padding: 40px; color: #f8fafc;">
        <p style="font-size: 18px; margin: 0 0 20px 0;">Hi <strong>${lead.name}</strong>,</p>
        <p style="color: #94a3b8; font-size: 16px; line-height: 1.6;">
          Thank you for taking the first step towards explosive growth for <span style="color: #f59e0b; font-weight: bold;">${lead.company}</span>!
          We're excited to help you dominate the ${lead.industry} market.
        </p>
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0;">
          <h3 style="color: #f59e0b; margin: 0 0 16px 0;">📋 Your Information:</h3>
          <p style="color: #94a3b8; margin: 4px 0;">Company: ${lead.company}</p>
          <p style="color: #94a3b8; margin: 4px 0;">Industry: ${lead.industry}</p>
          <p style="color: #94a3b8; margin: 4px 0;">Phone: ${lead.phone}</p>
        </div>
        <h2 style="color: #f8fafc; margin: 30px 0 16px 0;">🚀 What Happens Next?</h2>
        <div style="border-left: 2px solid #334155; padding-left: 24px; margin-left: 16px;">
          <div style="padding-bottom: 16px;"><span style="color: #22c55e;">✓</span> <strong style="color: #f8fafc;">Application Received</strong></div>
          <div style="padding-bottom: 16px;"><span style="color: #f59e0b;">⏳</span> <strong style="color: #f8fafc;">AI Strategy Analysis</strong></div>
          <div style="padding-bottom: 16px;"><span style="color: #475569;">○</span> <span style="color: #94a3b8;">Strategy Call</span></div>
          <div><span style="color: #475569;">○</span> <span style="color: #94a3b8;">Start Receiving Leads</span></div>
        </div>
        <div style="text-align: center; margin-top: 40px;">
          <a href="${calendlyLink}" style="display: inline-block; background-color: #f59e0b; color: #0f172a; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold;">📅 Book Your Strategy Call</a>
        </div>
        <div style="text-align: center; margin-top: 16px;">
          <a href="https://wa.me/17865432478" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: bold;">💬 Chat on WhatsApp</a>
          <a href="${trackingUrl}" style="display: inline-block; background-color: #334155; color: #f8fafc; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: bold; margin-left: 8px;">📍 Track Progress</a>
        </div>
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 30px 0; border-left: 4px solid #f59e0b;">
          <p style="color: #f8fafc; margin: 0 0 12px 0; font-style: italic;">
            "I personally review every application. I'm excited to show you how we've helped businesses grow 40-65% in just 90 days."
          </p>
          <p style="color: #f59e0b; margin: 0; font-weight: bold;">— Neiver Alvarez, Founder</p>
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
};

// Generate admin notification email HTML
const generateAdminEmailHtml = (lead: LeadTracking): string => {
  const phoneDigits = lead.phone.replace(/\D/g, '');
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: Arial, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
      <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🎯 ¡NUEVO LEAD!</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">${lead.company}</p>
      </div>
      <div style="padding: 30px;">
        <div style="background-color: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="color: #1e293b; margin: 0 0 20px 0;">📋 Información del Lead</h2>
          <p style="margin: 8px 0;"><strong>Nombre:</strong> ${lead.name}</p>
          <p style="margin: 8px 0;"><strong>Empresa:</strong> ${lead.company}</p>
          <p style="margin: 8px 0;"><strong>Industria:</strong> <span style="color: #f59e0b; font-weight: bold;">${lead.industry}</span></p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${lead.email}">${lead.email}</a></p>
          <p style="margin: 8px 0;"><strong>Teléfono:</strong> <a href="tel:${lead.phone}">${lead.phone}</a></p>
        </div>
        <div style="text-align: center;">
          <a href="https://wa.me/${phoneDigits}" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; margin: 6px;">💬 WhatsApp</a>
          <a href="tel:${lead.phone}" style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; margin: 6px;">📞 Llamar</a>
          <a href="mailto:${lead.email}" style="display: inline-block; background-color: #8b5cf6; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; margin: 6px;">📧 Email</a>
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
};

// Export admin notification (now handled by sendWelcomeSequence with type: 'both')
export const sendAdminNewLeadNotification = async (lead: LeadTracking): Promise<boolean> => {
  // This is now handled by sendWelcomeSequence with type: 'both'
  // Keeping for backwards compatibility
  console.log('📧 Admin notification included in welcome sequence');
  return true;
};

export default {
  generateEmail,
  getScheduledEmails,
  getEmailsToSend,
  sendEmail,
  processEmailSequence,
  sendWelcomeSequence,
  sendAdminNewLeadNotification
};
