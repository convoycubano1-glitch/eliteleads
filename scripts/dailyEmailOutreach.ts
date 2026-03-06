// Daily Email Outreach Automation - AUTHORITY VERSION
// Intelligent email system with domain warmup protection
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';

// ES Module __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
  // API Keys (from environment variables)
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
  APIFY_API_KEY: process.env.APIFY_API_KEY || '',
  DATASET_ID: process.env.APIFY_DATASET_ID || '',
  
  // Email Settings
  FROM_EMAIL: 'RoofingLeads <info@roofingleads.space>',
  REPLY_TO: 'info@roofingleads.space',
  
  // Sender Info
  SENDER_NAME: 'Neiver',
  SENDER_WHATSAPP: '+1 786-543-2478',
  
  // Smart Sending Limits (Domain Warmup)
  WARMUP_SCHEDULE: [
    { day: 1, limit: 10 },   // Day 1-3: 10 emails
    { day: 4, limit: 20 },   // Day 4-7: 20 emails
    { day: 8, limit: 35 },   // Day 8-14: 35 emails
    { day: 15, limit: 50 },  // Day 15+: 50 emails
  ],
  
  // Rate Limiting
  MIN_DELAY_SECONDS: 30,    // Minimum delay between emails
  MAX_DELAY_SECONDS: 90,    // Maximum delay (randomized)
  BATCH_SIZE: 10,           // Emails per batch
  BATCH_PAUSE_MINUTES: 5,   // Pause between batches
};

// File paths
const DATA_DIR = path.join(__dirname, '..', 'data');
const SENT_EMAILS_FILE = path.join(DATA_DIR, 'sent-emails.json');
const STATS_FILE = path.join(DATA_DIR, 'email-stats.json');
const SEQUENCE_FILE = path.join(DATA_DIR, 'email-sequence.json');

// ============================================
// INTERFACES
// ============================================
interface BusinessContact {
  name: string;
  email: string;
  phone?: string;
  city?: string;
  state?: string;
  category?: string;
}

interface SentEmail {
  email: string;
  businessName: string;
  templateId: number;
  sentAt: string;
  resendId?: string;
}

interface EmailSequence {
  email: string;
  businessName: string;
  currentStep: number;
  lastSentAt: string;
  nextSendAt: string;
}

interface Stats {
  startDate: string;
  totalSent: number;
  totalFailed: number;
  dailyLogs: { date: string; sent: number; failed: number }[];
}

// ============================================
// EMAIL TEMPLATES - ULTRA PERSONAL SEQUENCE
// ============================================
// Email 1: Día 0 - Micro-pregunta (Ultra-corto, humano)
// Email 2: Día 4 - Value-first (Educativo, dar antes de pedir)
// Email 3: Día 9 - Case study (Social proof sutil)
// Email 4: Día 15 - La oportunidad (Directo pero no agresivo)
// Email 5: Día 22 - Breakup creativo (Memorable)
// ============================================

