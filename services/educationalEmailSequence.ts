// Educational Email Sequence - High Value Content
// Sent over 5 days after ROI Calculator submission

export interface CalculatorData {
  currentRevenue: number;
  projectedRevenue: number;
  increase: number;
  employees: number;
  avgTicket: number;
}

export interface NicheConfig {
  name: string;
  color: string;
  avgTicket: number;
  closeRate: number;
}

const NICHE_CONFIGS: Record<string, NicheConfig> = {
  'Swimming Pools & Spas': { name: 'Pool', color: '#06b6d4', avgTicket: 45000, closeRate: 24 },
  'General Construction': { name: 'Construction', color: '#f97316', avgTicket: 28000, closeRate: 28 },
  'Solar Energy': { name: 'Solar', color: '#eab308', avgTicket: 22000, closeRate: 35 },
  'HVAC Services': { name: 'HVAC', color: '#3b82f6', avgTicket: 7500, closeRate: 38 },
  'Landscaping': { name: 'Landscaping', color: '#10b981', avgTicket: 12000, closeRate: 30 },
  'Roofing': { name: 'Roofing', color: '#f59e0b', avgTicket: 12000, closeRate: 32 },
};

const CALENDLY_LINK = 'https://calendly.com/convoycubano/roofing-lead';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
};

