import type { Context } from "@netlify/functions";

const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const FROM_EMAIL = 'RoofingLeads <info@roofingleads.space>';
const ADMIN_EMAIL = 'convoycubano@gmail.com';
const CALENDLY_LINK = 'https://calendly.com/convoycubano/roofing-lead';

interface EmailRequest {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  type: 'lead' | 'admin' | 'both' | 'script-download' | 'contractor-lead' | 'landing-created' | 'tool_welcome';
  niche?: string;
  calculatorData?: {
    currentRevenue: number;
    projectedRevenue: number;
    increase: number;
    employees: number;
    avgTicket: number;
  };
  leadData?: {
    name: string;
    email: string;
    phone: string;
    company: string;
    industry: string;
    trackingUrl?: string;
  };
  contractor?: {
    businessName: string;
    email: string;
    phone: string;
  };
  lead?: {
    name: string;
    email: string;
    phone: string;
    projectType: string;
    projectDescription: string;
    estimatedBudget?: string;
    preferredContactMethod: string;
  };
  landingData?: {
    contractor: {
      businessName: string;
      ownerName: string;
      email: string;
      phone: string;
      niche: string;
      city: string;
      state: string;
      slug: string;
    };
    landingUrl: string;
  };
  data?: {
    name: string;
    toolName: string;
    toolType: string;
    trackingId: string;
    trackingUrl: string;
    leadData: any;
  };
}

// Professional email template for the lead
const generateLeadWelcomeEmail = (lead: EmailRequest['leadData']): string => {
  if (!lead) return '';
  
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
      <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center;">
        <h1 style="color: #0f172a; margin: 0; font-size: 28px; font-weight: 800;">🎉 Welcome to RoofingLeads!</h1>
      </div>
      
      <!-- Content -->
      <div style="padding: 40px; color: #f8fafc;">
        <p style="color: #f8fafc; font-size: 18px; margin: 0 0 20px 0;">Hi <strong>${lead.name}</strong>,</p>
        
        <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          Thank you for taking the first step towards explosive growth for <span style="color: #f59e0b; font-weight: bold;">${lead.company}</span>! 
          We're excited to help you dominate the ${lead.industry} market in your area.
        </p>
        
        <!-- Info Box -->
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0;">
          <h3 style="color: #f59e0b; margin: 0 0 16px 0;">📋 Your Information:</h3>
          <table style="width: 100%;">
            <tr><td style="color: #94a3b8; padding: 8px 0;"><strong>Company:</strong></td><td style="color: #f8fafc; padding: 8px 0;">${lead.company}</td></tr>
            <tr><td style="color: #94a3b8; padding: 8px 0;"><strong>Industry:</strong></td><td style="color: #f8fafc; padding: 8px 0;">${lead.industry}</td></tr>
            <tr><td style="color: #94a3b8; padding: 8px 0;"><strong>Phone:</strong></td><td style="color: #f8fafc; padding: 8px 0;">${lead.phone}</td></tr>
            <tr><td style="color: #94a3b8; padding: 8px 0;"><strong>Email:</strong></td><td style="color: #f8fafc; padding: 8px 0;">${lead.email}</td></tr>
          </table>
        </div>
        
        <h2 style="color: #f8fafc; margin: 30px 0 16px 0;">🚀 What Happens Next?</h2>
        
        <!-- Timeline -->
        <div style="border-left: 2px solid #334155; padding-left: 24px; margin-left: 16px;">
          <div style="position: relative; padding-bottom: 24px;">
            <div style="position: absolute; left: -30px; top: 4px; width: 12px; height: 12px; background-color: #22c55e; border-radius: 50%;"></div>
            <strong style="color: #22c55e;">✓ Step 1: Application Received (Complete)</strong>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Your information has been successfully submitted.</p>
          </div>
          <div style="position: relative; padding-bottom: 24px;">
            <div style="position: absolute; left: -30px; top: 4px; width: 12px; height: 12px; background-color: #f59e0b; border-radius: 50%;"></div>
            <strong style="color: #f59e0b;">⏳ Step 2: AI Strategy Analysis (In Progress)</strong>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Our AI is analyzing your market and creating your custom strategy.</p>
          </div>
          <div style="position: relative; padding-bottom: 24px;">
            <div style="position: absolute; left: -30px; top: 4px; width: 12px; height: 12px; background-color: #475569; border-radius: 50%;"></div>
            <strong style="color: #94a3b8;">Step 3: Schedule Your Strategy Call</strong>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Book a 15-min call to review your personalized growth plan.</p>
          </div>
          <div style="position: relative;">
            <div style="position: absolute; left: -30px; top: 4px; width: 12px; height: 12px; background-color: #475569; border-radius: 50%;"></div>
            <strong style="color: #94a3b8;">Step 4: Start Receiving Leads</strong>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Within 7 days of activation, exclusive leads start flowing in!</p>
          </div>
        </div>
        
        <!-- CTA Buttons -->
        <div style="text-align: center; margin-top: 40px;">
          <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: #f59e0b; color: #0f172a; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px 5px;">📅 Book Your Strategy Call</a>
        </div>
        
        <div style="text-align: center; margin-top: 16px;">
          <a href="https://wa.me/17865432478?text=Hi!%20I%20just%20signed%20up%20for%20RoofingLeads.%20My%20company%20is%20${encodeURIComponent(lead.company)}" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 10px 5px;">💬 Chat on WhatsApp</a>
          ${lead.trackingUrl ? `<a href="${lead.trackingUrl}" style="display: inline-block; background-color: #334155; color: #f8fafc; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 10px 5px;">📍 Track Your Progress</a>` : ''}
        </div>
        
        <!-- Personal Note -->
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 30px 0; border-left: 4px solid #f59e0b;">
          <p style="color: #f8fafc; margin: 0 0 12px 0; font-style: italic;">
            "I personally review every application. I'm excited to show you how we've helped ${lead.industry.toLowerCase()} businesses like yours grow 40-65% in just 90 days."
          </p>
          <p style="color: #f59e0b; margin: 0; font-weight: bold;">— Neiver Alvarez, Founder</p>
        </div>
        
      </div>
      
      <!-- Footer -->
      <div style="background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: #f59e0b; font-weight: bold; margin: 0 0 10px 0;">RoofingLeads</p>
        <p style="color: #64748b; font-size: 14px; margin: 0 0 10px 0;">Premium Lead Generation for Home Services</p>
        <p style="color: #64748b; font-size: 14px; margin: 0;">
          📧 info@roofingleads.space | 📞 +1 (786) 987-6934
        </p>
        <p style="color: #475569; font-size: 12px; margin: 16px 0 0 0;">
          <a href="https://www.roofingleads.space" style="color: #f59e0b; text-decoration: none;">www.roofingleads.space</a>
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;
};