const TEMPLATES = [
  {
    id: 1,
    name: 'Micro-pregunta',
    subject: 'pregunta rápida',
    dayOffset: 0,
    html: (b: BusinessContact) => `
<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; padding: 20px; color: #333; font-size: 15px; line-height: 1.7;">
  <p>Hola,</p>
  
  <p>Vi ${b.name} en Google y me surgió una duda:</p>
  
  <p><strong>¿Cómo están manejando los leads que les llegan actualmente?</strong></p>
  
  <p>Solo curiosidad. Trabajo con contractors en ${b.city || 'la zona'} y siempre me interesa saber cómo lo hacen los demás.</p>
  
  <p>- ${CONFIG.SENDER_NAME}</p>
</div>`
  },
  {
    id: 2,
    name: 'Value-first',
    subject: 'algo que puede servirte',
    dayOffset: 4,
    html: (b: BusinessContact) => `
<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; padding: 20px; color: #333; font-size: 15px; line-height: 1.7;">
  <p>Hey,</p>
  
  <p>Te escribí hace unos días. No sé si lo viste.</p>
  
  <p>Quería compartirte algo que descubrí hablando con roofers este mes:</p>
  
  <p><strong>El 67% de los leads se pierden en las primeras 2 horas</strong> porque nadie los llama a tiempo.</p>
  
  <p>No es falta de leads. Es falta de velocidad.</p>
  
  <p>Un tip simple: si pueden responder en menos de 5 minutos (aunque sea un texto automático), la probabilidad de cerrar sube 4x.</p>
  
  <p>Es gratis y funciona. Solo quería compartirlo.</p>
  
  <p>Si algún día quieres hablar de cómo optimizar el proceso completo, avísame.</p>
  
  <p>- ${CONFIG.SENDER_NAME}<br>
  <span style="color: #888; font-size: 13px;">PD: No tienes que responder si no quieres. Solo pensé que te serviría.</span></p>
</div>`
  },
  {
    id: 3,
    name: 'Case Study',
    subject: 'esto le pasó a uno de ${b.city || "por allá"}',
    dayOffset: 9,
    html: (b: BusinessContact) => `
<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; padding: 20px; color: #333; font-size: 15px; line-height: 1.7;">
  <p>Hola de nuevo,</p>
  
  <p>Te cuento algo rápido que pasó la semana pasada.</p>
  
  <p>Un roofer de ${b.state || 'Florida'} me escribió frustrado. Gastaba $2,800/mes en Google Ads y cerraba 2-3 trabajos. Los números no cuadraban.</p>
  
  <p>Lo que encontramos:</p>
  <ul style="padding-left: 20px; margin: 16px 0;">
    <li>Tardaban 4+ horas en responder leads</li>
    <li>No había seguimiento después del primer contacto</li>
    <li>Los buenos leads se iban con la competencia</li>
  </ul>
  
  <p>Cambiamos solo eso. Sin más ads. Sin más gasto.</p>
  
  <p><strong>Resultado:</strong> 11 trabajos cerrados el mes siguiente. Mismo presupuesto.</p>
  
  <p>No es magia. Es sistema.</p>
  
  <p>Si ${b.name} está en una situación parecida, me encantaría mostrarte qué cambiaría.</p>
  
  <p>- ${CONFIG.SENDER_NAME}</p>
</div>`
  },
  {
    id: 4,
    name: 'La Oportunidad',
    subject: 'propuesta directa para ${b.name}',
    dayOffset: 15,
    html: (b: BusinessContact) => `
<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; padding: 20px; color: #333; font-size: 15px; line-height: 1.7;">
  <p>Hola,</p>
  
  <p>Voy a ser directo porque respeto tu tiempo.</p>
  
  <p>Ayudo a roofing companies a conseguir 15-30 trabajos adicionales al mes con un sistema que combina ads, seguimiento automatizado y calificación de leads.</p>
  
  <p><strong>Lo que ofrezco:</strong></p>
  <ul style="padding-left: 20px; margin: 16px 0;">
    <li>Solo leads exclusivos para ti (no compartidos)</li>
    <li>Pre-calificados antes de que te lleguen</li>
    <li>Sistema de respuesta en menos de 5 min</li>
  </ul>
  
  <p><strong>Lo que pido:</strong></p>
  <p>15 minutos para mostrarte cómo funcionaría específicamente para ${b.name}. Si no ves valor, te devuelvo tu tiempo.</p>
  
  <p>¿Te funciona esta semana?</p>
  
  <p>- ${CONFIG.SENDER_NAME}<br>
  <span style="color: #888; font-size: 13px;">WhatsApp: ${CONFIG.SENDER_WHATSAPP}</span></p>
</div>`
  },
  {
    id: 5,
    name: 'Breakup Creativo',
    subject: '¿borro tu contacto?',
    dayOffset: 22,
    html: (b: BusinessContact) => `
<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; padding: 20px; color: #333; font-size: 15px; line-height: 1.7;">
  <p>Hola,</p>
  
  <p>Este es mi último email.</p>
  
  <p>Te he escrito 4 veces sobre ayudar a ${b.name} a conseguir más trabajos. No he tenido respuesta, así que asumo una de estas:</p>
  
  <p style="margin-left: 20px;">
    <strong>A)</strong> No es el momento correcto<br>
    <strong>B)</strong> Ya tienen todo resuelto<br>
    <strong>C)</strong> Mis emails van directo al spam 😅
  </p>
  
  <p>Si es A, responde "después" y te escribo en 3 meses.</p>
  
  <p>Si es B, me alegro. Sigan así.</p>
  
  <p>Si es C... bueno, al menos este llegó.</p>
  
  <p>De cualquier forma, te deseo mucho éxito. El roofing es un negocio duro y los que sobreviven merecen respeto.</p>
  
  <p>Si algún día necesitas más leads, ya sabes dónde encontrarme.</p>
  
  <p>- ${CONFIG.SENDER_NAME}<br>
  <span style="color: #888; font-size: 13px;">WhatsApp: ${CONFIG.SENDER_WHATSAPP}</span></p>
  
  <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #999;">
    PD: Si conoces a otro contractor que sí esté buscando crecer, pásale mi contacto. Te lo agradecería.
  </p>
</div>`
  }
];