// ============================================
// DAY 1: Complete Sales Script + ROI Report
// ============================================
export const generateDay1Email = (niche: string, calculatorData: CalculatorData): { subject: string; html: string } => {
  const config = NICHE_CONFIGS[niche] || NICHE_CONFIGS['Roofing'];
  
  const scripts: Record<string, { intro: string; steps: { title: string; script: string; tip: string }[] }> = {
    'Swimming Pools & Spas': {
      intro: 'Pool buyers are emotional buyers. They\'re not buying concrete and water - they\'re buying summer memories, family time, and backyard paradise. Your job is to sell the vision, then justify with logic.',
      steps: [
        {
          title: 'The Warm Opening (First 30 seconds)',
          script: '"Hi [Name], this is [Your Name] from [Company]. I got your inquiry about building a pool - how exciting! Before I ask you a bunch of boring questions, I\'m curious... what made you finally decide this is the year for a pool?"',
          tip: 'Let them talk. The more they share their "why," the more emotionally invested they become. Take notes on specific phrases they use - you\'ll mirror these back later.'
        },
        {
          title: 'The Vision Builder (2-3 minutes)',
          script: '"I love that. So paint me a picture - it\'s a perfect Saturday afternoon next summer. Your pool is finished. What does that look like for you? Who\'s there? What are you doing?"',
          tip: 'This question separates you from every other contractor who jumps straight to dimensions and pricing. You\'re the only one who actually cares about their dream.'
        },
        {
          title: 'The Budget Anchor (1 minute)',
          script: '"Perfect. So here\'s what I\'ve seen in our area - pools range quite a bit. A basic pool with standard features runs around $45K-$55K. If you want the full resort experience - rock waterfalls, beach entry, integrated spa - you\'re looking at $70K-$100K+. Where do you see yourselves in that range?"',
          tip: 'Always anchor HIGH first. If they say "somewhere in the middle," you\'ve just set their expectation at $60-70K. Never start with your lowest price.'
        },
        {
          title: 'The Timeline Close (1 minute)',
          script: '"Great. Now here\'s something important - pool construction takes 8-12 weeks depending on complexity, and our schedule fills up fast in spring. If you want to be swimming by [Memorial Day/July 4th/Labor Day], we\'d need to break ground by [date]. Does that timeline work for you?"',
          tip: 'Create urgency with real constraints. Busy contractors are perceived as better contractors.'
        },
        {
          title: 'The Next Step Lock (30 seconds)',
          script: '"Here\'s what I\'d like to do - I want to come see your backyard, get a feel for the space, and show you some 3D designs of what\'s possible. I have availability [tomorrow at 2pm or Thursday at 10am] - which works better for you?"',
          tip: 'Always offer TWO specific times, never "when are you free?" This is called an "alternative close" - they\'re choosing WHEN, not IF.'
        }
      ]
    },
    'HVAC Services': {
      intro: 'HVAC leads are urgency-driven. When someone\'s AC breaks in July or furnace dies in January, they\'re not shopping for the cheapest quote - they\'re shopping for the fastest solution. Speed and confidence close deals.',
      steps: [
        {
          title: 'The Urgent Response (First 30 seconds)',
          script: '"Hi [Name], this is [Your Name] from [Company]. I just got your message about your [AC/heating] issue. Before anything else - is your family comfortable right now? Are you dealing with an emergency situation?"',
          tip: 'Leading with concern for their family immediately differentiates you. It shows you care about them, not just the sale.'
        },
        {
          title: 'The Diagnostic Discovery (2 minutes)',
          script: '"Okay, let me understand what\'s happening. When did you first notice the problem? What exactly is it doing - or not doing? Any unusual sounds or smells? And how old is your current system?"',
          tip: 'These questions serve two purposes: 1) You\'re diagnosing over the phone, 2) You\'re demonstrating expertise. Most competitors just say "I\'ll come look at it."'
        },
        {
          title: 'The Options Frame (1 minute)',
          script: '"Based on what you\'re describing, it could be a few things. I\'d need to run diagnostics to be sure. Here\'s what I can do - I can come out today and diagnose the exact issue. If it\'s a repair, I\'ll give you options with pricing right there. If the system needs replacement, I\'ll show you why and what the investment looks like. Either way, you\'ll know exactly where you stand. Sound good?"',
          tip: 'The word "investment" instead of "cost" subtly reframes the conversation. And promising same-day clarity is powerful.'
        },
        {
          title: 'The Availability Lock (30 seconds)',
          script: '"I can be there in about [X hours]. Let me confirm - you\'re at [address], correct? And will someone over 18 be home to let me in and make decisions?"',
          tip: 'The "over 18 to make decisions" qualifier saves you from quoting the babysitter. You want the decision-maker present.'
        },
        {
          title: 'The Pre-Close Setup (30 seconds)',
          script: '"Perfect. When I arrive, I\'ll do a full system diagnostic - about 30-45 minutes. Then I\'ll sit down with you and show you exactly what I found, with photos. If we can fix it today, we will. If not, you\'ll have clear options. See you at [time]."',
          tip: 'Setting expectations for a thorough process justifies premium pricing. You\'re not the "30-second quote" guy.'
        }
      ]
    },
    'Solar Energy': {
      intro: 'Solar sales are education-based. Most homeowners are confused about how solar works, what the real savings are, and whether it\'s worth it. Your job is to be the trusted advisor who makes it simple.',
      steps: [
        {
          title: 'The Smart Opener (First 30 seconds)',
          script: '"Hi [Name], this is [Your Name] from [Company]. I saw you\'re looking into solar - great timing with where electricity prices are heading. Quick question before we dive in - what got you thinking about solar right now? Rising bills, environmental reasons, or something else?"',
          tip: 'Understanding their primary motivation helps you tailor the entire pitch. Bill-motivated buyers want ROI numbers. Eco-motivated buyers want impact stats.'
        },
        {
          title: 'The Savings Discovery (2 minutes)',
          script: '"Perfect. Let me ask you a few quick questions so I can give you real numbers, not generic estimates. What\'s your average monthly electric bill? And do you know if you have any shading issues - big trees or buildings blocking your roof? What direction does your main roof face?"',
          tip: 'These specific questions demonstrate expertise and allow you to give a ballpark instantly, which builds credibility.'
        },
        {
          title: 'The Value Build (2 minutes)',
          script: '"Okay so based on $[X] monthly bill, you\'re spending about $[annual] per year on electricity. With a properly sized solar system, we can eliminate 90-100% of that. Over 25 years - the warranty period - that\'s $[total savings] you\'d keep in your pocket instead of giving to [utility company]. Plus, right now there\'s a 30% federal tax credit, which takes about $[X] off the top. And your home value increases by about 4% with solar."',
          tip: 'Stack the benefits: monthly savings + lifetime savings + tax credit + home value. Make the value overwhelming.'
        },
        {
          title: 'The Urgency Trigger (1 minute)',
          script: '"Here\'s the thing about timing - that 30% federal tax credit? It\'s not permanent. It\'s scheduled to step down over the next few years. If you install this tax year, you lock in the full 30%. Wait until next year, it could be less. Are you looking to take advantage of this before year-end?"',
          tip: 'Real urgency with real deadlines. The tax credit schedule is public information - use it.'
        },
        {
          title: 'The Easy Next Step (30 seconds)',
          script: '"Here\'s what I\'d suggest - let me put together a custom proposal for your property. I\'ll use satellite imagery to design the optimal system and give you exact savings projections. All I need is a copy of your last electric bill - can you snap a photo and text it to me at this number?"',
          tip: 'The barrier is tiny (photo of bill) but the commitment is real. Once they send it, they\'re invested.'
        }
      ]
    },
    'General Construction': {
      intro: 'Construction buyers are anxious buyers. They\'ve heard horror stories about contractors who disappear, blow budgets, and deliver shoddy work. Your job is to be the calm, professional, trustworthy option.',
      steps: [
        {
          title: 'The Professional Opener (First 30 seconds)',
          script: '"Hi [Name], this is [Your Name] from [Company]. I received your inquiry about your [project type]. Before we get into the details, I\'d love to understand the bigger picture - what\'s driving this project for you? Is it about creating more space, updating something outdated, or addressing a specific problem?"',
          tip: 'Understanding the WHY behind the project helps you position your solution. Functional need vs. lifestyle upgrade are pitched differently.'
        },
        {
          title: 'The Experience Discovery (2 minutes)',
          script: '"Have you worked with contractors before on projects like this? What was that experience like? And have you gotten any other quotes yet - what\'s your impression so far?"',
          tip: 'If they\'ve had bad experiences, you\'ll address those fears. If competitors quoted too high/low, you\'ll know where you stand.'
        },
        {
          title: 'The Budget Reality Check (1 minute)',
          script: '"I want to give you a realistic picture. For a [project type] with quality materials and proper permitting, most homeowners in this area invest between $[range]. Have you established a budget range you\'re comfortable with? I ask because I\'d rather tell you now if there\'s a mismatch than waste your time."',
          tip: 'This honesty is disarming. You\'re the contractor who won\'t play games - that\'s rare and valuable.'
        },
        {
          title: 'The Differentiator (1 minute)',
          script: '"Let me tell you what makes us different. Every project gets a dedicated project manager - that\'s who you call with questions, not an answering service. We put everything in writing - detailed scope, exact timeline, payment schedule tied to milestones. No surprises. And we guarantee our work for [X] years in writing. Does that approach sound like what you\'re looking for?"',
          tip: 'Sell the process, not just the outcome. The "how" matters as much as the "what."'
        },
        {
          title: 'The Site Visit Close (30 seconds)',
          script: '"Here\'s the next step - I\'d like to walk your property, take some measurements, and really understand what you\'re envisioning. Then I\'ll put together a detailed proposal with exactly what\'s included, timeline, and investment. I have availability [specific times] - which works better for you?"',
          tip: 'Always be specific with times. Vague availability signals you\'re not in demand.'
        }
      ]
    },
    'Landscaping': {
      intro: 'Landscaping buyers are vision buyers. They see Pinterest boards and HGTV reveals. Your job is to be the person who can take their dream and make it real - while managing expectations on budget and timeline.',
      steps: [
        {
          title: 'The Dream Discovery (First minute)',
          script: '"Hi [Name], this is [Your Name] from [Company]. I love that you\'re thinking about transforming your outdoor space. Before we talk about plants and pavers, tell me about your vision - when you imagine your perfect backyard, what does it look like? How do you see yourself using it?"',
          tip: 'Let them paint the picture. The more detailed their vision, the more emotionally connected they are to the project.'
        },
        {
          title: 'The Lifestyle Questions (2 minutes)',
          script: '"Great. A few quick questions to help me understand your needs: Do you entertain a lot? Any kids or pets that need space to play? Are you looking for low-maintenance or are you a gardener who wants to be hands-on? And how much privacy do you need from neighbors?"',
          tip: 'These questions show you design for LIFE, not just aesthetics. You\'re the landscape architect, not just the lawn guy.'
        },
        {
          title: 'The Budget Conversation (1 minute)',
          script: '"For the kind of transformation you\'re describing, projects typically range quite a bit. A focused project - like just the patio or just the plantings - might be $8-15K. A complete outdoor living space with hardscape, plantings, lighting, and features can be $25-50K+. Where do you see this project falling?"',
          tip: 'Give a wide range to gauge where they are. Their answer tells you how to scope the proposal.'
        },
        {
          title: 'The Season Anchor (1 minute)',
          script: '"Now timing is important with landscaping. If you want to enjoy this by [summer/fall/spring], we need to start [timeframe]. The best planting seasons are [spring/fall] so plants establish well. When were you hoping to have this completed?"',
          tip: 'Create timeline urgency with real horticultural constraints. This isn\'t pressure - it\'s expert advice.'
        },
        {
          title: 'The Design Meeting Close (30 seconds)',
          script: '"Here\'s what I\'d love to do - come walk your property with you, see the space, understand the light and topography, and sketch out some initial ideas right there. I have availability [specific times] - would [time A] or [time B] work better?"',
          tip: 'Sketching on-site is powerful. It shows creativity and makes the vision tangible immediately.'
        }
      ]
    }
  };

  const nicheScript = scripts[niche] || scripts['General Construction'];

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, ${config.color} 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <div style="color: rgba(255,255,255,0.7); font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">Day 1 of 5</div>
        <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800;">🎯 The Complete ${config.name} Sales Script</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">+ Your Personalized ROI Report</p>
      </div>
      
      <!-- ROI Report -->
      <div style="padding: 30px; background-color: #0f172a;">
        <h2 style="color: #ffffff; text-align: center; margin: 0 0 24px 0;">📊 Your Growth Projection</h2>
        <div style="display: flex; gap: 10px;">
          <div style="flex: 1; padding: 20px; text-align: center; background-color: #1e293b; border-radius: 8px;">
            <div style="color: #64748b; font-size: 11px; text-transform: uppercase; margin-bottom: 8px;">Current Monthly</div>
            <div style="color: #94a3b8; font-size: 28px; font-weight: bold;">${formatCurrency(calculatorData.currentRevenue)}</div>
          </div>
          <div style="flex: 1; padding: 20px; text-align: center; background-color: ${config.color}15; border-radius: 8px; border: 1px solid ${config.color}30;">
            <div style="color: ${config.color}; font-size: 11px; text-transform: uppercase; margin-bottom: 8px;">With Elite Leads</div>
            <div style="color: ${config.color}; font-size: 28px; font-weight: bold;">${formatCurrency(calculatorData.projectedRevenue)}</div>
          </div>
          <div style="flex: 1; padding: 20px; text-align: center; background-color: #22c55e15; border-radius: 8px; border: 1px solid #22c55e30;">
            <div style="color: #22c55e; font-size: 11px; text-transform: uppercase; margin-bottom: 8px;">Annual Increase</div>
            <div style="color: #22c55e; font-size: 28px; font-weight: bold;">+${formatCurrency(calculatorData.increase * 12)}</div>
          </div>
        </div>
      </div>

      <!-- Introduction -->
      <div style="padding: 30px 30px 0 30px;">
        <div style="background-color: ${config.color}10; border-left: 4px solid ${config.color}; padding: 20px; border-radius: 0 8px 8px 0;">
          <p style="color: #f8fafc; margin: 0; font-size: 15px; line-height: 1.7; font-style: italic;">"${nicheScript.intro}"</p>
        </div>
      </div>
      
      <!-- The 5-Step Script -->
      <div style="padding: 30px;">
        <h2 style="color: #ffffff; margin: 0 0 24px 0; font-size: 22px;">The 5-Step Closing Framework</h2>
        
        ${nicheScript.steps.map((step, index) => `
        <div style="margin-bottom: 24px;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div style="width: 32px; height: 32px; background-color: ${config.color}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px;">${index + 1}</div>
            <h3 style="color: ${config.color}; margin: 0; font-size: 16px;">${step.title}</h3>
          </div>
          <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; margin-left: 44px;">
            <p style="color: #f8fafc; margin: 0 0 16px 0; font-size: 14px; line-height: 1.7; font-family: Georgia, serif; font-style: italic;">"${step.script}"</p>
            <div style="background-color: #fef3c720; border-radius: 8px; padding: 12px;">
              <p style="color: #fbbf24; margin: 0; font-size: 13px; line-height: 1.6;"><strong>💡 Pro Tip:</strong> ${step.tip}</p>
            </div>
          </div>
        </div>
        `).join('')}
      </div>

      <!-- What's Coming Next -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; border: 1px solid #334155;">
          <h3 style="color: #ffffff; margin: 0 0 16px 0;">📬 Coming Up This Week:</h3>
          <ul style="color: #94a3b8; margin: 0; padding-left: 20px; font-size: 14px; line-height: 2;">
            <li><strong style="color: #f8fafc;">Tomorrow:</strong> The Objection Destroyer Guide - Handle every "I need to think about it"</li>
            <li><strong style="color: #f8fafc;">Day 3:</strong> Follow-Up Templates That Get Responses - Emails, texts & voicemails</li>
            <li><strong style="color: #f8fafc;">Day 4:</strong> The Lead Qualifier Checklist - Stop wasting time on bad leads</li>
            <li><strong style="color: #f8fafc;">Day 5:</strong> Real Case Study + Special Offer</li>
          </ul>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="padding: 30px; text-align: center; background-color: #0f172a;">
        <h3 style="color: #ffffff; margin: 0 0 8px 0;">Want to Shortcut the Process?</h3>
        <p style="color: #94a3b8; margin: 0 0 20px 0; font-size: 14px;">Book a call and let's build your lead machine together.</p>
        <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${config.color}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">Book Strategy Call →</a>
      </div>
      
      <!-- Footer -->
      <div style="padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${config.color}; font-weight: bold; margin: 0 0 8px 0;">EliteLeads</p>
        <p style="color: #64748b; font-size: 12px; margin: 0;">Premium Lead Generation for ${niche}</p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

  return {
    subject: `🎯 [Day 1/5] Your Complete ${config.name} Sales Script + ROI Report`,
    html
  };
};


