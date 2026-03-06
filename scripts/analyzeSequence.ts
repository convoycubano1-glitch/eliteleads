// AI Email Sequence Analyzer
// Analyzes email sequences for effectiveness and predicts response rates

import axios from 'axios';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

interface SequenceAnalysis {
  overallScore: number;
  emailScores: EmailScore[];
  strengths: string[];
  weaknesses: string[];
  predictedMetrics: PredictedMetrics;
  recommendations: string[];
  competitorComparison: string;
  psychologyInsights: string[];
}

interface EmailScore {
  email: number;
  subject: { score: number; feedback: string };
  body: { score: number; feedback: string };
  timing: { score: number; feedback: string };
  callToAction: { score: number; feedback: string };
  overallScore: number;
}

interface PredictedMetrics {
  openRate: string;
  replyRate: string;
  positiveReplyRate: string;
  meetingRate: string;
  unsubscribeRate: string;
}

async function analyzeSequence() {
  console.log('═'.repeat(70));
  console.log('🔬 AI SEQUENCE ANALYSIS - BRUTAL HONESTY MODE');
  console.log('═'.repeat(70));
  console.log('\nAnalyzing the 5-email sequence for a Roofing contractor lead...\n');

  const emailSequence = `
EMAIL 1 (Day 0) - THE CURIOSITY HOOK
Subject: quick question about miami
Body: noticed something about elite roofing solutions's lead flow that most miami roofers miss. could be leaving $10k+ on the table. want to see what I found?

EMAIL 2 (Day 4) - THE SPECIFIC PROOF
Subject: 18 jobs/month in 90 days
Body: last month: mike rodriguez at rodriguez roofing, tampa. before: 6 jobs/month, stressed. now: 18 jobs/month in 90 days. his text to me last week: "I was skeptical at first but these guys delivered. Best investment I made this year." you're in miami with similar potential. want the full breakdown?

EMAIL 3 (Day 9) - THE SPECIFIC GIFT
Subject: emergency roofing miami fix
Body: elite roofing solutions's google listing is missing 'emergency roofing miami' - easy fix, takes 5 min. noticed a competitor, Sunshine Roofers, is outranking you for 'roof repair miami'. Carlos from All Florida Roofing said "The leads are real people ready to buy. Not tire-kickers." i have the full miami market analysis showing all competitors. want it? just reply 'send it'.

- neiver

EMAIL 4 (Day 15) - THE IRRESISTIBLE GUARANTEE
Subject: 5 leads this month
Body: here's what I'm proposing for elite roofing solutions: 5 exclusive leads in miami this month. if you don't close at least 1, I'll send 5 more free. james wilson at wilson & sons roofing was skeptical - now says "finally stopped worrying about slow months." want in? reply "yes" or text me: (786) 543-2478. takes 30 seconds.

---
neiver alvarez
ceo, roofingleads
📞 (786) 987-6923 | 💬 whatsapp: (786) 543-2478
https://roofingleads.space/industries/roofing

EMAIL 5 (Day 22) - THE RESPECTFUL CLOSE
Subject: wishing you the best
Body: sounds like timing's not right for elite roofing solutions. totally get it. if things change and you're up for those 5 free leads, just reply "ready". hope miami treats you well and you have an amazing year.

---
neiver alvarez
ceo, roofingleads
📞 (786) 987-6923 | 💬 whatsapp: (786) 543-2478
https://roofingleads.space/industries/roofing
`;

  const analysisPrompt = `You are an expert cold email analyst and B2B sales psychologist. You've analyzed thousands of cold email campaigns and know exactly what works and what doesn't in the home services industry.

ANALYZE THIS EMAIL SEQUENCE with BRUTAL HONESTY. No sugarcoating.

${emailSequence}

CONTEXT:
- Target: Roofing contractors in Florida
- These are cold emails - they don't know who Neiver is
- Industry: Very competitive, contractors get LOTS of cold emails
- Goal: Get them on a call to sell lead generation services

ANALYZE EACH EMAIL FOR:
1. Subject line effectiveness (would they open it?)
2. First line hook (would they keep reading?)
3. Value proposition clarity
4. Psychological triggers used/missing
5. Call-to-action strength
6. Spam trigger risks
7. Trust signals

PREDICT REALISTIC METRICS (be pessimistic like real-world data):
- Open rate
- Reply rate  
- Positive reply rate
- Meeting booking rate
- Unsubscribe rate

IDENTIFY:
- What's working well
- What's NOT working (be harsh)
- What competitors do better
- Psychological mistakes
- Specific improvements needed

OUTPUT AS JSON:
{
  "overallScore": 0-100,
  "verdict": "one sentence summary",
  "emailAnalysis": [
    {
      "email": 1,
      "subjectScore": 0-100,
      "subjectFeedback": "specific feedback",
      "bodyScore": 0-100,
      "bodyFeedback": "specific feedback",
      "ctaScore": 0-100,
      "ctaFeedback": "specific feedback",
      "spamRisk": "low/medium/high",
      "wouldYouReply": "yes/no/maybe",
      "whyOrWhyNot": "honest reason"
    }
  ],
  "predictedMetrics": {
    "openRate": "X%",
    "replyRate": "X%",
    "positiveReplyRate": "X%",
    "meetingRate": "X%",
    "unsubscribeRate": "X%"
  },
  "strengths": ["list of what works"],
  "weaknesses": ["list of brutal honest problems"],
  "psychologyMistakes": ["specific psychological errors"],
  "competitors": "what better cold emailers do differently",
  "topRecommendations": ["specific actionable fixes ranked by impact"],
  "rewriteSuggestion": "rewrite of the weakest email to show improvement"
}`;

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: 'You are a cold email expert. Be brutally honest. Real cold email campaigns have 1-3% reply rates. Be realistic.' },
          { role: 'user', content: analysisPrompt }
        ],
        temperature: 0.7,
        max_tokens: 3000,
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const content = response.data.choices[0].message.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    
    if (!jsonMatch) {
      console.log('Raw response:', content);
      return;
    }

    const analysis = JSON.parse(jsonMatch[0]);

    // Display results
    console.log('─'.repeat(70));
    console.log(`\n🎯 OVERALL SCORE: ${analysis.overallScore}/100`);
    console.log(`\n📋 VERDICT: ${analysis.verdict}`);
    
    console.log('\n' + '═'.repeat(70));
    console.log('📊 PREDICTED METRICS (Realistic)');
    console.log('═'.repeat(70));
    const metrics = analysis.predictedMetrics;
    console.log(`   📬 Open Rate:          ${metrics.openRate}`);
    console.log(`   💬 Reply Rate:         ${metrics.replyRate}`);
    console.log(`   ✅ Positive Replies:   ${metrics.positiveReplyRate}`);
    console.log(`   📅 Meeting Rate:       ${metrics.meetingRate}`);
    console.log(`   🚫 Unsubscribe Rate:   ${metrics.unsubscribeRate}`);

    console.log('\n' + '═'.repeat(70));
    console.log('📧 EMAIL-BY-EMAIL ANALYSIS');
    console.log('═'.repeat(70));
    
    for (const email of analysis.emailAnalysis) {
      console.log(`\n📨 EMAIL ${email.email}`);
      console.log('─'.repeat(50));
      console.log(`   Subject Score:  ${email.subjectScore}/100 - ${email.subjectFeedback}`);
      console.log(`   Body Score:     ${email.bodyScore}/100 - ${email.bodyFeedback}`);
      console.log(`   CTA Score:      ${email.ctaScore}/100 - ${email.ctaFeedback}`);
      console.log(`   Spam Risk:      ${email.spamRisk}`);
      console.log(`   Would Reply?    ${email.wouldYouReply} - ${email.whyOrWhyNot}`);
    }

    console.log('\n' + '═'.repeat(70));
    console.log('✅ STRENGTHS');
    console.log('═'.repeat(70));
    analysis.strengths.forEach((s: string, i: number) => {
      console.log(`   ${i + 1}. ${s}`);
    });

    console.log('\n' + '═'.repeat(70));
    console.log('❌ WEAKNESSES (Brutal Honesty)');
    console.log('═'.repeat(70));
    analysis.weaknesses.forEach((w: string, i: number) => {
      console.log(`   ${i + 1}. ${w}`);
    });

    console.log('\n' + '═'.repeat(70));
    console.log('🧠 PSYCHOLOGY MISTAKES');
    console.log('═'.repeat(70));
    analysis.psychologyMistakes.forEach((m: string, i: number) => {
      console.log(`   ${i + 1}. ${m}`);
    });

    console.log('\n' + '═'.repeat(70));
    console.log('🏆 WHAT COMPETITORS DO BETTER');
    console.log('═'.repeat(70));
    console.log(`   ${analysis.competitors}`);

    console.log('\n' + '═'.repeat(70));
    console.log('🔧 TOP RECOMMENDATIONS');
    console.log('═'.repeat(70));
    analysis.topRecommendations.forEach((r: string, i: number) => {
      console.log(`   ${i + 1}. ${r}`);
    });

    console.log('\n' + '═'.repeat(70));
    console.log('✍️ REWRITE SUGGESTION');
    console.log('═'.repeat(70));
    console.log(analysis.rewriteSuggestion);

    console.log('\n' + '═'.repeat(70));
    console.log('📈 FINAL ASSESSMENT');
    console.log('═'.repeat(70));
    
    const score = analysis.overallScore;
    let grade = '';
    let emoji = '';
    
    if (score >= 90) { grade = 'A+'; emoji = '🏆'; }
    else if (score >= 80) { grade = 'A'; emoji = '⭐'; }
    else if (score >= 70) { grade = 'B'; emoji = '👍'; }
    else if (score >= 60) { grade = 'C'; emoji = '😐'; }
    else if (score >= 50) { grade = 'D'; emoji = '⚠️'; }
    else { grade = 'F'; emoji = '❌'; }

    console.log(`\n   ${emoji} GRADE: ${grade} (${score}/100)`);
    console.log(`\n   ${analysis.verdict}`);
    console.log('\n' + '═'.repeat(70));

  } catch (error: any) {
    console.error('Error:', error.response?.data || error.message);
  }
}

analyzeSequence();