// Professional email template for admin notification
const generateAdminNotificationEmail = (lead: EmailRequest['leadData']): string => {
  if (!lead) return '';
  
  const phoneDigits = lead.phone.replace(/\D/g, '');
  
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🎯 ¡NUEVO LEAD!</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">${lead.company}</p>
      </div>
      
      <!-- Content -->
      <div style="padding: 30px;">
        
        <!-- Lead Info Card -->
        <div style="background-color: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 20px;">📋 Información del Lead</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 120px;">Nombre:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: bold;">${lead.name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Empresa:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: bold;">${lead.company}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Industria:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #f59e0b; font-weight: bold;">${lead.industry}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${lead.email}" style="color: #3b82f6; text-decoration: none;">${lead.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 0; color: #64748b;">Teléfono:</td>
              <td style="padding: 12px 0;"><a href="tel:${lead.phone}" style="color: #3b82f6; text-decoration: none; font-weight: bold;">${lead.phone}</a></td>
            </tr>
          </table>
        </div>
        
        <!-- Quick Actions -->
        <h3 style="color: #1e293b; margin: 0 0 16px 0;">⚡ Acciones Rápidas</h3>
        
        <div style="text-align: center;">
          <a href="https://wa.me/${phoneDigits}" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 6px;">💬 WhatsApp</a>
          <a href="tel:${lead.phone}" style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 6px;">📞 Llamar</a>
          <a href="mailto:${lead.email}?subject=Re: Your RoofingLeads Application - ${lead.company}" style="display: inline-block; background-color: #8b5cf6; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 6px;">📧 Email</a>
        </div>
        
        <!-- Reminder -->
        <div style="background-color: #fef3c7; border-radius: 8px; padding: 16px; margin-top: 24px; border-left: 4px solid #f59e0b;">
          <p style="color: #92400e; margin: 0; font-size: 14px;">
            <strong>⏰ Recordatorio:</strong> Los leads tienen mayor conversión si se contactan dentro de los primeros 5 minutos.
          </p>
        </div>
        
        ${lead.trackingUrl ? `
        <div style="text-align: center; margin-top: 24px;">
          <a href="${lead.trackingUrl}" style="color: #64748b; font-size: 14px;">Ver tracking del lead →</a>
        </div>
        ` : ''}
        
      </div>
      
      <!-- Footer -->
      <div style="background-color: #f1f5f9; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
        <p style="color: #64748b; font-size: 12px; margin: 0;">
          RoofingLeads Dashboard • ${new Date().toLocaleString('es-US', { timeZone: 'America/New_York' })} EST
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;
};

// Email template for landing page creator - Welcome Email
const generateLandingWelcomeEmail = (data: EmailRequest['landingData']): string => {
  if (!data) return '';
  
  const { contractor, landingUrl } = data;
  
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
      <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 40px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 800;">🎉 Your Landing Page is LIVE!</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">${contractor.businessName}</p>
      </div>
      
      <!-- Content -->
      <div style="padding: 40px; color: #f8fafc;">
        <p style="color: #f8fafc; font-size: 18px; margin: 0 0 20px 0;">Hi <strong>${contractor.ownerName}</strong>! 👋</p>
        
        <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          Congratulations! Your professional landing page for <span style="color: #22c55e; font-weight: bold;">${contractor.businessName}</span> is now live and ready to start capturing leads!
        </p>
        
        <!-- Landing Page URL Box -->
        <div style="background: linear-gradient(135deg, #1e40af 0%, #7c3aed 100%); border-radius: 12px; padding: 24px; margin: 24px 0; text-align: center;">
          <p style="color: rgba(255,255,255,0.8); margin: 0 0 12px 0; font-size: 14px;">🔗 YOUR LANDING PAGE URL:</p>
          <a href="${landingUrl}" style="color: #fbbf24; font-size: 18px; font-weight: bold; text-decoration: none; word-break: break-all;">${landingUrl}</a>
          <div style="margin-top: 16px;">
            <a href="${landingUrl}" style="display: inline-block; background-color: #fbbf24; color: #0f172a; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">View Your Page →</a>
          </div>
        </div>
        
        <!-- Stats Box -->
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0;">
          <h3 style="color: #fbbf24; margin: 0 0 16px 0;">📊 Your Page Details:</h3>
          <table style="width: 100%;">
            <tr><td style="color: #94a3b8; padding: 8px 0;">Business:</td><td style="color: #f8fafc; padding: 8px 0;">${contractor.businessName}</td></tr>
            <tr><td style="color: #94a3b8; padding: 8px 0;">Industry:</td><td style="color: #fbbf24; padding: 8px 0; font-weight: bold;">${contractor.niche}</td></tr>
            <tr><td style="color: #94a3b8; padding: 8px 0;">Location:</td><td style="color: #f8fafc; padding: 8px 0;">${contractor.city}, ${contractor.state}</td></tr>
            <tr><td style="color: #94a3b8; padding: 8px 0;">Status:</td><td style="color: #22c55e; padding: 8px 0; font-weight: bold;">✓ Active & Live</td></tr>
          </table>
        </div>
        
        <h2 style="color: #f8fafc; margin: 30px 0 16px 0;">🚀 Next Steps to Maximize Results:</h2>
        
        <!-- Tips List -->
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 16px 0;">
          <div style="display: flex; align-items: flex-start; margin-bottom: 16px;">
            <span style="color: #22c55e; font-size: 20px; margin-right: 12px;">1️⃣</span>
            <div>
              <strong style="color: #f8fafc;">Share Your Page</strong>
              <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Post your landing page URL on social media, Google Business, and email signatures.</p>
            </div>
          </div>
          <div style="display: flex; align-items: flex-start; margin-bottom: 16px;">
            <span style="color: #22c55e; font-size: 20px; margin-right: 12px;">2️⃣</span>
            <div>
              <strong style="color: #f8fafc;">Run Local Ads</strong>
              <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Use Facebook & Google Ads to drive targeted traffic to your new page.</p>
            </div>
          </div>
          <div style="display: flex; align-items: flex-start; margin-bottom: 16px;">
            <span style="color: #22c55e; font-size: 20px; margin-right: 12px;">3️⃣</span>
            <div>
              <strong style="color: #f8fafc;">Respond Fast</strong>
              <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">Leads that are contacted within 5 minutes are 10x more likely to convert!</p>
            </div>
          </div>
        </div>
        
        <!-- Upgrade CTA -->
        <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); border-radius: 12px; padding: 24px; margin: 30px 0; text-align: center;">
          <h3 style="color: #0f172a; margin: 0 0 12px 0;">⚡ Want More Leads?</h3>
          <p style="color: #0f172a; margin: 0 0 16px 0; font-size: 14px;">Upgrade to Premium for advanced features: custom domain, priority support, advanced analytics, and more!</p>
          <a href="https://roofingleads.space/pricing" style="display: inline-block; background-color: #0f172a; color: #fbbf24; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">View Premium Plans →</a>
        </div>
        
        <p style="color: #64748b; font-size: 14px; text-align: center; margin-top: 30px;">
          Questions? Reply to this email or WhatsApp us at <a href="https://wa.me/17865432478" style="color: #22c55e;">+1 (786) 543-2478</a>
        </p>
      </div>
      
      <!-- Footer -->
      <div style="background-color: #0f172a; padding: 24px; text-align: center;">
        <p style="color: #64748b; font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} EliteLeads by RoofingLeads.space | All rights reserved
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;
};