// ============================================
// DAY 2: Objection Handling Guide
// ============================================
export const generateDay2Email = (niche: string): { subject: string; html: string } => {
  const config = NICHE_CONFIGS[niche] || NICHE_CONFIGS['Roofing'];
  
  const objections: Record<string, { objection: string; wrong: string; right: string; why: string }[]> = {
    'Swimming Pools & Spas': [
      {
        objection: "We need to think about it",
        wrong: "Okay, I'll follow up next week.",
        right: "Absolutely, this is a big decision. Help me understand - is it the investment, the timing, or something about the design that you want to think through?",
        why: "Isolate the real concern. 'Think about it' is rarely the actual objection."
      },
      {
        objection: "Your price is higher than the other quotes",
        wrong: "Let me see what I can do on the price.",
        right: "You're right, we're usually not the cheapest. Can I ask - what did those quotes include for the filtration system, warranty, and tile work? Because I want to make sure you're comparing apples to apples.",
        why: "Shift from price to value. Lower quotes often exclude critical items."
      },
      {
        objection: "We want to wait until spring",
        wrong: "Sure, call me in the spring.",
        right: "I totally understand. Here's something to consider though - if you start now, you're swimming by April. If you wait until spring, you're looking at July. And our spring schedule books up in January. What if we locked in your spot now with construction starting in February?",
        why: "Create urgency with real scheduling constraints."
      },
      {
        objection: "We need to talk to our spouse",
        wrong: "No problem, call me when you've discussed it.",
        right: "Of course! Would it be helpful if I came back when you're both available? That way I can answer any questions directly. I have availability [specific time] - would that work?",
        why: "Don't leave the sale in someone else's hands. Get in front of both decision-makers."
      },
      {
        objection: "It's more than we budgeted",
        wrong: "I can try to find some things to cut.",
        right: "I hear you. Let me ask - is it the total investment, or the monthly payment that's the concern? Because we have financing options that can make this very manageable - some customers pay less per month than their cable bill.",
        why: "Reframe from lump sum to monthly. $45K is scary. $350/month isn't."
      }
    ],
    'HVAC Services': [
      {
        objection: "I want to get a few more quotes",
        wrong: "Sure, let me know what you decide.",
        right: "Absolutely, it's smart to compare. Quick question though - while you're getting quotes, how comfortable is your family right now? Because if they're suffering, I can have this fixed today. The other quotes can wait, but your comfort shouldn't.",
        why: "Urgency trumps comparison shopping when there's real discomfort."
      },
      {
        objection: "Can't you just repair it instead of replacing?",
        wrong: "Replacement is really the better option.",
        right: "I totally understand wanting to repair. Here's the math though - this repair is $800, and your system is 15 years old. Average lifespan is 15-20 years. So you might pay $800 now, then $1,200 next year, then need to replace anyway. Or invest in a new system with a 10-year warranty that cuts your energy bill by 30%. Which makes more sense for your situation?",
        why: "Show the total cost of ownership, not just today's bill."
      },
      {
        objection: "That's way more than I expected",
        wrong: "That's what quality costs.",
        right: "I get it - HVAC isn't something most people budget for. Here's what I can do: we have financing at 0% for 12 months. That spreads this $6,000 investment into $500/month with no interest. And since your new system is more efficient, your energy savings will offset about $80/month of that. Real cost is closer to $420/month for a year, then you own it free and clear.",
        why: "Make the big number digestible with financing math."
      },
      {
        objection: "My neighbor's contractor did it cheaper",
        wrong: "Different contractors, different prices.",
        right: "Interesting - do you know what brand they installed and what the warranty was? Because there's a huge range in equipment quality. Some units last 8 years, some last 20. A $4K unit that dies in 8 years costs more per year than a $7K unit that lasts 20. Happy to show you the math.",
        why: "Shift the conversation from price to cost-per-year."
      },
      {
        objection: "I need to talk to my husband/wife first",
        wrong: "Give me a call when you've decided.",
        right: "Of course, this is a decision you should make together. Is your [spouse] working right now? Some customers like to FaceTime them in so they can see what I'm seeing and ask questions directly. Would that help?",
        why: "Modern solution for the modern objection. Get the decision-maker involved NOW."
      }
    ],
    'Solar Energy': [
      {
        objection: "I've heard solar doesn't really save money",
        wrong: "That's not true, it definitely saves money.",
        right: "I totally get why you've heard that - there's a lot of misinformation out there. Let me show you something specific to YOUR house. [Pull up their utility usage] You spent $2,400 on electricity last year. A properly sized system for your roof eliminates 90% of that. Over 25 years, that's $60K+ in savings. And with the 30% tax credit, your net investment is around $15K. That's a 4x return. Want me to run your exact numbers?",
        why: "Generic claims don't work. Property-specific math does."
      },
      {
        objection: "What if we move in a few years?",
        wrong: "You can take the panels with you.",
        right: "Great question. Two things: First, solar increases your home value by 4.1% on average - that's national data. On a $400K home, that's $16K in added value. Second, solar homes sell 20% faster. So you're not 'stuck' with panels - they're actually a selling point. Does that address your concern?",
        why: "Turn the objection into a benefit with specific data."
      },
      {
        objection: "The tax credit sounds too good to be true",
        wrong: "It's real, I promise.",
        right: "I understand the skepticism! The Investment Tax Credit is a federal program - it's in the IRS tax code, Section 48. You can literally read it on IRS.gov. It's 30% of your total system cost that comes directly off your federal taxes. If you owe $10K in taxes and your credit is $8K, you only pay $2K. Your CPA can confirm this in about 30 seconds.",
        why: "Point to verifiable sources. Make it easy to confirm."
      },
      {
        objection: "What about when it's cloudy or at night?",
        wrong: "The panels store energy.",
        right: "Great question - let me explain exactly how it works. Your panels produce during the day. Anything you don't use goes back to the grid, and the utility gives you credits. At night, you use those credits. So you're basically using the grid as your battery - that's called net metering. You only pay if you use more than you produce over the year, which almost never happens with a properly sized system.",
        why: "Educate simply. Most objections come from misunderstanding."
      },
      {
        objection: "I'll wait for the technology to get better",
        wrong: "The technology is already great.",
        right: "I used to hear that a lot. Here's the thing - solar panels hit peak efficiency about 5 years ago. Modern panels are 20-22% efficient, and the physics limit is around 29%. So you're not missing some breakthrough. But what IS changing is the tax credit - it's 30% now but scheduled to drop. Waiting costs you money in two ways: higher electricity bills each year you delay, and a lower tax credit. Make sense?",
        why: "Address the real concern (missing out on better tech) and flip it (you're missing out by waiting)."
      }
    ],
    'General Construction': [
      {
        objection: "Your bid is higher than the other contractors",
        wrong: "You get what you pay for.",
        right: "I appreciate you being upfront about that. Can I ask - are the other bids detailed line-by-line, or are they lump sums? Because I've seen bids that look lower but don't include permits, cleanup, or dumpster rental. Let's compare them side by side - I want to make sure you're seeing the full picture.",
        why: "Low bids often hide exclusions. Make the hidden costs visible."
      },
      {
        objection: "We've had bad experiences with contractors before",
        wrong: "We're different.",
        right: "I'm sorry to hear that - honestly, that's too common in this industry. That's exactly why we do things differently. Everything is in writing - scope, timeline, payment milestones. You get a dedicated project manager's cell phone. We have a Google rating of [X] with [Y] reviews. And I'll give you references you can actually call. Would it help to see our contract before we go further?",
        why: "Don't just claim to be different - prove it with specifics."
      },
      {
        objection: "We want to wait until after [event/season]",
        wrong: "Sure, get back to me then.",
        right: "That makes sense. Here's something to consider though - if we start now and finish before [event], you'll actually be able to enjoy it. And if we wait until after, you're competing with everyone else who had the same idea - our schedule gets packed. What if we locked in your spot now with a start date that works for your timeline?",
        why: "Create urgency around scheduling while respecting their timeline."
      },
      {
        objection: "Can you break this into phases?",
        wrong: "We don't really do that.",
        right: "Absolutely we can discuss phasing. Let me ask - is this about spreading the investment out, or about testing the waters with us first? Either way, we can structure something. But I'll be honest - phased projects usually cost more total because of repeated mobilization. Let me show you both options with real numbers.",
        why: "Understand the real reason for phasing, then address it directly."
      },
      {
        objection: "I need to see your work first",
        wrong: "I can send you pictures.",
        right: "I love that you want to verify quality - that tells me you care about the result. I've got three projects within 10 minutes of here. Would you like to do a quick drive-by and see the exterior work? I can also arrange for you to talk to any of these homeowners. Transparency is important to us.",
        why: "Make verification EASY. Obstacles create doubt."
      }
    ],
    'Landscaping': [
      {
        objection: "We want to get other estimates",
        wrong: "Let me know what you decide.",
        right: "That's smart - you should compare. When you're looking at other estimates, here are three things to ask: Do they include soil amendment or just plant installation? What's the warranty on plantings that don't survive? And who handles the permitting if needed? Those three things are where bids often look cheaper but end up costing more.",
        why: "Arm them with comparison questions that make your value visible."
      },
      {
        objection: "It's more than we wanted to spend",
        wrong: "I can take some things out.",
        right: "I understand. Let me ask - which elements are must-haves and which are nice-to-haves? Because we can often phase a project - do the hardscape and key plantings now, add the lighting and water feature next year. That way you start enjoying it sooner, and the investment is spread out.",
        why: "Phasing makes large projects digestible while keeping the full vision."
      },
      {
        objection: "We'll just do it ourselves over time",
        wrong: "DIY never looks as good.",
        right: "I respect that ambition - some people really enjoy yard work. Here's what I've seen though: most DIY projects take 3-5 years to complete and end up costing similar amounts when you add up all the trips to Home Depot, equipment rentals, and plant replacements from mistakes. What if we did the hardscape - patios, walls, drainage - and you handle the planting? That gives you the best of both.",
        why: "Meet them halfway. Don't compete with DIY - complement it."
      },
      {
        objection: "What if the plants die?",
        wrong: "That rarely happens.",
        right: "Valid concern. Here's our approach: We use climate-appropriate native plants that are proven to thrive here. We prep the soil properly - that's 80% of plant survival right there. And we include a 1-year warranty on all plantings. If anything dies in the first year from non-neglect, we replace it free. Fair?",
        why: "Specifics build confidence. Warranty removes risk."
      },
      {
        objection: "What about maintenance after?",
        wrong: "It's pretty low maintenance.",
        right: "Great question - let me design around your reality. How much time do you WANT to spend on yard work? Some people want zero - we can design a true low-maintenance landscape. Others want to garden but not mow - we can plan for that too. What's your ideal scenario?",
        why: "Design to their lifestyle, not to a default assumption."
      }
    ]
  };

  const nicheObjections = objections[niche] || objections['General Construction'];

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #ef4444 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <div style="color: rgba(255,255,255,0.7); font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">Day 2 of 5</div>
        <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800;">🛡️ The Objection Destroyer Guide</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">Handle Every "I Need to Think About It"</p>
      </div>
      
      <!-- Intro -->
      <div style="padding: 30px;">
        <p style="color: #f8fafc; font-size: 16px; line-height: 1.7; margin: 0 0 20px 0;">
          Yesterday I gave you the script to get leads saying "yes." Today, I'm giving you the playbook for when they say "but..."
        </p>
        <p style="color: #94a3b8; font-size: 15px; line-height: 1.7; margin: 0;">
          Every objection is a buying signal in disguise. They're not saying "no" - they're saying "convince me." Here are the 5 most common ${config.name.toLowerCase()} objections and exactly how to handle each one:
        </p>
      </div>
      
      <!-- Objections -->
      <div style="padding: 0 30px 30px 30px;">
        ${nicheObjections.map((obj, index) => `
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; margin-bottom: 20px;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
            <div style="width: 28px; height: 28px; background-color: #ef4444; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">${index + 1}</div>
            <h3 style="color: #f8fafc; margin: 0; font-size: 16px;">"${obj.objection}"</h3>
          </div>
          
          <div style="background-color: #dc262615; border-radius: 8px; padding: 16px; margin-bottom: 12px; border-left: 3px solid #dc2626;">
            <p style="color: #fca5a5; margin: 0 0 4px 0; font-size: 11px; text-transform: uppercase; font-weight: bold;">❌ Wrong Response:</p>
            <p style="color: #f8fafc; margin: 0; font-size: 14px; font-style: italic;">"${obj.wrong}"</p>
          </div>
          
          <div style="background-color: #22c55e15; border-radius: 8px; padding: 16px; margin-bottom: 12px; border-left: 3px solid #22c55e;">
            <p style="color: #86efac; margin: 0 0 4px 0; font-size: 11px; text-transform: uppercase; font-weight: bold;">✅ Right Response:</p>
            <p style="color: #f8fafc; margin: 0; font-size: 14px; font-style: italic;">"${obj.right}"</p>
          </div>
          
          <div style="background-color: ${config.color}15; border-radius: 8px; padding: 12px;">
            <p style="color: ${config.color}; margin: 0; font-size: 13px;"><strong>Why This Works:</strong> ${obj.why}</p>
          </div>
        </div>
        `).join('')}
      </div>

      <!-- Key Principles -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #fef3c720; border-radius: 12px; padding: 24px; border: 1px solid #fbbf2430;">
          <h3 style="color: #fbbf24; margin: 0 0 16px 0;">🔑 The 3 Rules of Objection Handling:</h3>
          <ol style="color: #f8fafc; margin: 0; padding-left: 24px; font-size: 15px; line-height: 2;">
            <li><strong>Agree first, then pivot.</strong> "I understand..." or "You're right..." disarms them.</li>
            <li><strong>Ask questions, don't argue.</strong> "Help me understand..." uncovers the real objection.</li>
            <li><strong>Make it easy to say yes.</strong> Offer alternatives, financing, phasing - remove obstacles.</li>
          </ol>
        </div>
      </div>
      
      <!-- What's Next -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; border: 1px solid #334155;">
          <p style="color: #94a3b8; margin: 0; font-size: 14px;">
            <strong style="color: #f8fafc;">📬 Tomorrow:</strong> Follow-Up Templates That Actually Get Responses - The exact emails, texts, and voicemail scripts that bring cold leads back to life.
          </p>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="padding: 30px; text-align: center; background-color: #0f172a;">
        <h3 style="color: #ffffff; margin: 0 0 8px 0;">Ready to Never Lose a Deal to Objections?</h3>
        <p style="color: #94a3b8; margin: 0 0 20px 0; font-size: 14px;">Let's build a system that converts more of your leads.</p>
        <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${config.color}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">Book Strategy Call →</a>
      </div>
      
      <!-- Footer -->
      <div style="padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${config.color}; font-weight: bold; margin: 0 0 8px 0;">EliteLeads</p>
        <p style="color: #64748b; font-size: 12px; margin: 0;">Premium Lead Generation for ${niche}</p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

  return {
    subject: `🛡️ [Day 2/5] Handle Every Objection Like a Pro - The ${config.name} Playbook`,
    html
  };
};


