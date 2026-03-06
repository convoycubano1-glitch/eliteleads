// Landing Page Email Service - Sends welcome emails and admin notifications
import { ContractorProfile, Industry } from '../types';

interface LandingEmailData {
  contractor: {
    businessName: string;
    ownerName: string;
    email: string;
    phone: string;
    niche: Industry;
    city: string;
    state: string;
    slug: string;
  };
  landingUrl: string;
}

interface EmailResponse {
  success: boolean;
  error?: string;
}

// Send welcome email to contractor and notification to admin
export const sendLandingPageEmails = async (data: LandingEmailData): Promise<EmailResponse> => {
  try {
    console.log('📧 Sending landing page emails to:', data.contractor.email);
    console.log('📧 Landing URL:', data.landingUrl);
    
    const requestBody = {
      type: 'landing-created',
      to: data.contractor.email,
      subject: `🎉 Your ${data.contractor.businessName} Landing Page is Live!`,
      landingData: data
    };
    
    console.log('📧 Request body:', JSON.stringify(requestBody, null, 2));
    
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    console.log('📧 Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('📧 Email API error:', errorText);
      return { success: false, error: `Failed to send emails: ${errorText}` };
    }

    const result = await response.json();
    console.log('📧 Email result:', result);
    return { success: result.success, error: result.error };
  } catch (error) {
    console.error('📧 Error sending landing page emails:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

// Schedule follow-up emails (stores in Firebase for later processing)
export const scheduleFollowUpEmails = async (data: LandingEmailData): Promise<void> => {
  try {
    // This could be expanded to use Firebase Cloud Functions for scheduled emails
    // For now, we'll just log and potentially trigger from admin dashboard
    console.log('Follow-up emails scheduled for:', data.contractor.email);
  } catch (error) {
    console.error('Error scheduling follow-up emails:', error);
  }
};