// Email template for admin - New Landing Page Created notification
const generateLandingAdminNotification = (data: EmailRequest['landingData']): string => {
  if (!data) return '';
  
  const { contractor, landingUrl } = data;
  const phoneDigits = contractor.phone.replace(/\D/g, '');
  
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🆕 NUEVA LANDING PAGE CREADA</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 18px; font-weight: bold;">${contractor.businessName}</p>
      </div>
      
      <!-- Content -->
      <div style="padding: 30px;">
        
        <!-- Hot Lead Badge -->
        <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); color: white; padding: 16px; border-radius: 8px; text-align: center; margin-bottom: 24px;">
          <span style="font-size: 24px;">🔥</span>
          <strong style="font-size: 16px; margin-left: 8px;">NUEVO PROSPECTO EN EL FUNNEL</strong>
        </div>
        
        <!-- Contractor Info -->
        <div style="background-color: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 20px;">📋 Información del Contratista</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 120px;">Empresa:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: bold;">${contractor.businessName}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Dueño:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: bold;">${contractor.ownerName}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Industria:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #8b5cf6; font-weight: bold;">${contractor.niche}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Ubicación:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b;">${contractor.city}, ${contractor.state}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${contractor.email}" style="color: #3b82f6; text-decoration: none;">${contractor.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 0; color: #64748b;">Teléfono:</td>
              <td style="padding: 12px 0;"><a href="tel:${contractor.phone}" style="color: #3b82f6; text-decoration: none; font-weight: bold;">${contractor.phone}</a></td>
            </tr>
          </table>
        </div>
        
        <!-- Landing Page Link -->
        <div style="background: linear-gradient(135deg, #1e40af 0%, #7c3aed 100%); border-radius: 12px; padding: 20px; margin-bottom: 24px; text-align: center;">
          <p style="color: rgba(255,255,255,0.8); margin: 0 0 8px 0; font-size: 14px;">🔗 Landing Page Creada:</p>
          <a href="${landingUrl}" style="color: #fbbf24; font-size: 16px; font-weight: bold; text-decoration: none; word-break: break-all;">${landingUrl}</a>
        </div>
        
        <!-- Quick Actions -->
        <h3 style="color: #1e293b; margin: 0 0 16px 0;">⚡ Acciones Rápidas</h3>
        
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="tel:${contractor.phone}" style="flex: 1; min-width: 120px; display: block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 20px; border-radius: 8px; text-align: center; font-weight: bold;">
            📞 Llamar
          </a>
          <a href="https://wa.me/${phoneDigits}" style="flex: 1; min-width: 120px; display: block; background-color: #25d366; color: white; text-decoration: none; padding: 14px 20px; border-radius: 8px; text-align: center; font-weight: bold;">
            💬 WhatsApp
          </a>
          <a href="mailto:${contractor.email}" style="flex: 1; min-width: 120px; display: block; background-color: #3b82f6; color: white; text-decoration: none; padding: 14px 20px; border-radius: 8px; text-align: center; font-weight: bold;">
            ✉️ Email
          </a>
        </div>
        
        <!-- Follow-up Reminder -->
        <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin-top: 24px; border-radius: 0 8px 8px 0;">
          <p style="color: #92400e; margin: 0; font-size: 14px;">
            <strong>💡 Recordatorio:</strong> Este contratista acaba de crear una landing page gratis. Es un lead caliente - contacta en las próximas 24h para ofrecer upgrade a Premium.
          </p>
        </div>
        
        <!-- Sales Tips -->
        <div style="background-color: #ecfdf5; border-radius: 12px; padding: 20px; margin-top: 20px;">
          <h4 style="color: #065f46; margin: 0 0 12px 0;">🎯 Puntos de Venta para la Llamada:</h4>
          <ul style="color: #065f46; margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.8;">
            <li>Ya creó su landing = está interesado en crecer</li>
            <li>Ofrecer dominio personalizado (.com propio)</li>
            <li>Analytics avanzados para medir ROI</li>
            <li>Soporte prioritario y actualizaciones</li>
            <li>Integración con CRM y herramientas</li>
          </ul>
        </div>
        
      </div>
      
      <!-- Footer -->
      <div style="background-color: #f1f5f9; padding: 20px; text-align: center;">
        <p style="color: #64748b; font-size: 12px; margin: 0;">
          📅 ${new Date().toLocaleString('es-ES', { dateStyle: 'full', timeStyle: 'short' })}
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;
};