// ============================================
// DAY 3: Follow-Up Templates
// ============================================
export const generateDay3Email = (niche: string): { subject: string; html: string } => {
  const config = NICHE_CONFIGS[niche] || NICHE_CONFIGS['Roofing'];

  const templates = {
    emails: [
      {
        name: "The Morning After (Send 9am next day)",
        subject: "Great meeting you yesterday!",
        body: `Hi [Name],

Really enjoyed meeting you yesterday and seeing your [property/project]. Your vision for [specific thing they mentioned] is going to look amazing.

As promised, I'm attaching [proposal/estimate/design]. Here are the key points:

• Project scope: [brief summary]
• Investment: [price]
• Timeline: [start date] → [completion date]
• Next step: [specific action]

Any questions at all, just hit reply or call me directly at [phone].

Looking forward to making this happen for you.

[Your name]`
      },
      {
        name: "The Gentle Nudge (Day 3)",
        subject: "Quick follow-up on your [project type]",
        body: `Hi [Name],

Just wanted to make sure my proposal from [day] came through okay. Sometimes emails go to spam.

Did you have a chance to look it over? Any questions I can answer?

I've got our next couple weeks filling up, so I wanted to check in before scheduling gets tight.

[Your name]

P.S. If now isn't the right time, just let me know. No pressure.`
      },
      {
        name: "The Value-Add (Day 7)",
        subject: "Thought you might find this helpful",
        body: `Hi [Name],

I was thinking about your project and remembered an article about [relevant topic - new trends, maintenance tips, financing options, etc.].

[Link or brief summary]

No sales pitch here - just thought it might be useful as you're making your decision.

When you're ready to move forward (or if you have any questions), you know where to find me.

[Your name]`
      },
      {
        name: "The Honest Check-In (Day 14)",
        subject: "Should I keep your spot?",
        body: `Hi [Name],

I wanted to be honest with you - I've been holding a spot in our schedule for your project, but I've got other customers asking about that timeframe.

Before I move forward with anyone else, I wanted to check in:

1. Are you still planning to move forward?
2. Did something change with the timing?
3. Is there a concern I can address?

Any of those answers is fine - I just want to make sure I'm not leaving you hanging OR holding a spot you don't need.

Let me know when you get a chance.

[Your name]`
      }
    ],
    texts: [
      {
        name: "Same-Day Follow-Up",
        message: "Hey [Name]! It was great meeting you today. I'll have that proposal over by tomorrow morning. Let me know if any questions come up - this is my cell. 📱 -[Your name]"
      },
      {
        name: "Proposal Sent",
        message: "Just sent over your proposal! Check your email (and spam folder just in case 😅). Quick question - when were you hoping to get started?"
      },
      {
        name: "Day 5 Friendly Check-In",
        message: "Hey [Name] - hope you had a good week! Any thoughts on the proposal? I'm wrapping up our schedule for next month and wanted to see where you're at. No rush."
      },
      {
        name: "Day 10 Honest Follow-Up",
        message: "Hey [Name], I know you're busy so I'll be quick: still interested in moving forward, or should I close out your file? Either answer is fine - just want to know where we stand. 👍"
      }
    ],
    voicemails: [
      {
        name: "First Voicemail (Day 2)",
        script: `"Hey [Name], it's [Your name] from [Company]. I sent over that proposal yesterday and wanted to make sure you received it.

No need to call back unless you have questions - I'll shoot you a text to confirm you got it.

Looking forward to hearing from you. Have a great day."`
      },
      {
        name: "Second Voicemail (Day 5)",
        script: `"Hey [Name], [Your name] again from [Company]. 

I know you're probably busy, so I'll keep this short: Just wanted to see if you had any questions about the proposal, or if there's anything I can clarify.

Give me a call or text when you get a chance. Talk soon."`
      },
      {
        name: "Final Voicemail (Day 12)",
        script: `"Hey [Name], [Your name] here.

I've left you a few messages so I'll be brief: I'm following up one last time before I close out your file.

If now isn't the right time, no worries at all. But if you're still interested, let's connect before my schedule fills up.

Either way, I'd love to hear from you. Take care."`
      }
    ]
  };

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #8b5cf6 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <div style="color: rgba(255,255,255,0.7); font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">Day 3 of 5</div>
        <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800;">📧 Follow-Up Templates That Get Responses</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">Copy, Paste, Close More Deals</p>
      </div>
      
      <!-- Intro -->
      <div style="padding: 30px;">
        <div style="background-color: #f59e0b15; border-radius: 12px; padding: 20px; border-left: 4px solid #f59e0b; margin-bottom: 24px;">
          <p style="color: #fbbf24; margin: 0; font-size: 15px; line-height: 1.6;">
            <strong>80% of sales happen between the 5th and 12th contact.</strong> But most contractors give up after 2. These templates keep you in the game without being annoying.
          </p>
        </div>
        <p style="color: #94a3b8; font-size: 15px; line-height: 1.7; margin: 0;">
          I'm giving you the exact emails, texts, and voicemail scripts we've tested across thousands of leads. Just copy, customize the brackets, and send.
        </p>
      </div>

      <!-- Email Templates -->
      <div style="padding: 0 30px 30px 30px;">
        <h2 style="color: #ffffff; margin: 0 0 20px 0; font-size: 18px;">📧 Email Templates</h2>
        ${templates.emails.map((template, idx) => `
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <h3 style="color: #8b5cf6; margin: 0; font-size: 14px;">${template.name}</h3>
            <span style="color: #64748b; font-size: 12px;">Template #${idx + 1}</span>
          </div>
          <p style="color: #94a3b8; margin: 0 0 8px 0; font-size: 12px;"><strong>Subject:</strong> ${template.subject}</p>
          <pre style="color: #f8fafc; margin: 0; font-size: 13px; line-height: 1.6; white-space: pre-wrap; font-family: inherit; background-color: #0f172a; padding: 12px; border-radius: 8px; border: 1px solid #334155;">${template.body}</pre>
        </div>
        `).join('')}
      </div>

      <!-- Text Templates -->
      <div style="padding: 0 30px 30px 30px;">
        <h2 style="color: #ffffff; margin: 0 0 20px 0; font-size: 18px;">💬 Text Message Templates</h2>
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px;">
          ${templates.texts.map((template, idx) => `
          <div style="margin-bottom: ${idx < templates.texts.length - 1 ? '20px' : '0'}; padding-bottom: ${idx < templates.texts.length - 1 ? '20px' : '0'}; border-bottom: ${idx < templates.texts.length - 1 ? '1px solid #334155' : 'none'};">
            <p style="color: #22c55e; margin: 0 0 8px 0; font-size: 13px; font-weight: bold;">${template.name}</p>
            <div style="background-color: #22c55e15; border-radius: 16px 16px 16px 4px; padding: 12px 16px; display: inline-block; max-width: 85%;">
              <p style="color: #f8fafc; margin: 0; font-size: 14px; line-height: 1.5;">${template.message}</p>
            </div>
          </div>
          `).join('')}
        </div>
      </div>

      <!-- Voicemail Scripts -->
      <div style="padding: 0 30px 30px 30px;">
        <h2 style="color: #ffffff; margin: 0 0 20px 0; font-size: 18px;">📱 Voicemail Scripts (Keep under 30 seconds)</h2>
        ${templates.voicemails.map((template, idx) => `
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; margin-bottom: 16px;">
          <h3 style="color: #f97316; margin: 0 0 12px 0; font-size: 14px;">${template.name}</h3>
          <pre style="color: #f8fafc; margin: 0; font-size: 14px; line-height: 1.7; white-space: pre-wrap; font-family: inherit;">${template.script}</pre>
        </div>
        `).join('')}
      </div>

      <!-- Follow-Up Cadence -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: ${config.color}15; border-radius: 12px; padding: 24px; border: 1px solid ${config.color}30;">
          <h3 style="color: ${config.color}; margin: 0 0 16px 0;">📅 The Perfect Follow-Up Cadence:</h3>
          <table style="width: 100%; color: #f8fafc; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 0:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">Meeting → Same-day text</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 1:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">Email proposal + "Proposal Sent" text</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 2:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">First voicemail (if no response)</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 3:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">"Gentle Nudge" email</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 5:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">Second voicemail + text</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 7:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">"Value-Add" email</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;"><strong>Day 10:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #334155;">Honest text check-in</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Day 14:</strong></td>
              <td style="padding: 8px 0;">Final email + voicemail</td>
            </tr>
          </table>
        </div>
      </div>
      
      <!-- What's Next -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; border: 1px solid #334155;">
          <p style="color: #94a3b8; margin: 0; font-size: 14px;">
            <strong style="color: #f8fafc;">📬 Tomorrow:</strong> The Lead Qualifier Checklist - Stop wasting time on leads that will never buy.
          </p>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="padding: 30px; text-align: center; background-color: #0f172a;">
        <h3 style="color: #ffffff; margin: 0 0 8px 0;">Want Help Automating This?</h3>
        <p style="color: #94a3b8; margin: 0 0 20px 0; font-size: 14px;">We can set up CRM sequences that do this automatically.</p>
        <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${config.color}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">Book Strategy Call →</a>
      </div>
      
      <!-- Footer -->
      <div style="padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${config.color}; font-weight: bold; margin: 0 0 8px 0;">EliteLeads</p>
        <p style="color: #64748b; font-size: 12px; margin: 0;">Premium Lead Generation for ${niche}</p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

  return {
    subject: `📧 [Day 3/5] Copy These Follow-Up Templates - Emails, Texts & Voicemails`,
    html
  };
};


