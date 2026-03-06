// Test Full 5-Day Educational Email Sequence
import { Resend } from 'resend';
import { 
  generateDay1Email, 
  generateDay2Email, 
  generateDay3Email, 
  generateDay4Email, 
  generateDay5Email 
} from '../services/educationalEmailSequence';

const resend = new Resend(process.env.RESEND_API_KEY || '');

async function sendFullSequence() {
  const recipientEmail = 'convoycubano@gmail.com';
  const niche = 'Swimming Pools & Spas';
  
  // Simulated calculator data from the ROI Calculator
  const calculatorData = {
    currentRevenue: 45000,      // $45K/month current
    projectedRevenue: 142500,   // $142.5K/month projected
    increase: 97500,            // +$97.5K/month increase
    employees: 3,
    avgTicket: 45000
  };

  console.log('🚀 Sending complete 5-day email sequence...\n');
  console.log(`📧 Recipient: ${recipientEmail}`);
  console.log(`🏢 Niche: ${niche}`);
  console.log(`💰 ROI Projection: +$${(calculatorData.increase * 12).toLocaleString()}/year\n`);
  console.log('='.repeat(60) + '\n');

  const emails = [
    { day: 1, ...generateDay1Email(niche, calculatorData) },
    { day: 2, ...generateDay2Email(niche) },
    { day: 3, ...generateDay3Email(niche) },
    { day: 4, ...generateDay4Email(niche) },
    { day: 5, ...generateDay5Email(niche, calculatorData) }
  ];

  for (const email of emails) {
    try {
      console.log(`📤 Sending Day ${email.day}: ${email.subject}`);
      
      const result = await resend.emails.send({
        from: 'EliteLeads <info@roofingleads.space>',
        to: recipientEmail,
        subject: email.subject,
        html: email.html
      });

      console.log(`   ✅ Sent! ID: ${result.data?.id}\n`);
      
      // Small delay between emails to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      console.log(`   ❌ Error: ${error}\n`);
    }
  }

  console.log('='.repeat(60));
  console.log('\n🎉 All 5 emails sent! Check your inbox.\n');
  console.log('📚 Email Contents Summary:');
  console.log('─'.repeat(60));
  console.log(`
📧 Day 1: Complete Sales Script + ROI Report
   • 5-step closing framework with exact scripts
   • Pro tips for each step
   • Personalized ROI projections

📧 Day 2: The Objection Destroyer Guide  
   • 5 most common objections
   • Wrong vs Right responses
   • Why each approach works

📧 Day 3: Follow-Up Templates
   • 4 email templates (Morning After, Gentle Nudge, Value-Add, Honest Check-In)
   • 4 text message templates
   • 3 voicemail scripts
   • Complete 14-day follow-up cadence

📧 Day 4: Lead Qualifier Checklist
   • Must-have qualifiers
   • Red flags to watch for
   • Gold signs to prioritize
   • 5 qualifying questions with good/bad answers
   • A/B/C lead scoring system

📧 Day 5: Case Study + Special Offer
   • Real contractor success story
   • Before/after metrics
   • Testimonial
   • Special offer with urgency
`);
}

sendFullSequence().catch(console.error);