// Generate sales script download email
const generateScriptDownloadEmail = (email: string, niche: string, calculatorData: EmailRequest['calculatorData']): string => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  const nicheScripts: Record<string, { title: string; color: string; steps: string[] }> = {
    'Swimming Pools & Spas': {
      title: 'Pool Contractor',
      color: '#06b6d4',
      steps: [
        'Opening: "Hi [Name], this is [Your Name] from [Company]. I saw you\'re interested in a pool project - that\'s exciting! Before we talk numbers, can you tell me a bit about what you\'re envisioning?"',
        'Discovery: "What made you decide this is the right time for a pool? Is there a specific event or season you\'re hoping to have it ready for?"',
        'Budget Frame: "Pool projects typically range from $40K to $80K depending on features. Where does your vision fall in that range?"',
        'Urgency: "Our construction schedule fills up fast in the warm months. When were you hoping to start enjoying your pool?"',
        'Close: "Based on what you\'ve told me, I can put together a detailed proposal. I have availability for a site visit [tomorrow/this week] - would morning or afternoon work better?"'
      ]
    },
    'General Construction': {
      title: 'Construction Contractor',
      color: '#f97316',
      steps: [
        'Opening: "Hi [Name], this is [Your Name] from [Company]. I got your inquiry about your [project type]. I\'d love to learn more - what\'s driving this project for you?"',
        'Discovery: "Have you gotten any other quotes yet? What has your experience been so far?"',
        'Budget Frame: "Projects like this typically range from $X to $Y. Have you set aside a budget range you\'re comfortable with?"',
        'Differentiation: "What matters most to you - is it the timeline, the quality of materials, or staying on budget?"',
        'Close: "I\'d love to walk the property with you and give you a detailed scope. I have time [specific time] - does that work for your schedule?"'
      ]
    },
    'Solar Energy': {
      title: 'Solar Contractor',
      color: '#eab308',
      steps: [
        'Opening: "Hi [Name], this is [Your Name] from [Company]. I saw you\'re interested in solar - smart move with where energy prices are going. What got you thinking about solar right now?"',
        'Discovery: "Do you know what your average monthly electric bill is? That helps me calculate your potential savings."',
        'Value Build: "Based on that, you\'re looking at saving roughly $X per month. Over 25 years, that\'s $X in savings - plus the tax credits available right now."',
        'Urgency: "The federal tax credit is [current %] but it\'s scheduled to decrease. Are you looking to take advantage of that this tax year?"',
        'Close: "I can have a proposal with exact numbers in 24 hours. All I need is a copy of your electric bill. Can you text me a photo of it?"'
      ]
    },
    'HVAC Services': {
      title: 'HVAC Contractor',
      color: '#3b82f6',
      steps: [
        'Opening: "Hi [Name], this is [Your Name] from [Company]. I understand you\'re having [AC/heating] issues. How long has this been going on?"',
        'Urgency Assessment: "On a scale of 1-10, how urgent is this? Is your family comfortable right now?"',
        'Discovery: "How old is your current system? Do you know the last time it was serviced?"',
        'Options Frame: "I can come out today to diagnose the issue. If it\'s repairable, I\'ll give you options. If replacement makes more sense, I\'ll show you why and what the investment looks like."',
        'Close: "I can be there in [timeframe]. Let me confirm your address - is [address] correct?"'
      ]
    },
    'Landscaping': {
      title: 'Landscaping Contractor',
      color: '#10b981',
      steps: [
        'Opening: "Hi [Name], this is [Your Name] from [Company]. I love that you\'re thinking about transforming your outdoor space. What\'s your vision?"',
        'Discovery: "Is this more about curb appeal, outdoor living and entertaining, or both?"',
        'Budget Frame: "Projects like what you\'re describing typically range from $X to $Y. Where are you comfortable?"',
        'Timeline: "Are you hoping to have this done for a specific season or event?"',
        'Close: "I\'d love to walk your property and sketch out some ideas. I have availability [time] - would that work for you?"'
      ]
    }
  };

  const script = nicheScripts[niche] || nicheScripts['General Construction'];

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
          <h3 style="color: #92400e; margin: 0 0 12px 0;">💡 Pro Tips</h3>
          <ul style="color: #92400e; margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.8;">
            <li>Call leads within 5 minutes of receiving them</li>
            <li>Always schedule the next step before ending the call</li>
            <li>Follow up with a text summary after every call</li>
            <li>Send a personalized video message to stand out</li>
          </ul>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="padding: 30px; text-align: center; background-color: #0f172a;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0;">Ready to Get More Leads to Practice On?</h3>
        <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${script.color}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">Book Your Strategy Call →</a>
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