// ============================================
// DATA MANAGEMENT
// ============================================
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadJSON<T>(file: string, defaultValue: T): T {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf-8'));
    }
  } catch (e) {
    console.error(`Error loading ${file}:`, e);
  }
  return defaultValue;
}

function saveJSON(file: string, data: any) {
  ensureDataDir();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// ============================================
// APIFY DATA FETCHER
// ============================================
async function fetchContacts(limit: number = 200): Promise<BusinessContact[]> {
  console.log(`📊 Fetching contacts from Apify...`);
  
  const url = `https://api.apify.com/v2/datasets/${CONFIG.DATASET_ID}/items?token=${CONFIG.APIFY_API_KEY}&limit=${limit}&format=json`;
  
  const response = await axios.get(url);
  const items = response.data;
  
  const contacts: BusinessContact[] = items
    .map((item: any) => ({
      name: item.title || item.name || 'Business',
      email: item.email || (item.emails && item.emails[0]) || '',
      phone: item.phone || (item.phones && item.phones[0]) || '',
      city: item.city || '',
      state: item.state || 'Florida',
      category: item.categoryName || (item.categories && item.categories[0]) || 'Roofing Contractor'
    }))
    .filter((c: BusinessContact) => {
      if (!c.email || !c.email.includes('@')) return false;
      if (c.email.includes('example.com')) return false;
      if (c.email.includes('test@')) return false;
      return true;
    });
  
  console.log(`✅ Found ${contacts.length} contacts with valid emails\n`);
  return contacts;
}

// ============================================
// SMART SENDING LOGIC
// ============================================
function getDaysSinceStart(stats: Stats): number {
  if (!stats.startDate) return 1;
  const start = new Date(stats.startDate);
  const now = new Date();
  return Math.max(1, Math.ceil((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
}

function getTodayLimit(stats: Stats): number {
  const days = getDaysSinceStart(stats);
  
  for (let i = CONFIG.WARMUP_SCHEDULE.length - 1; i >= 0; i--) {
    if (days >= CONFIG.WARMUP_SCHEDULE[i].day) {
      return CONFIG.WARMUP_SCHEDULE[i].limit;
    }
  }
  return CONFIG.WARMUP_SCHEDULE[0].limit;
}

function randomDelay(): number {
  return Math.floor(
    Math.random() * (CONFIG.MAX_DELAY_SECONDS - CONFIG.MIN_DELAY_SECONDS) + CONFIG.MIN_DELAY_SECONDS
  ) * 1000;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============================================
// EMAIL SENDER
// ============================================
async function sendEmail(
  to: string,
  subject: string,
  html: string
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONFIG.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONFIG.FROM_EMAIL,
        to,
        subject,
        html,
        reply_to: CONFIG.REPLY_TO,
      }),
    });
    
    const result = await response.json();
    
    if (response.ok) {
      return { success: true, id: result.id };
    } else {
      return { success: false, error: JSON.stringify(result) };
    }
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// ============================================
// MAIN OUTREACH FUNCTION
// ============================================
async function runDailyOutreach() {
  console.log('═'.repeat(60));
  console.log('🚀 DAILY EMAIL OUTREACH - AUTHORITY SYSTEM');
  console.log('═'.repeat(60));
  console.log(`📅 Date: ${new Date().toLocaleDateString()}`);
  console.log(`⏰ Time: ${new Date().toLocaleTimeString()}\n`);
  
  // Load data
  const sentEmails: SentEmail[] = loadJSON(SENT_EMAILS_FILE, []);
  const sequences: EmailSequence[] = loadJSON(SEQUENCE_FILE, []);
  let stats: Stats = loadJSON(STATS_FILE, {
    startDate: new Date().toISOString(),
    totalSent: 0,
    totalFailed: 0,
    dailyLogs: []
  });
  
  // Set start date if first run
  if (!stats.startDate) {
    stats.startDate = new Date().toISOString();
  }
  
  const sentEmailSet = new Set(sentEmails.map(e => e.email.toLowerCase()));
  const sequenceMap = new Map(sequences.map(s => [s.email.toLowerCase(), s]));
  
  // Calculate limits
  const dayNumber = getDaysSinceStart(stats);
  const todayLimit = getTodayLimit(stats);
  
  console.log(`📈 WARMUP STATUS`);
  console.log(`   Day ${dayNumber} of warmup`);
  console.log(`   Today's limit: ${todayLimit} emails`);
  console.log(`   Total sent to date: ${stats.totalSent}\n`);
  
  // Fetch contacts
  const allContacts = await fetchContacts(500);
  
  // Separate: new contacts vs follow-ups
  const newContacts = allContacts.filter(c => !sentEmailSet.has(c.email.toLowerCase()));
  const followUps: { contact: BusinessContact; sequence: EmailSequence }[] = [];
  
  const now = new Date();
  for (const [email, seq] of sequenceMap) {
    const nextSend = new Date(seq.nextSendAt);
    if (nextSend <= now && seq.currentStep < TEMPLATES.length) {
      const contact = allContacts.find(c => c.email.toLowerCase() === email);
      if (contact) {
        followUps.push({ contact, sequence: seq });
      }
    }
  }
  
  console.log(`📋 QUEUE STATUS`);
  console.log(`   New contacts available: ${newContacts.length}`);
  console.log(`   Follow-ups due today: ${followUps.length}\n`);
  
  // Build send queue: prioritize follow-ups, then new contacts
  const sendQueue: { contact: BusinessContact; templateId: number; isFollowUp: boolean }[] = [];
  
  // Add follow-ups first
  for (const { contact, sequence } of followUps) {
    if (sendQueue.length >= todayLimit) break;
    sendQueue.push({
      contact,
      templateId: sequence.currentStep + 1,
      isFollowUp: true
    });
  }
  
  // Fill remaining with new contacts
  for (const contact of newContacts) {
    if (sendQueue.length >= todayLimit) break;
    sendQueue.push({
      contact,
      templateId: 1,
      isFollowUp: false
    });
  }
  
  console.log(`📤 SENDING ${sendQueue.length} EMAILS`);
  console.log('─'.repeat(60) + '\n');
  
  let sent = 0;
  let failed = 0;
  
  for (let i = 0; i < sendQueue.length; i++) {
    const { contact, templateId, isFollowUp } = sendQueue[i];
    const template = TEMPLATES.find(t => t.id === templateId) || TEMPLATES[0];
    
    // Batch pause
    if (i > 0 && i % CONFIG.BATCH_SIZE === 0) {
      console.log(`\n⏸️  Batch pause (${CONFIG.BATCH_PAUSE_MINUTES} min)...\n`);
      await sleep(CONFIG.BATCH_PAUSE_MINUTES * 60 * 1000);
    }
    
    const emailNum = `[${i + 1}/${sendQueue.length}]`;
    const type = isFollowUp ? '🔄 Follow-up' : '🆕 New';
    
    console.log(`${emailNum} ${type} → ${contact.name}`);
    console.log(`    📧 ${contact.email}`);
    console.log(`    📝 Template: ${template.name}`);
    
    const result = await sendEmail(
      contact.email,
      template.subject,
      template.html(contact)
    );
    
    if (result.success) {
      console.log(`    ✅ Sent! (ID: ${result.id?.substring(0, 8)}...)`);
      sent++;
      
      // Update sent emails
      sentEmails.push({
        email: contact.email,
        businessName: contact.name,
        templateId: template.id,
        sentAt: new Date().toISOString(),
        resendId: result.id
      });
      
      // Update sequence
      const existingSeq = sequenceMap.get(contact.email.toLowerCase());
      if (existingSeq) {
        existingSeq.currentStep = template.id;
        existingSeq.lastSentAt = new Date().toISOString();
        // Schedule next email based on template offset
        const nextTemplate = TEMPLATES.find(t => t.id === template.id + 1);
        if (nextTemplate) {
          const nextDate = new Date();
          nextDate.setDate(nextDate.getDate() + (nextTemplate.dayOffset - template.dayOffset));
          existingSeq.nextSendAt = nextDate.toISOString();
        }
      } else {
        // Create new sequence
        const nextTemplate = TEMPLATES.find(t => t.id === 2);
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + (nextTemplate?.dayOffset || 3));
        
        sequences.push({
          email: contact.email,
          businessName: contact.name,
          currentStep: 1,
          lastSentAt: new Date().toISOString(),
          nextSendAt: nextDate.toISOString()
        });
        sequenceMap.set(contact.email.toLowerCase(), sequences[sequences.length - 1]);
      }
    } else {
      console.log(`    ❌ Failed: ${result.error}`);
      failed++;
    }
    
    // Random delay between emails
    if (i < sendQueue.length - 1) {
      const delay = randomDelay();
      console.log(`    ⏱️  Waiting ${Math.round(delay / 1000)}s...\n`);
      await sleep(delay);
    }
  }
  
  // Update stats
  const today = new Date().toISOString().split('T')[0];
  const todayStats = stats.dailyLogs.find(d => d.date === today);
  if (todayStats) {
    todayStats.sent += sent;
    todayStats.failed += failed;
  } else {
    stats.dailyLogs.push({ date: today, sent, failed });
  }
  stats.totalSent += sent;
  stats.totalFailed += failed;
  
  // Save all data
  saveJSON(SENT_EMAILS_FILE, sentEmails);
  saveJSON(SEQUENCE_FILE, sequences);
  saveJSON(STATS_FILE, stats);
  
  // Final report
  console.log('\n' + '═'.repeat(60));
  console.log('📊 DAILY REPORT');
  console.log('═'.repeat(60));
  console.log(`✅ Emails sent: ${sent}`);
  console.log(`❌ Emails failed: ${failed}`);
  console.log(`📈 Total sent to date: ${stats.totalSent}`);
  console.log(`📅 Warmup day: ${dayNumber}`);
  console.log(`🎯 Tomorrow's limit: ${getTodayLimit({ ...stats, startDate: new Date(Date.now() - dayNumber * 24 * 60 * 60 * 1000).toISOString() })}`);
  console.log('═'.repeat(60) + '\n');
}

// Run
runDailyOutreach().catch(console.error);
