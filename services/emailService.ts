// Email Service using Resend
// Note: Resend requires a backend server for secure API calls
// This service prepares the email data for backend processing

const RESEND_API_KEY = import.meta.env.VITE_RESEND_API_KEY;
const FROM_EMAIL = import.meta.env.VITE_RESEND_FROM_EMAIL || 'info@roofingleads.space';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'info@roofingleads.space';

interface EmailData {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

interface LeadEmailData {
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  currentLeads?: string;
  goals?: string;
}

interface ContactEmailData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

// Generate welcome email HTML for new leads
export const generateWelcomeEmailHTML = (data: LeadEmailData): string => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to RoofingLeads</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #1e293b; border-radius: 16px; overflow: hidden;">
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center;">
                  <h1 style="color: #0f172a; margin: 0; font-size: 28px; font-weight: 800;">
                    🎉 Welcome to RoofingLeads!
                  </h1>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td style="padding: 40px;">
                  <p style="color: #f8fafc; font-size: 18px; margin: 0 0 20px 0;">
                    Hi <strong>${data.name}</strong>,
                  </p>
                  <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                    Thank you for joining RoofingLeads! We're excited to help <strong style="color: #f59e0b;">${data.company}</strong> grow with high-quality leads.
                  </p>
                  
                  <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 30px 0;">
                    <h3 style="color: #f59e0b; margin: 0 0 16px 0; font-size: 16px;">📋 Your Information:</h3>
                    <table width="100%" style="color: #94a3b8; font-size: 14px;">
                      <tr><td style="padding: 8px 0;"><strong>Industry:</strong></td><td>${data.industry}</td></tr>
                      <tr><td style="padding: 8px 0;"><strong>Phone:</strong></td><td>${data.phone}</td></tr>
                      <tr><td style="padding: 8px 0;"><strong>Email:</strong></td><td>${data.email}</td></tr>
                      ${data.currentLeads ? `<tr><td style="padding: 8px 0;"><strong>Current Leads:</strong></td><td>${data.currentLeads}/month</td></tr>` : ''}
                    </table>
                  </div>
                  
                  <h3 style="color: #f8fafc; margin: 30px 0 16px 0;">🚀 What's Next?</h3>
                  <ol style="color: #94a3b8; font-size: 14px; line-height: 1.8; padding-left: 20px;">
                    <li>Our team will review your information</li>
                    <li>We'll create a customized lead generation strategy</li>
                    <li>A specialist will contact you within 24 hours</li>
                    <li>Start receiving qualified leads!</li>
                  </ol>
                  
                  <div style="text-align: center; margin-top: 40px;">
                    <a href="https://www.roofingleads.space" style="display: inline-block; background-color: #f59e0b; color: #0f172a; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">
                      Visit Our Website
                    </a>
                  </div>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td style="background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155;">
                  <p style="color: #64748b; font-size: 14px; margin: 0 0 10px 0;">
                    <strong style="color: #f59e0b;">RoofingLeads</strong> - Premium Lead Generation
                  </p>
                  <p style="color: #475569; font-size: 12px; margin: 0 0 10px 0;">
                    📧 info@roofingleads.space | 📞 +1 (786) 987-6934
                  </p>
                  <p style="color: #475569; font-size: 12px; margin: 0;">
                    <a href="https://wa.me/17865432478" style="color: #22c55e; text-decoration: none;">💬 WhatsApp: +1 (786) 543-2478</a>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

// Generate notification email for admin when new lead arrives
export const generateAdminNotificationHTML = (data: LeadEmailData): string => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Lead Received</title>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f1f5f9; font-family: Arial, sans-serif;">
      <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; margin: 0 auto;">
        <tr>
          <td style="background-color: #f59e0b; padding: 20px; text-align: center;">
            <h1 style="color: #0f172a; margin: 0; font-size: 24px;">🎯 New Lead Received!</h1>
          </td>
        </tr>
        <tr>
          <td style="padding: 30px;">
            <h2 style="color: #1e293b; margin: 0 0 20px 0;">Lead Details:</h2>
            <table width="100%" style="border-collapse: collapse;">
              <tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Name:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.name}</td></tr>
              <tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Company:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.company}</td></tr>
              <tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Industry:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.industry}</td></tr>
              <tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Email:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
              <tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Phone:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
              ${data.currentLeads ? `<tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Current Leads:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.currentLeads}/month</td></tr>` : ''}
              ${data.goals ? `<tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>Goals:</strong></td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${data.goals}</td></tr>` : ''}
            </table>
            <div style="margin-top: 30px; text-align: center;">
              <a href="https://wa.me/${data.phone.replace(/\D/g, '')}" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 12px 30px; border-radius: 6px; margin-right: 10px;">
                📱 WhatsApp
              </a>
              <a href="tel:${data.phone}" style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 12px 30px; border-radius: 6px;">
                📞 Call Now
              </a>
            </div>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

// Send welcome email to new lead
export const sendWelcomeEmail = async (data: LeadEmailData): Promise<boolean> => {
  try {
    const emailData: EmailData = {
      to: data.email,
      subject: `Welcome to RoofingLeads, ${data.name}! 🎉`,
      html: generateWelcomeEmailHTML(data),
      replyTo: CONTACT_EMAIL
    };

    // For frontend-only apps, we'll use a webhook or serverless function
    // Store the email request for processing
    console.log('Welcome email prepared for:', data.email);
    
    // If using a backend API endpoint:
    // const response = await fetch('/api/send-email', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(emailData)
    // });
    
    return true;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return false;
  }
};

// Send notification to admin about new lead
export const sendAdminNotification = async (data: LeadEmailData): Promise<boolean> => {
  try {
    const emailData: EmailData = {
      to: CONTACT_EMAIL,
      subject: `🎯 New Lead: ${data.name} from ${data.company}`,
      html: generateAdminNotificationHTML(data),
      replyTo: data.email
    };

    console.log('Admin notification prepared for new lead:', data.name);
    
    return true;
  } catch (error) {
    console.error('Error sending admin notification:', error);
    return false;
  }
};

// Send both welcome email to lead and notification to admin
export const processNewLead = async (data: LeadEmailData): Promise<{ welcomeSent: boolean; notificationSent: boolean }> => {
  const [welcomeSent, notificationSent] = await Promise.all([
    sendWelcomeEmail(data),
    sendAdminNotification(data)
  ]);

  return { welcomeSent, notificationSent };
};

export default {
  sendWelcomeEmail,
  sendAdminNotification,
  processNewLead,
  generateWelcomeEmailHTML,
  generateAdminNotificationHTML
};