export default async (req: Request, context: Context) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }

  try {
    const body: EmailRequest = await req.json();
    console.log('📧 Email function called with type:', body.type);
    console.log('📧 Lead data present:', !!body.leadData);
    if (body.leadData) {
      console.log('📧 Recipient email:', body.leadData.email);
    }
    
    const results: { lead?: boolean; admin?: boolean; script?: boolean; contractor?: boolean } = {};

    // Handle script download request
    if (body.type === 'script-download' && body.to && body.niche) {
      const scriptHtml = generateScriptDownloadEmail(body.to, body.niche, body.calculatorData);
      
      const scriptResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: body.to,
          subject: `🎯 Your ${body.niche} Sales Script + ROI Report`,
          html: scriptHtml,
          reply_to: 'info@roofingleads.space',
        }),
      });

      results.script = scriptResponse.ok;
      
      if (!scriptResponse.ok) {
        const errorData = await scriptResponse.text();
        console.error('Script email error:', errorData);
      }

      // Also notify admin about the download
      const adminNotifyHtml = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>📥 New Script Download</h2>
          <p><strong>Email:</strong> ${body.to}</p>
          <p><strong>Niche:</strong> ${body.niche}</p>
          ${body.calculatorData ? `
          <h3>Calculator Data:</h3>
          <ul>
            <li>Current Revenue: $${body.calculatorData.currentRevenue?.toLocaleString()}/mo</li>
            <li>Projected Revenue: $${body.calculatorData.projectedRevenue?.toLocaleString()}/mo</li>
            <li>Potential Increase: $${body.calculatorData.increase?.toLocaleString()}/mo</li>
            <li>Employees: ${body.calculatorData.employees}</li>
            <li>Avg Ticket: $${body.calculatorData.avgTicket?.toLocaleString()}</li>
          </ul>
          ` : ''}
          <p><a href="mailto:${body.to}">Contact this lead →</a></p>
        </div>
      `;

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `📥 Script Download: ${body.to} (${body.niche})`,
          html: adminNotifyHtml,
          reply_to: body.to,
        }),
      });

      return new Response(JSON.stringify({ 
        success: true, 
        results,
        message: 'Script email sent successfully' 
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    // Send email to lead
    if ((body.type === 'lead' || body.type === 'both') && body.leadData) {
      console.log('📧 Sending lead email to:', body.leadData.email);
      const leadHtml = generateLeadWelcomeEmail(body.leadData);
      
      try {
        const leadResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: FROM_EMAIL,
            to: body.leadData.email,
            subject: `Welcome to RoofingLeads, ${body.leadData.name}! 🎉 Your Growth Journey Starts Now`,
            html: leadHtml,
            reply_to: 'info@roofingleads.space',
          }),
        });

        results.lead = leadResponse.ok;
        
        if (!leadResponse.ok) {
          const errorData = await leadResponse.text();
          console.error('Lead email error - Status:', leadResponse.status, 'Response:', errorData);
        } else {
          console.log('✅ Lead email sent successfully to:', body.leadData.email);
        }
      } catch (fetchError: any) {
        console.error('Lead email fetch error:', fetchError.message);
        results.lead = false;
      }
    }

    // Send email to admin
    if ((body.type === 'admin' || body.type === 'both') && body.leadData) {
      console.log('📧 Sending admin notification to:', ADMIN_EMAIL);
      const adminHtml = generateAdminNotificationEmail(body.leadData);
      
      try {
        const adminResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: FROM_EMAIL,
            to: ADMIN_EMAIL,
            subject: `🎯 NUEVO LEAD: ${body.leadData.name} - ${body.leadData.company} (${body.leadData.industry})`,
            html: adminHtml,
            reply_to: body.leadData.email,
          }),
        });

        results.admin = adminResponse.ok;
        
        if (!adminResponse.ok) {
          const errorData = await adminResponse.text();
          console.error('Admin email error - Status:', adminResponse.status, 'Response:', errorData);
        } else {
          console.log('✅ Admin notification sent successfully');
        }
      } catch (fetchError: any) {
        console.error('Admin email fetch error:', fetchError.message);
        results.admin = false;
      }
    }

    // Custom email (for other types)
    if (body.to && body.subject && body.html) {
      const customResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: body.to,
          subject: body.subject,
          html: body.html,
          reply_to: body.replyTo || 'info@roofingleads.space',
        }),
      });

      if (!customResponse.ok) {
        const errorData = await customResponse.text();
        console.error('Custom email error:', errorData);
        return new Response(JSON.stringify({ success: false, error: errorData }), {
          status: 500,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        });
      }
    }

    // Landing Page Created - Send welcome email to contractor AND notification to admin
    if (body.type === 'landing-created' && body.landingData) {
      // Send welcome email to the contractor
      const welcomeHtml = generateLandingWelcomeEmail(body.landingData);
      
      const contractorEmailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: body.landingData.contractor.email,
          subject: `🎉 Your ${body.landingData.contractor.businessName} Landing Page is Live!`,
          html: welcomeHtml,
          reply_to: 'info@roofingleads.space',
        }),
      });

      results.contractor = contractorEmailResponse.ok;
      
      if (!contractorEmailResponse.ok) {
        const errorData = await contractorEmailResponse.text();
        console.error('Contractor welcome email error:', errorData);
      }

      // Send notification to admin
      const adminNotifHtml = generateLandingAdminNotification(body.landingData);
      
      const adminEmailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `🆕 NUEVA LANDING: ${body.landingData.contractor.businessName} (${body.landingData.contractor.niche}) - ${body.landingData.contractor.city}, ${body.landingData.contractor.state}`,
          html: adminNotifHtml,
          reply_to: body.landingData.contractor.email,
        }),
      });

      results.admin = adminEmailResponse.ok;
      
      if (!adminEmailResponse.ok) {
        const errorData = await adminEmailResponse.text();
        console.error('Admin notification email error:', errorData);
      }

      return new Response(JSON.stringify({ 
        success: true, 
        results,
        message: 'Landing page emails sent successfully' 
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    // Contractor Lead Notification
    if (body.type === 'contractor-lead' && body.contractor && body.lead) {
      const phoneDigits = body.lead.phone.replace(/\D/g, '');
      
      const contractorHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
      
      <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🎯 New Lead from Your Landing Page!</h1>
      </div>
      
      <div style="padding: 30px;">
        <div style="background-color: #22c55e15; border-radius: 12px; padding: 16px; margin-bottom: 24px; text-align: center;">
          <p style="color: #16a34a; margin: 0; font-weight: bold; font-size: 16px;">⚡ Speed matters! Leads contacted in 5 minutes convert 9x better.</p>
        </div>
        
        <div style="background-color: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="color: #1e293b; margin: 0 0 20px 0; font-size: 20px;">📋 Lead Information</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 140px;">Name:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: bold;">${body.lead.name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Phone:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;"><a href="tel:${body.lead.phone}" style="color: #3b82f6; text-decoration: none; font-weight: bold;">${body.lead.phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${body.lead.email}" style="color: #3b82f6; text-decoration: none;">${body.lead.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Project Type:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #f59e0b; font-weight: bold;">${body.lead.projectType}</td>
            </tr>
            ${body.lead.estimatedBudget ? `
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Est. Budget:</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #22c55e; font-weight: bold;">${body.lead.estimatedBudget}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 12px 0; color: #64748b;">Prefers:</td>
              <td style="padding: 12px 0; color: #1e293b;">${body.lead.preferredContactMethod}</td>
            </tr>
          </table>
          
          ${body.lead.projectDescription ? `
          <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; margin: 0 0 8px 0; font-size: 14px;">Project Description:</p>
            <p style="color: #1e293b; margin: 0; line-height: 1.6;">${body.lead.projectDescription}</p>
          </div>
          ` : ''}
        </div>
        
        <div style="text-align: center;">
          <a href="tel:${body.lead.phone}" style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 6px;">📞 Call Now</a>
          <a href="https://wa.me/${phoneDigits}" style="display: inline-block; background-color: #25d366; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 6px;">💬 WhatsApp</a>
          <a href="mailto:${body.lead.email}" style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 6px;">📧 Email</a>
        </div>
        
      </div>
      
      <div style="background-color: #f1f5f9; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
        <p style="color: #64748b; font-size: 12px; margin: 0;">
          Powered by EliteLeads • ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

      const contractorResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: body.contractor.email,
          subject: `🎯 New Lead: ${body.lead.name} - ${body.lead.projectType}`,
          html: contractorHtml,
          reply_to: body.lead.email,
        }),
      });

      results.contractor = contractorResponse.ok;
      
      if (!contractorResponse.ok) {
        const errorData = await contractorResponse.text();
        console.error('Contractor email error:', errorData);
      }
    }

    // Tool Welcome Email (from free tools lead capture)
    if (body.type === 'tool_welcome' && body.data) {
      console.log('🔧 [FUNCTION] Processing tool_welcome email');
      console.log('🔧 [FUNCTION] Data received:', JSON.stringify(body.data));
      const { name, toolName, toolType, trackingId, trackingUrl, leadData } = body.data;
      
      // Generate tool-specific results summary
      const getToolResultsSummary = (): string => {
        switch (toolType) {
          case 'roof_estimator':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Roof Size:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.roofSize?.toLocaleString()} sq ft</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Material:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.material}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Estimate:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.estimatedCost?.min?.toLocaleString()} - $${leadData.estimatedCost?.max?.toLocaleString()}</td></tr>
            `;
          case 'storm_damage_checker':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Storms Found:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.stormEvents?.length || 0}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Insurance Eligible:</td><td style="color: ${leadData.qualifiesForInsurance ? '#22c55e' : '#ef4444'}; font-weight: bold;">${leadData.qualifiesForInsurance ? 'Yes' : 'No'}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Days Remaining:</td><td style="color: #f59e0b; font-weight: bold;">${leadData.daysRemaining || 'N/A'}</td></tr>
            `;
          case 'financing_precheck':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Pre-Qualified:</td><td style="color: ${leadData.preQualificationResult?.approved ? '#22c55e' : '#ef4444'}; font-weight: bold;">${leadData.preQualificationResult?.approved ? 'Yes' : 'Review Needed'}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Max Loan:</td><td style="color: #f8fafc; font-weight: bold;">$${leadData.preQualificationResult?.maxLoanAmount?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Est. APR:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.preQualificationResult?.estimatedAPR?.min}% - ${leadData.preQualificationResult?.estimatedAPR?.max}%</td></tr>
            `;
          case 'roof_health_scan':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Condition:</td><td style="color: ${leadData.analysisResult?.overallCondition === 'good' ? '#22c55e' : '#f59e0b'}; font-weight: bold; text-transform: uppercase;">${leadData.analysisResult?.overallCondition}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Health Score:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.analysisResult?.score}/100</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Issues Found:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.analysisResult?.issues?.length || 0}</td></tr>
            `;
          // Pool & Spa Tools
          case 'pool_cost_calculator':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Pool Size:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.poolSize}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Pool Type:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.poolType}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Finish:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.finish}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Features:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.features?.join(', ') || 'None'}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Estimate:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.estimatedCost?.min?.toLocaleString()} - $${leadData.estimatedCost?.max?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Monthly Payment:</td><td style="color: #06b6d4; font-weight: bold;">$${leadData.monthlyPayment?.toLocaleString()}/mo</td></tr>
            `;
          case 'pool_quiz':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Profile:</td><td style="color: #06b6d4; font-weight: bold;">${leadData.profileTitle}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Budget Range:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.estimatedBudget?.min?.toLocaleString()} - $${leadData.estimatedBudget?.max?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Features:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.features?.slice(0, 3).join(', ') || 'Standard'}</td></tr>
            `;
          case 'pool_checklist':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Progress:</td><td style="color: #22c55e; font-weight: bold;">${leadData.checklistProgress}% Complete</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Completed:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.completedItems?.length || 0} items</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Pending:</td><td style="color: #f59e0b; font-weight: bold;">${leadData.pendingItems?.length || 0} items</td></tr>
            `;
          case 'maintenance_savings':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Pool Size:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.poolSize}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Current Cost:</td><td style="color: #ef4444; font-weight: bold;">$${leadData.currentAnnualCost?.toLocaleString()}/year</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Projected Savings:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.projectedSavings?.toLocaleString()}/year</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">5-Year Savings:</td><td style="color: #06b6d4; font-weight: bold;">$${leadData.fiveYearSavings?.toLocaleString()}</td></tr>
            `;
          // Construction Tools
          case 'construction_estimator':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Project Type:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.projectType}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Size:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.squareFootage?.toLocaleString()} sq ft</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Finish Level:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.finishLevel}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Estimate:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.lowEstimate?.toLocaleString()} - $${leadData.highEstimate?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Timeline:</td><td style="color: #f97316; font-weight: bold;">${leadData.estimatedTimeline}</td></tr>
            `;
          case 'renovation_roi':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Project:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.projectType}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Investment:</td><td style="color: #f8fafc; font-weight: bold;">$${leadData.investmentAmount?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">ROI:</td><td style="color: #10b981; font-weight: bold;">${leadData.roiPercentage}%</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Value Added:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.valueAdded?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Market Rating:</td><td style="color: #f97316; font-weight: bold;">${leadData.marketComparison}</td></tr>
            `;
          case 'construction_checklist':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Project Type:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.projectType}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Readiness Score:</td><td style="color: #22c55e; font-weight: bold;">${leadData.readinessScore}%</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Completed:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.completedItems?.length || 0} / ${leadData.totalItems} items</td></tr>
            `;
          case 'construction_financing':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Project Cost:</td><td style="color: #f8fafc; font-weight: bold;">$${leadData.projectCost?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Available Equity:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.availableEquity?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Est. Rate:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.estimatedRate}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Recommended:</td><td style="color: #3b82f6; font-weight: bold;">${leadData.recommendedOption}</td></tr>
            `;
          // Solar Tools
          case 'solar_savings':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Monthly Bill:</td><td style="color: #f8fafc; font-weight: bold;">$${leadData.monthlyBill}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">System Size:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.systemSize} kW</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Monthly Savings:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.monthlySavings}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Annual Savings:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.annualSavings?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Payback Period:</td><td style="color: #f59e0b; font-weight: bold;">${leadData.paybackYears} years</td></tr>
            `;
          case 'solar_quiz':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Readiness Score:</td><td style="color: #22c55e; font-weight: bold;">${leadData.score}%</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Rating:</td><td style="color: #f59e0b; font-weight: bold;">${leadData.rating?.toUpperCase()}</td></tr>
            `;
          case 'solar_checklist':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Readiness Score:</td><td style="color: #22c55e; font-weight: bold;">${leadData.readinessScore}%</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Completed:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.completedItems?.length || 0} / ${leadData.totalItems} items</td></tr>
            `;
          case 'solar_financing':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">System Cost:</td><td style="color: #f8fafc; font-weight: bold;">$${leadData.systemCost?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Tax Credit (30%):</td><td style="color: #22c55e; font-weight: bold;">-$${leadData.taxCredit?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Monthly Payment:</td><td style="color: #f59e0b; font-weight: bold;">$${leadData.monthlyPayment}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">APR:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.apr}%</td></tr>
            `;
          // HVAC Tools
          case 'hvac_cost':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Service Type:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.serviceType}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Estimate Range:</td><td style="color: #22c55e; font-weight: bold;">${leadData.estimateRange}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Monthly Payment:</td><td style="color: #3b82f6; font-weight: bold;">$${leadData.monthlyPayment}/mo</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Annual Savings:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.annualSavings}/yr</td></tr>
            `;
          case 'hvac_quiz':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Replacement Score:</td><td style="color: #22c55e; font-weight: bold;">${leadData.resultScore}%</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Urgency:</td><td style="color: #f59e0b; font-weight: bold;">${leadData.resultUrgency?.toUpperCase()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Est. Savings:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.estimatedSavings}/yr</td></tr>
            `;
          case 'hvac_checklist':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Readiness Score:</td><td style="color: #22c55e; font-weight: bold;">${leadData.completionScore}%</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Completed Items:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.completedItems?.length || 0} / ${leadData.totalItems}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Status:</td><td style="color: #3b82f6; font-weight: bold;">${leadData.readinessLevel}</td></tr>
            `;
          case 'hvac_financing':
            return `
              <tr><td style="color: #94a3b8; padding: 8px 0;">Project Cost:</td><td style="color: #f8fafc; font-weight: bold;">$${leadData.projectCost?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Pre-Qualified:</td><td style="color: #22c55e; font-weight: bold;">$${leadData.preQualifiedAmount?.toLocaleString()}</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Monthly Payment:</td><td style="color: #3b82f6; font-weight: bold;">$${leadData.estimatedMonthlyPayment}/mo</td></tr>
              <tr><td style="color: #94a3b8; padding: 8px 0;">Est. APR:</td><td style="color: #f8fafc; font-weight: bold;">${leadData.estimatedAPR}%</td></tr>
            `;
          default:
            return '';
        }
      };

      const toolColors: Record<string, string> = {
        'roof_estimator': '#f59e0b',
        'storm_damage_checker': '#ef4444',
        'financing_precheck': '#22c55e',
        'roof_health_scan': '#8b5cf6',
        // Pool & Spa colors
        'pool_cost_calculator': '#06b6d4',
        'pool_quiz': '#0ea5e9',
        'pool_checklist': '#14b8a6',
        'maintenance_savings': '#10b981',
        // Construction colors
        'construction_estimator': '#f97316',
        'renovation_roi': '#10b981',
        'construction_checklist': '#ea580c',
        'construction_financing': '#3b82f6',
        // Solar colors
        'solar_savings': '#f59e0b',
        'solar_quiz': '#fbbf24',
        'solar_checklist': '#f97316',
        'solar_financing': '#22c55e',
        // HVAC colors
        'hvac_cost': '#3b82f6',
        'hvac_quiz': '#0ea5e9',
        'hvac_checklist': '#06b6d4',
        'hvac_financing': '#22c55e',
        // Landscaping colors
        'landscaping_estimator': '#10b981',
        'landscaping_quiz': '#059669',
        'landscaping_checklist': '#34d399',
        'landscaping_financing': '#22c55e',
      };
      
      const toolColor = toolColors[toolType] || '#f59e0b';
      
      // Determine if it's a pool tool or construction tool
      const isPoolTool = ['pool_cost_calculator', 'pool_quiz', 'pool_checklist', 'maintenance_savings'].includes(toolType);
      const isConstructionTool = ['construction_estimator', 'renovation_roi', 'construction_checklist', 'construction_financing'].includes(toolType);
      const isSolarTool = ['solar_savings', 'solar_quiz', 'solar_checklist', 'solar_financing'].includes(toolType);
      const isHVACTool = ['hvac_cost', 'hvac_quiz', 'hvac_checklist', 'hvac_financing'].includes(toolType);
      const isLandscapingTool = ['landscaping_estimator', 'landscaping_quiz', 'landscaping_checklist', 'landscaping_financing'].includes(toolType);
      const professionalType = isPoolTool ? 'pool contractor' : isConstructionTool ? 'construction professional' : isSolarTool ? 'solar installer' : isHVACTool ? 'HVAC contractor' : isLandscapingTool ? 'landscaping professional' : 'roofing professional';
      const brandName = isPoolTool ? 'PoolLeads' : isConstructionTool ? 'ConstructionLeads' : isSolarTool ? 'SolarLeads' : isHVACTool ? 'HVACLeads' : isLandscapingTool ? 'LandscapingLeads' : 'RoofingLeads';

      const toolWelcomeHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <div style="background: linear-gradient(135deg, ${toolColor} 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800;">🎉 Your ${toolName} Results!</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0; font-size: 14px;">Reference: ${trackingId}</p>
      </div>
      
      <div style="padding: 40px; color: #f8fafc;">
        <p style="color: #f8fafc; font-size: 18px; margin: 0 0 20px 0;">Hi <strong>${name}</strong>,</p>
        
        <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          Thank you for using our <strong style="color: ${toolColor};">${toolName}</strong>! Here's a summary of your results:
        </p>
        
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin: 24px 0;">
          <h3 style="color: ${toolColor}; margin: 0 0 16px 0;">📊 Your Results:</h3>
          <table style="width: 100%;">
            ${getToolResultsSummary()}
          </table>
        </div>
        
        <h2 style="color: #f8fafc; margin: 30px 0 16px 0;">🚀 What's Next?</h2>
        
        <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
          A ${professionalType} from our network will contact you within 24 hours to discuss your project and provide a detailed quote.
        </p>
        
        <div style="background-color: #22c55e20; border-radius: 12px; padding: 20px; margin: 24px 0; border-left: 4px solid #22c55e;">
          <p style="color: #22c55e; margin: 0; font-size: 14px;">
            <strong>💡 Pro Tip:</strong> Have your questions ready! The contractor will be able to answer all your questions and schedule a free in-person inspection.
          </p>
        </div>
        
        <div style="text-align: center; margin-top: 40px;">
          <a href="${trackingUrl}" style="display: inline-block; background-color: ${toolColor}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px 5px;">📍 Track Your Request</a>
        </div>
        
        <div style="text-align: center; margin-top: 16px;">
          <a href="https://wa.me/17865432478?text=Hi!%20I%20just%20used%20${encodeURIComponent(toolName)}%20and%20have%20questions." style="display: inline-block; background-color: #22c55e; color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: bold; font-size: 14px; margin: 10px 5px;">💬 Chat on WhatsApp</a>
        </div>
        
      </div>
      
      <div style="background-color: #0f172a; padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${toolColor}; font-weight: bold; margin: 0 0 10px 0;">${brandName}</p>
        <p style="color: #64748b; font-size: 14px; margin: 0 0 10px 0;">Free Tools for Smart Homeowners</p>
        <p style="color: #64748b; font-size: 14px; margin: 0;">
          📧 info@roofingleads.space | 📞 +1 (786) 987-6934
        </p>
        <p style="color: #475569; font-size: 10px; margin: 16px 0 0 0;">
          We provide access to opportunities, not guaranteed outcomes. Results may vary.
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

      console.log('📧 [FUNCTION] Sending email to:', body.to);
      console.log('📧 [FUNCTION] Subject:', `🎉 Your ${toolName} Results - Reference: ${trackingId}`);
      
      const toolEmailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: body.to,
          subject: `🎉 Your ${toolName} Results - Reference: ${trackingId}`,
          html: toolWelcomeHtml,
          reply_to: 'info@roofingleads.space',
        }),
      });

      console.log('📧 [FUNCTION] Resend response status:', toolEmailResponse.status);
      results.lead = toolEmailResponse.ok;
      
      if (!toolEmailResponse.ok) {
        const errorData = await toolEmailResponse.text();
        console.error('❌ [FUNCTION] Tool welcome email error:', errorData);
      } else {
        console.log('✅ [FUNCTION] Email sent successfully to:', body.to);
      }

      // Also send admin notification
      const adminToolHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 20px; font-family: sans-serif; background: #f1f5f9;">
  <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <div style="background: linear-gradient(135deg, ${toolColor} 0%, #1e293b 100%); padding: 24px; text-align: center;">
      <h1 style="color: white; margin: 0; font-size: 20px;">🔧 New Tool Lead: ${toolName}</h1>
    </div>
    <div style="padding: 24px;">
      <table style="width: 100%;">
        <tr><td style="padding: 8px 0; color: #666;">Name:</td><td style="padding: 8px 0; font-weight: bold;">${name}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${body.to}">${body.to}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Phone:</td><td style="padding: 8px 0;"><a href="tel:${leadData.phone}">${leadData.phone}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Tool:</td><td style="padding: 8px 0; color: ${toolColor}; font-weight: bold;">${toolName}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Tracking ID:</td><td style="padding: 8px 0; font-family: monospace;">${trackingId}</td></tr>
      </table>
      <pre style="background: #f8fafc; padding: 16px; border-radius: 8px; font-size: 12px; overflow-x: auto;">${JSON.stringify(leadData, null, 2)}</pre>
    </div>
  </div>
</body>
</html>
`;

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `🔧 TOOL LEAD: ${name} - ${toolName} (${trackingId})`,
          html: adminToolHtml,
          reply_to: body.to,
        }),
      });

      return new Response(JSON.stringify({ 
        success: true, 
        results,
        message: 'Tool welcome email sent' 
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    return new Response(JSON.stringify({ 
      success: true, 
      results,
      message: 'Emails sent successfully' 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });

  } catch (error: any) {
    console.error('Email function error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }
};

export const config = {
  path: "/api/send-email"
};