// ============================================
// DAY 4: Lead Qualifier Checklist
// ============================================
export const generateDay4Email = (niche: string): { subject: string; html: string } => {
  const config = NICHE_CONFIGS[niche] || NICHE_CONFIGS['Roofing'];

  const qualifiers: Record<string, { mustHave: string[]; redFlags: string[]; goldSigns: string[]; questions: { q: string; good: string; bad: string }[] }> = {
    'Swimming Pools & Spas': {
      mustHave: [
        'Homeowner (not renter) - verified',
        'Budget of $35K+ for inground pool',
        'Timeline within 12 months',
        'Decision maker present/available',
        'Adequate yard space and access',
        'No HOA restrictions OR HOA approval obtained'
      ],
      redFlags: [
        '"Just getting prices" with no timeline',
        'Budget expectations under $25K for inground',
        'Spouse/partner not involved in decision',
        'Multiple contractors already quoted (tire kicker)',
        'Wants pool before checking financing',
        '"My cousin is a contractor but..."'
      ],
      goldSigns: [
        'Mentions specific event/deadline (graduation, anniversary)',
        'Already checked with HOA and bank',
        'Upgraded their house recently (buyers not shoppers)',
        'Referred by a past customer',
        'Asks about start date, not just price',
        'Has visited pool showrooms already'
      ],
      questions: [
        { q: 'What got you thinking about a pool now?', good: 'Specific event or lifestyle trigger', bad: 'Just browsing/curious' },
        { q: 'Have you looked into financing options yet?', good: 'Yes, or already approved', bad: 'No/uncomfortable discussing money' },
        { q: 'Will your spouse be part of this meeting?', good: 'Yes, or they\'re already aligned', bad: 'They don\'t need to be there' },
        { q: 'What\'s your ideal timeline for completion?', good: 'Specific date or season', bad: 'Whenever/no rush' },
        { q: 'Have you talked to other pool companies?', good: '1-2 others OR none yet', bad: '5+ quotes already' }
      ]
    },
    'HVAC Services': {
      mustHave: [
        'Homeowner or authorized decision maker',
        'Active need (not just preventive shopping)',
        'System is 10+ years OR having current issues',
        'Available for same-week appointment',
        'Budget awareness ($4K+ for replacement, $300+ for repairs)'
      ],
      redFlags: [
        'Wants diagnosis but won\'t pay service call',
        '"I already know what\'s wrong, just need price"',
        'Landlord approval needed (they\'ll go cheap)',
        'No urgency - just future planning',
        'Already had 3+ contractors look at it'
      ],
      goldSigns: [
        'System completely down (emergency = closes fast)',
        'Elderly or infants in home (urgency)',
        'Previous customer or referral',
        'Mentions rebates/efficiency (educated buyer)',
        'Ready to schedule today'
      ],
      questions: [
        { q: 'Is your system working at all right now?', good: 'No, or barely', bad: 'Fine, just shopping ahead' },
        { q: 'How old is your current system?', good: '12+ years', bad: '5 years or less' },
        { q: 'Are you the homeowner?', good: 'Yes', bad: 'I rent' },
        { q: 'Can you be available today/tomorrow?', good: 'Yes, this is urgent', bad: 'Maybe next week' },
        { q: 'Have you thought about budget?', good: 'We know it\'s an investment', bad: 'What\'s the cheapest option' }
      ]
    },
    'Solar Energy': {
      mustHave: [
        'Homeowner (solar requires ownership)',
        'Monthly electric bill $100+ (otherwise ROI is weak)',
        'Roof in good condition (or bundled with roof project)',
        'Credit score 600+ OR cash buyer',
        'Roof gets adequate sun exposure'
      ],
      redFlags: [
        'Electric bill under $80/month',
        'Roof needs replacement in <5 years',
        'Heavy tree shading on all roof sections',
        'Plans to move in 1-2 years',
        'Only interested if "free" - no understanding of financing'
      ],
      goldSigns: [
        'Electric bill $200+/month (high ROI)',
        'Cash buyer or excellent credit',
        'Motivated by environment AND savings',
        'Already got utility data ready',
        'Referred by existing solar customer'
      ],
      questions: [
        { q: 'What\'s your average electric bill?', good: '$150+/month', bad: 'Under $80/month' },
        { q: 'How old is your roof?', good: 'Under 10 years', bad: '20+ years' },
        { q: 'Are you planning to stay in this home?', good: '5+ years', bad: 'Might sell soon' },
        { q: 'Have you looked at financing or cash?', good: 'Either works for me', bad: 'Only if it\'s free' },
        { q: 'Any shading on your roof?', good: 'Minimal or none', bad: 'Big trees everywhere' }
      ]
    },
    'General Construction': {
      mustHave: [
        'Homeowner (verified) or business owner',
        'Clear project scope (not "I don\'t know what I want")',
        'Realistic budget for scope ($10K+ for most projects)',
        'Timeline within 6 months',
        'Decision maker available'
      ],
      redFlags: [
        '"I don\'t really have a budget"',
        'Wants free design work before committing',
        'Bad-mouthed all previous contractors',
        'Asks for "ballpark" before any discovery',
        'Payment plan based on "when I can afford it"'
      ],
      goldSigns: [
        'Has architectural plans ready',
        'Already got permits (or knows they\'re needed)',
        'Financed through HELOC or construction loan',
        'Referral from trusted source',
        'Asks about process/timeline, not just price'
      ],
      questions: [
        { q: 'What prompted this project now?', good: 'Specific need or life event', bad: 'Just exploring' },
        { q: 'Do you have a budget range in mind?', good: 'Yes, $X-Y', bad: 'I want to see what it costs first' },
        { q: 'Have you worked with contractors before?', good: 'Yes, positive experience', bad: 'Yes, all were terrible' },
        { q: 'Do you have plans or drawings?', good: 'Yes, or willing to pay for design', bad: 'Can you design it for free?' },
        { q: 'When would you like to start?', good: 'Specific date/timeframe', bad: 'Whenever' }
      ]
    },
    'Landscaping': {
      mustHave: [
        'Homeowner (or authorized by HOA/commercial property)',
        'Budget of $5K+ (filters DIYers)',
        'Clear vision or open to design help',
        'Timeline within 8 months',
        'Realistic about maintenance expectations'
      ],
      redFlags: [
        'Wants "a few plants" (not enough scope)',
        'Unrealistic budget ($3K for full backyard)',
        'Expects everything to be "low maintenance AND lush"',
        'Compares to big-box store pricing',
        '"My gardener can do the plants, just do hardscape"'
      ],
      goldSigns: [
        'References Pinterest/HGTV (visual vision)',
        'Recently purchased home (motivated)',
        'Entertaining deadline (party, wedding, BBQ)',
        'Mentions "outdoor living" not just "landscaping"',
        'Willing to phase project over time'
      ],
      questions: [
        { q: 'What\'s driving this project?', good: 'Specific event or lifestyle goal', bad: 'Just want to see options' },
        { q: 'What\'s your budget range?', good: '$X-Y for the project', bad: 'No idea/as cheap as possible' },
        { q: 'How do you use your outdoor space now?', good: 'Specific uses (entertaining, kids)', bad: 'We never go out there' },
        { q: 'How hands-on do you want to be?', good: 'Honest about maintenance reality', bad: 'Zero maintenance but want a garden' },
        { q: 'Any inspiration photos?', good: 'Yes, here\'s what I love', bad: 'No idea what I want' }
      ]
    }
  };

  const nicheQualifiers = qualifiers[niche] || qualifiers['General Construction'];

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #14b8a6 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <div style="color: rgba(255,255,255,0.7); font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">Day 4 of 5</div>
        <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800;">✅ The Lead Qualifier Checklist</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">Stop Wasting Time on Leads That Won't Buy</p>
      </div>
      
      <!-- Intro -->
      <div style="padding: 30px;">
        <p style="color: #f8fafc; font-size: 16px; line-height: 1.7; margin: 0 0 20px 0;">
          Not all leads are created equal. The average ${config.name.toLowerCase()} contractor wastes 60% of their time on leads that were never going to buy.
        </p>
        <p style="color: #94a3b8; font-size: 15px; line-height: 1.7; margin: 0;">
          This checklist helps you identify the <span style="color: #22c55e;">gold nuggets</span> and filter out the <span style="color: #ef4444;">tire kickers</span> in the first 5 minutes.
        </p>
      </div>

      <!-- Must-Haves -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #22c55e15; border-radius: 12px; padding: 24px; border: 1px solid #22c55e30;">
          <h3 style="color: #22c55e; margin: 0 0 16px 0;">✅ Must-Haves (All boxes should be checked)</h3>
          <ul style="color: #f8fafc; margin: 0; padding-left: 24px; font-size: 14px; line-height: 2;">
            ${nicheQualifiers.mustHave.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Red Flags -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #ef444415; border-radius: 12px; padding: 24px; border: 1px solid #ef444430;">
          <h3 style="color: #ef4444; margin: 0 0 16px 0;">🚩 Red Flags (Proceed with caution)</h3>
          <ul style="color: #f8fafc; margin: 0; padding-left: 24px; font-size: 14px; line-height: 2;">
            ${nicheQualifiers.redFlags.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Gold Signs -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #f59e0b15; border-radius: 12px; padding: 24px; border: 1px solid #f59e0b30;">
          <h3 style="color: #f59e0b; margin: 0 0 16px 0;">⭐ Gold Signs (Prioritize these leads)</h3>
          <ul style="color: #f8fafc; margin: 0; padding-left: 24px; font-size: 14px; line-height: 2;">
            ${nicheQualifiers.goldSigns.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Qualifier Questions -->
      <div style="padding: 0 30px 30px 30px;">
        <h2 style="color: #ffffff; margin: 0 0 20px 0; font-size: 18px;">🎯 5 Questions to Qualify in 5 Minutes</h2>
        ${nicheQualifiers.questions.map((q, idx) => `
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; margin-bottom: 16px;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div style="width: 28px; height: 28px; background-color: ${config.color}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">${idx + 1}</div>
            <p style="color: #f8fafc; margin: 0; font-size: 15px; font-weight: 500;">"${q.q}"</p>
          </div>
          <div style="display: flex; gap: 12px;">
            <div style="flex: 1; background-color: #22c55e15; border-radius: 8px; padding: 12px;">
              <p style="color: #22c55e; margin: 0 0 4px 0; font-size: 11px; font-weight: bold;">✅ Good Answer:</p>
              <p style="color: #f8fafc; margin: 0; font-size: 13px;">${q.good}</p>
            </div>
            <div style="flex: 1; background-color: #ef444415; border-radius: 8px; padding: 12px;">
              <p style="color: #ef4444; margin: 0 0 4px 0; font-size: 11px; font-weight: bold;">❌ Concerning Answer:</p>
              <p style="color: #f8fafc; margin: 0; font-size: 13px;">${q.bad}</p>
            </div>
          </div>
        </div>
        `).join('')}
      </div>

      <!-- Scoring -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #0f172a; border-radius: 12px; padding: 24px; border: 1px solid #334155;">
          <h3 style="color: #ffffff; margin: 0 0 16px 0;">📊 Quick Lead Score:</h3>
          <table style="width: 100%; color: #f8fafc; font-size: 14px; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px; background-color: #22c55e20; border-radius: 8px 0 0 8px; text-align: center;">
                <div style="color: #22c55e; font-weight: bold; font-size: 18px;">A Lead</div>
                <div style="color: #94a3b8; font-size: 12px;">5/5 Good Answers</div>
                <div style="color: #22c55e; font-size: 11px; margin-top: 4px;">PRIORITY: Call within 5 min</div>
              </td>
              <td style="padding: 12px; background-color: #f59e0b20; text-align: center;">
                <div style="color: #f59e0b; font-weight: bold; font-size: 18px;">B Lead</div>
                <div style="color: #94a3b8; font-size: 12px;">3-4 Good Answers</div>
                <div style="color: #f59e0b; font-size: 11px; margin-top: 4px;">NURTURE: Standard follow-up</div>
              </td>
              <td style="padding: 12px; background-color: #ef444420; border-radius: 0 8px 8px 0; text-align: center;">
                <div style="color: #ef4444; font-weight: bold; font-size: 18px;">C Lead</div>
                <div style="color: #94a3b8; font-size: 12px;">0-2 Good Answers</div>
                <div style="color: #ef4444; font-size: 11px; margin-top: 4px;">DEPRIORITIZE: Monthly drip</div>
              </td>
            </tr>
          </table>
        </div>
      </div>
      
      <!-- What's Next -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; border: 1px solid #334155;">
          <p style="color: #94a3b8; margin: 0; font-size: 14px;">
            <strong style="color: #f8fafc;">📬 Tomorrow (Final Day):</strong> A real case study of a ${config.name.toLowerCase()} contractor who 3X'd their revenue + a special offer for you.
          </p>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="padding: 30px; text-align: center; background-color: #0f172a;">
        <h3 style="color: #ffffff; margin: 0 0 8px 0;">Want Leads That Are Already Qualified?</h3>
        <p style="color: #94a3b8; margin: 0 0 20px 0; font-size: 14px;">We only send you A and B leads. No tire kickers.</p>
        <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${config.color}; color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">Book Strategy Call →</a>
      </div>
      
      <!-- Footer -->
      <div style="padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${config.color}; font-weight: bold; margin: 0 0 8px 0;">EliteLeads</p>
        <p style="color: #64748b; font-size: 12px; margin: 0;">Premium Lead Generation for ${niche}</p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

  return {
    subject: `✅ [Day 4/5] The Lead Qualifier Checklist - Stop Chasing Tire Kickers`,
    html
  };
};


// ============================================
// DAY 5: Case Study + Offer
// ============================================
export const generateDay5Email = (niche: string, calculatorData: CalculatorData): { subject: string; html: string } => {
  const config = NICHE_CONFIGS[niche] || NICHE_CONFIGS['Roofing'];

  const caseStudies: Record<string, { name: string; company: string; location: string; before: string; after: string; timeline: string; testimonial: string; stats: { metric: string; before: string; after: string }[] }> = {
    'Swimming Pools & Spas': {
      name: 'Mike Hernandez',
      company: 'AquaBlue Pools',
      location: 'Tampa, FL',
      before: 'Running on referrals only, 8-10 pools per year, $450K revenue',
      after: '22 pools in first year with EliteLeads, $1.1M revenue',
      timeline: '12 months',
      testimonial: 'I was skeptical at first - $2,500/month for leads seemed crazy. But my first month I closed a $65K pool from an EliteLeads lead. That paid for 2 years of the service. Now I turn DOWN work because I can\'t keep up.',
      stats: [
        { metric: 'Pools Built', before: '8-10', after: '22' },
        { metric: 'Annual Revenue', before: '$450K', after: '$1.1M' },
        { metric: 'Avg. Close Rate', before: '18%', after: '32%' },
        { metric: 'Cost Per Acquisition', before: '$1,800', after: '$950' }
      ]
    },
    'HVAC Services': {
      name: 'Robert Chen',
      company: 'CoolPro HVAC',
      location: 'Phoenix, AZ',
      before: 'Slow seasons killing cash flow, 3-4 installs per month',
      after: 'Consistent 10-12 installs monthly, year-round pipeline',
      timeline: '6 months',
      testimonial: 'Phoenix summers are great for emergency repairs but winters were dead. EliteLeads changed that - now I have consistent install leads year-round. My off-season revenue is up 200%.',
      stats: [
        { metric: 'Monthly Installs', before: '3-4', after: '10-12' },
        { metric: 'Monthly Revenue', before: '$28K', after: '$85K' },
        { metric: 'Response Time', before: '4+ hours', after: '8 minutes' },
        { metric: 'Close Rate', before: '22%', after: '41%' }
      ]
    },
    'Solar Energy': {
      name: 'David Park',
      company: 'SunWise Solar',
      location: 'San Diego, CA',
      before: 'Competing with big solar companies on price, thin margins',
      after: 'Premium positioning, higher close rates, better customers',
      timeline: '9 months',
      testimonial: 'I was buying leads from the big lead gen companies - same leads going to 5 competitors. EliteLeads leads are exclusive. I\'m the only one calling. My close rate went from 8% to 28% and I stopped racing to the bottom on price.',
      stats: [
        { metric: 'Monthly Installs', before: '4-5', after: '11-13' },
        { metric: 'Avg. System Size', before: '6.2 kW', after: '8.8 kW' },
        { metric: 'Close Rate', before: '8%', after: '28%' },
        { metric: 'Profit Margin', before: '12%', after: '22%' }
      ]
    },
    'General Construction': {
      name: 'James Morrison',
      company: 'Morrison Builders',
      location: 'Austin, TX',
      before: 'Feast or famine pipeline, relying on word of mouth',
      after: 'Predictable project flow, ability to hire confidently',
      timeline: '8 months',
      testimonial: 'I was either swamped or panicking about where the next job would come from. Now I have a 3-month pipeline visibility. I hired two more crews because I finally have confidence in the work coming in.',
      stats: [
        { metric: 'Monthly Projects', before: '2-3', after: '5-7' },
        { metric: 'Avg. Project Size', before: '$35K', after: '$48K' },
        { metric: 'Pipeline Visibility', before: '1 month', after: '3+ months' },
        { metric: 'Team Size', before: '4', after: '10' }
      ]
    },
    'Landscaping': {
      name: 'Carlos Mendez',
      company: 'GreenScape Design',
      location: 'Denver, CO',
      before: 'Known for maintenance, struggling to sell design projects',
      after: 'Positioned as premium design-build, maintenance is upsell',
      timeline: '10 months',
      testimonial: 'I was stuck doing $300 monthly maintenance contracts. EliteLeads helped me reposition - now I lead with $15K+ design projects and maintenance is an add-on. Same hours, 4x the revenue.',
      stats: [
        { metric: 'Avg. Project Value', before: '$3,200', after: '$15,800' },
        { metric: 'Monthly Revenue', before: '$22K', after: '$88K' },
        { metric: 'Design Projects/Month', before: '1-2', after: '5-6' },
        { metric: 'Profit Margin', before: '18%', after: '35%' }
      ]
    }
  };

  const caseStudy = caseStudies[niche] || caseStudies['General Construction'];

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <div style="padding: 40px 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #1e293b; border-radius: 16px; overflow: hidden;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, ${config.color} 0%, #1e293b 100%); padding: 40px; text-align: center;">
        <div style="color: rgba(255,255,255,0.7); font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">Day 5 of 5 - Final Email</div>
        <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800;">📈 From ${caseStudy.before.split(',')[1].trim()} to ${caseStudy.after.split(',')[1].trim()}</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">Real Case Study + Special Offer Inside</p>
      </div>
      
      <!-- Intro -->
      <div style="padding: 30px;">
        <p style="color: #f8fafc; font-size: 16px; line-height: 1.7; margin: 0 0 16px 0;">
          Over the last 4 days, I've given you:
        </p>
        <ul style="color: #94a3b8; font-size: 15px; line-height: 1.8; margin: 0 0 20px 0; padding-left: 24px;">
          <li>A complete sales script tailored for ${niche.toLowerCase()}</li>
          <li>Objection handling for the 5 most common pushbacks</li>
          <li>Follow-up templates (emails, texts, voicemails)</li>
          <li>A lead qualifier checklist to stop wasting time</li>
        </ul>
        <p style="color: #f8fafc; font-size: 16px; line-height: 1.7; margin: 0;">
          Today, I want to show you what happens when you combine great sales skills with a steady stream of qualified leads.
        </p>
      </div>

      <!-- Case Study -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #0f172a; border-radius: 16px; overflow: hidden; border: 1px solid ${config.color}30;">
          <div style="background-color: ${config.color}20; padding: 20px; text-align: center;">
            <h2 style="color: ${config.color}; margin: 0 0 8px 0; font-size: 20px;">📊 Case Study</h2>
            <p style="color: #f8fafc; margin: 0; font-size: 18px; font-weight: bold;">${caseStudy.name} - ${caseStudy.company}</p>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 14px;">${caseStudy.location}</p>
          </div>
          
          <div style="padding: 24px;">
            <!-- Before/After -->
            <div style="display: flex; gap: 12px; margin-bottom: 24px;">
              <div style="flex: 1; background-color: #ef444415; border-radius: 12px; padding: 16px;">
                <p style="color: #ef4444; margin: 0 0 8px 0; font-size: 12px; font-weight: bold; text-transform: uppercase;">Before EliteLeads</p>
                <p style="color: #f8fafc; margin: 0; font-size: 14px; line-height: 1.6;">${caseStudy.before}</p>
              </div>
              <div style="flex: 1; background-color: #22c55e15; border-radius: 12px; padding: 16px;">
                <p style="color: #22c55e; margin: 0 0 8px 0; font-size: 12px; font-weight: bold; text-transform: uppercase;">After ${caseStudy.timeline}</p>
                <p style="color: #f8fafc; margin: 0; font-size: 14px; line-height: 1.6;">${caseStudy.after}</p>
              </div>
            </div>
            
            <!-- Stats -->
            <table style="width: 100%; border-collapse: separate; border-spacing: 0 8px; margin-bottom: 24px;">
              ${caseStudy.stats.map(stat => `
              <tr>
                <td style="background-color: #1e293b; padding: 12px 16px; border-radius: 8px 0 0 8px; color: #94a3b8; font-size: 14px;">${stat.metric}</td>
                <td style="background-color: #ef444420; padding: 12px 16px; text-align: center; color: #fca5a5; font-size: 14px;">${stat.before}</td>
                <td style="background-color: #1e293b; padding: 12px 16px; text-align: center; color: #94a3b8; font-size: 20px;">→</td>
                <td style="background-color: #22c55e20; padding: 12px 16px; border-radius: 0 8px 8px 0; text-align: center; color: #86efac; font-size: 14px; font-weight: bold;">${stat.after}</td>
              </tr>
              `).join('')}
            </table>
            
            <!-- Testimonial -->
            <div style="background-color: ${config.color}10; border-radius: 12px; padding: 20px; border-left: 4px solid ${config.color};">
              <p style="color: #f8fafc; margin: 0 0 12px 0; font-size: 15px; line-height: 1.7; font-style: italic;">"${caseStudy.testimonial}"</p>
              <p style="color: ${config.color}; margin: 0; font-size: 14px; font-weight: bold;">— ${caseStudy.name}, ${caseStudy.company}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Your Projection Reminder -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background-color: #22c55e15; border-radius: 12px; padding: 24px; border: 1px solid #22c55e30; text-align: center;">
          <p style="color: #94a3b8; margin: 0 0 8px 0; font-size: 14px;">Remember your ROI projection from Day 1?</p>
          <p style="color: #22c55e; margin: 0; font-size: 32px; font-weight: bold;">+${formatCurrency(calculatorData.increase * 12)}/year</p>
          <p style="color: #94a3b8; margin: 8px 0 0 0; font-size: 14px;">That's not a fantasy. It's what's possible with the right leads.</p>
        </div>
      </div>

      <!-- Special Offer -->
      <div style="padding: 0 30px 30px 30px;">
        <div style="background: linear-gradient(135deg, ${config.color}30 0%, #0f172a 100%); border-radius: 16px; padding: 32px; text-align: center; border: 2px solid ${config.color};">
          <p style="color: ${config.color}; margin: 0 0 8px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">🎁 Special Offer for Email Subscribers</p>
          <h2 style="color: #ffffff; margin: 0 0 16px 0; font-size: 24px;">Get Your First Week of Leads FREE</h2>
          <p style="color: #94a3b8; margin: 0 0 24px 0; font-size: 15px; line-height: 1.6;">
            Book a strategy call in the next 48 hours, and if we're a good fit, your first week of leads is on us. No risk, no commitment until you see results.
          </p>
          <a href="${CALENDLY_LINK}" style="display: inline-block; background-color: ${config.color}; color: #ffffff; text-decoration: none; padding: 18px 48px; border-radius: 8px; font-weight: bold; font-size: 18px;">Book Your Free Strategy Call →</a>
          <p style="color: #64748b; margin: 16px 0 0 0; font-size: 12px;">Offer expires 48 hours from now</p>
        </div>
      </div>

      <!-- What You Get -->
      <div style="padding: 0 30px 30px 30px;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0;">On the strategy call, we'll cover:</h3>
        <ul style="color: #f8fafc; margin: 0; padding-left: 24px; font-size: 15px; line-height: 2;">
          <li>Your current lead sources and what's working (or not)</li>
          <li>Your capacity and ideal customer profile</li>
          <li>Exactly how many leads we can generate for your area</li>
          <li>Transparent pricing - no hidden fees or gotchas</li>
          <li>Whether we're actually a good fit (sometimes we're not!)</li>
        </ul>
      </div>
      
      <!-- Closing -->
      <div style="padding: 0 30px 30px 30px;">
        <p style="color: #f8fafc; font-size: 15px; line-height: 1.7;">
          Thanks for reading this 5-day series. Even if you never become a customer, I hope these resources help you close more deals.
        </p>
        <p style="color: #94a3b8; font-size: 15px; line-height: 1.7; margin-top: 16px;">
          To your success,<br>
          <strong style="color: ${config.color};">Neiver Alvarez</strong><br>
          Founder, EliteLeads
        </p>
      </div>
      
      <!-- Footer -->
      <div style="padding: 30px; text-align: center; border-top: 1px solid #334155;">
        <p style="color: ${config.color}; font-weight: bold; margin: 0 0 8px 0;">EliteLeads</p>
        <p style="color: #64748b; font-size: 12px; margin: 0;">Premium Lead Generation for ${niche}</p>
        <p style="color: #475569; font-size: 11px; margin: 16px 0 0 0;">
          Questions? Reply to this email or call +1 (786) 987-6934
        </p>
      </div>
      
    </div>
  </div>
</body>
</html>
`;

  return {
    subject: `📈 [Day 5/5] From ${caseStudy.before.split(',')[1].trim()} to ${caseStudy.after.split(',')[1].trim()} - Your Special Offer Inside`,
    html
  };
};

export const EMAIL_SEQUENCE = {
  day1: generateDay1Email,
  day2: generateDay2Email,
  day3: generateDay3Email,
  day4: generateDay4Email,
  day5: generateDay5Email
};
