// Cold Email Templates - PERSONAL HUMAN SEQUENCE
// Diseñados para parecer escritos por una persona real
// Estructura: 5 emails en 22 días

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  dayOffset: number;
  purpose: string;
  tone: string;
  html: (data: TemplateData) => string;
  text: (data: TemplateData) => string;
}

export interface TemplateData {
  businessName: string;
  ownerName?: string;
  city?: string;
  state?: string;
  category?: string;
  website?: string;
  senderName: string;
  senderTitle: string;
  senderPhone: string;
  senderEmail: string;
  unsubscribeLink: string;
}

// Estilo minimalista - como un email real escrito a mano
const personalStyle = `
  font-family: Georgia, 'Times New Roman', serif;
  max-width: 580px;
  margin: 0 auto;
  padding: 20px;
  color: #333;
  font-size: 15px;
  line-height: 1.7;
`;

// ============================================
// EMAIL 1: DÍA 0 - MICRO-PREGUNTA
// Propósito: Solo abrir respuesta
// Tono: Ultra-corto, humano
// ============================================
export const template1_MicroPregunta: EmailTemplate = {
  id: 'micro-pregunta',
  name: 'Micro-pregunta',
  subject: 'pregunta rápida',
  dayOffset: 0,
  purpose: 'Solo abrir respuesta',
  tone: 'Ultra-corto, humano',
  html: (data) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
  <div style="${personalStyle}">
    <p>Hola,</p>
    
    <p>Vi ${data.businessName} en Google y me surgió una duda:</p>
    
    <p><strong>¿Cómo están manejando los leads que les llegan actualmente?</strong></p>
    
    <p>Solo curiosidad. Trabajo con ${data.category || 'contractors'} en ${data.city || 'la zona'} y siempre me interesa saber cómo lo hacen los demás.</p>
    
    <p>- ${data.senderName}</p>
    
    <p style="margin-top: 40px; font-size: 11px; color: #999;">
      <a href="${data.unsubscribeLink}" style="color: #999;">No más emails</a>
    </p>
  </div>
</body>
</html>
  `,
  text: (data) => `
Hola,

Vi ${data.businessName} en Google y me surgió una duda:

¿Cómo están manejando los leads que les llegan actualmente?

Solo curiosidad. Trabajo con ${data.category || 'contractors'} en ${data.city || 'la zona'} y siempre me interesa saber cómo lo hacen los demás.

- ${data.senderName}

---
No más emails: ${data.unsubscribeLink}
  `
};

// ============================================
// EMAIL 2: DÍA 4 - VALUE-FIRST
// Propósito: Dar antes de pedir
// Tono: Educativo
// ============================================
export const template2_ValueFirst: EmailTemplate = {
  id: 'value-first',
  name: 'Value-first',
  subject: 'algo que puede servirte',
  dayOffset: 4,
  purpose: 'Dar antes de pedir',
  tone: 'Educativo',
  html: (data) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
  <div style="${personalStyle}">
    <p>Hey,</p>
    
    <p>Te escribí hace unos días. No sé si lo viste.</p>
    
    <p>Quería compartirte algo que descubrí hablando con ${data.category || 'contractors'} este mes:</p>
    
    <p><strong>El 67% de los leads se pierden en las primeras 2 horas</strong> porque nadie los llama a tiempo.</p>
    
    <p>No es falta de leads. Es falta de velocidad.</p>
    
    <p>Un tip simple: si pueden responder en menos de 5 minutos (aunque sea un texto automático), la probabilidad de cerrar sube 4x.</p>
    
    <p>Es gratis y funciona. Solo quería compartirlo.</p>
    
    <p>Si algún día quieres hablar de cómo optimizar el proceso completo, avísame.</p>
    
    <p>- ${data.senderName}<br>
    <span style="color: #888; font-size: 13px;">PD: No tienes que responder si no quieres. Solo pensé que te serviría.</span></p>
    
    <p style="margin-top: 40px; font-size: 11px; color: #999;">
      <a href="${data.unsubscribeLink}" style="color: #999;">Dejar de recibir estos emails</a>
    </p>
  </div>
</body>
</html>
  `,
  text: (data) => `
Hey,

Te escribí hace unos días. No sé si lo viste.

Quería compartirte algo que descubrí hablando con ${data.category || 'contractors'} este mes:

El 67% de los leads se pierden en las primeras 2 horas porque nadie los llama a tiempo.

No es falta de leads. Es falta de velocidad.

Un tip simple: si pueden responder en menos de 5 minutos (aunque sea un texto automático), la probabilidad de cerrar sube 4x.

Es gratis y funciona. Solo quería compartirlo.

Si algún día quieres hablar de cómo optimizar el proceso completo, avísame.

- ${data.senderName}

PD: No tienes que responder si no quieres. Solo pensé que te serviría.

---
Dejar de recibir: ${data.unsubscribeLink}
  `
};

// ============================================
// EMAIL 3: DÍA 9 - CASE STUDY
// Propósito: Proof sin vender
// Tono: Social proof sutil
// ============================================
export const template3_CaseStudy: EmailTemplate = {
  id: 'case-study',
  name: 'Case Study',
  subject: 'esto le pasó a uno de {{city}}',
  dayOffset: 9,
  purpose: 'Proof sin vender',
  tone: 'Social proof sutil',
  html: (data) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
  <div style="${personalStyle}">
    <p>Hola de nuevo,</p>
    
    <p>Te cuento algo rápido que pasó la semana pasada.</p>
    
    <p>Un ${data.category || 'contractor'} de ${data.state || 'Florida'} me escribió frustrado. Gastaba $2,800/mes en Google Ads y cerraba 2-3 trabajos. Los números no cuadraban.</p>
    
    <p>Lo que encontramos:</p>
    <ul style="padding-left: 20px; margin: 16px 0;">
      <li>Tardaban 4+ horas en responder leads</li>
      <li>No había seguimiento después del primer contacto</li>
      <li>Los buenos leads se iban con la competencia</li>
    </ul>
    
    <p>Cambiamos solo eso. Sin más ads. Sin más gasto.</p>
    
    <p><strong>Resultado:</strong> 11 trabajos cerrados el mes siguiente. Mismo presupuesto.</p>
    
    <p>No es magia. Es sistema.</p>
    
    <p>Si ${data.businessName} está en una situación parecida, me encantaría mostrarte qué cambiaría.</p>
    
    <p>- ${data.senderName}</p>
    
    <p style="margin-top: 40px; font-size: 11px; color: #999;">
      <a href="${data.unsubscribeLink}" style="color: #999;">Cancelar suscripción</a>
    </p>
  </div>
</body>
</html>
  `,
  text: (data) => `
Hola de nuevo,

Te cuento algo rápido que pasó la semana pasada.

Un ${data.category || 'contractor'} de ${data.state || 'Florida'} me escribió frustrado. Gastaba $2,800/mes en Google Ads y cerraba 2-3 trabajos. Los números no cuadraban.

Lo que encontramos:
- Tardaban 4+ horas en responder leads
- No había seguimiento después del primer contacto
- Los buenos leads se iban con la competencia

Cambiamos solo eso. Sin más ads. Sin más gasto.

Resultado: 11 trabajos cerrados el mes siguiente. Mismo presupuesto.

No es magia. Es sistema.

Si ${data.businessName} está en una situación parecida, me encantaría mostrarte qué cambiaría.

- ${data.senderName}

---
Cancelar suscripción: ${data.unsubscribeLink}
  `
};

// ============================================
// EMAIL 4: DÍA 15 - LA OPORTUNIDAD
// Propósito: Primera mención directa
// Tono: Directo pero no agresivo
// ============================================
export const template4_LaOportunidad: EmailTemplate = {
  id: 'la-oportunidad',
  name: 'La Oportunidad',
  subject: 'propuesta directa para {{businessName}}',
  dayOffset: 15,
  purpose: 'Primera mención directa',
  tone: 'Directo pero no agresivo',
  html: (data) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
  <div style="${personalStyle}">
    <p>Hola,</p>
    
    <p>Voy a ser directo porque respeto tu tiempo.</p>
    
    <p>Ayudo a ${data.category || 'contractors'} a conseguir 15-30 trabajos adicionales al mes con un sistema que combina ads, seguimiento automatizado y calificación de leads.</p>
    
    <p><strong>Lo que ofrezco:</strong></p>
    <ul style="padding-left: 20px; margin: 16px 0;">
      <li>Solo leads exclusivos para ti (no compartidos)</li>
      <li>Pre-calificados antes de que te lleguen</li>
      <li>Sistema de respuesta en menos de 5 min</li>
    </ul>
    
    <p><strong>Lo que pido:</strong></p>
    <p>15 minutos para mostrarte cómo funcionaría específicamente para ${data.businessName}. Si no ves valor, te devuelvo tu tiempo.</p>
    
    <p>¿Te funciona esta semana?</p>
    
    <p>- ${data.senderName}<br>
    <span style="color: #888; font-size: 13px;">WhatsApp: ${data.senderPhone}</span></p>
    
    <p style="margin-top: 40px; font-size: 11px; color: #999;">
      <a href="${data.unsubscribeLink}" style="color: #999;">No me contacten más</a>
    </p>
  </div>
</body>
</html>
  `,
  text: (data) => `
Hola,

Voy a ser directo porque respeto tu tiempo.

Ayudo a ${data.category || 'contractors'} a conseguir 15-30 trabajos adicionales al mes con un sistema que combina ads, seguimiento automatizado y calificación de leads.

Lo que ofrezco:
- Solo leads exclusivos para ti (no compartidos)
- Pre-calificados antes de que te lleguen
- Sistema de respuesta en menos de 5 min

Lo que pido:
15 minutos para mostrarte cómo funcionaría específicamente para ${data.businessName}. Si no ves valor, te devuelvo tu tiempo.

¿Te funciona esta semana?

- ${data.senderName}
WhatsApp: ${data.senderPhone}

---
No contactar: ${data.unsubscribeLink}
  `
};

// ============================================
// EMAIL 5: DÍA 22 - BREAKUP CREATIVO
// Propósito: Cerrar con clase
// Tono: Memorable
// ============================================
export const template5_Breakup: EmailTemplate = {
  id: 'breakup',
  name: 'Breakup Creativo',
  subject: '¿borro tu contacto?',
  dayOffset: 22,
  purpose: 'Cerrar con clase',
  tone: 'Memorable',
  html: (data) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
  <div style="${personalStyle}">
    <p>Hola,</p>
    
    <p>Este es mi último email.</p>
    
    <p>Te he escrito 4 veces sobre ayudar a ${data.businessName} a conseguir más trabajos. No he tenido respuesta, así que asumo una de estas:</p>
    
    <p style="margin-left: 20px;">
      <strong>A)</strong> No es el momento correcto<br>
      <strong>B)</strong> Ya tienen todo resuelto<br>
      <strong>C)</strong> Mis emails van directo al spam 😅
    </p>
    
    <p>Si es A, responde "después" y te escribo en 3 meses.</p>
    
    <p>Si es B, me alegro. Sigan así.</p>
    
    <p>Si es C... bueno, al menos este llegó.</p>
    
    <p>De cualquier forma, te deseo mucho éxito. El ${data.category || 'negocio'} es duro y los que sobreviven merecen respeto.</p>
    
    <p>Si algún día necesitas más leads, ya sabes dónde encontrarme.</p>
    
    <p>- ${data.senderName}<br>
    <span style="color: #888; font-size: 13px;">WhatsApp: ${data.senderPhone}</span></p>
    
    <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 13px; color: #666;">
      PD: Si conoces a otro contractor que sí esté buscando crecer, pásale mi contacto. Te lo agradecería.
    </p>
    
    <p style="margin-top: 20px; font-size: 11px; color: #999;">
      <a href="${data.unsubscribeLink}" style="color: #999;">Eliminar de la lista</a>
    </p>
  </div>
</body>
</html>
  `,
  text: (data) => `
Hola,

Este es mi último email.

Te he escrito 4 veces sobre ayudar a ${data.businessName} a conseguir más trabajos. No he tenido respuesta, así que asumo una de estas:

A) No es el momento correcto
B) Ya tienen todo resuelto
C) Mis emails van directo al spam 😅

Si es A, responde "después" y te escribo en 3 meses.

Si es B, me alegro. Sigan así.

Si es C... bueno, al menos este llegó.

De cualquier forma, te deseo mucho éxito. El ${data.category || 'negocio'} es duro y los que sobreviven merecen respeto.

Si algún día necesitas más leads, ya sabes dónde encontrarme.

- ${data.senderName}
WhatsApp: ${data.senderPhone}

---
PD: Si conoces a otro contractor que sí esté buscando crecer, pásale mi contacto. Te lo agradecería.

Eliminar: ${data.unsubscribeLink}
  `
};

// ============================================
// EXPORTS
// ============================================
export const allTemplates: EmailTemplate[] = [
  template1_MicroPregunta,
  template2_ValueFirst,
  template3_CaseStudy,
  template4_LaOportunidad,
  template5_Breakup
];

// Secuencia de días: 0, 4, 9, 15, 22
export const SEQUENCE_SCHEDULE = [
  { email: 1, day: 0, purpose: 'Micro-pregunta - Solo abrir respuesta' },
  { email: 2, day: 4, purpose: 'Value-first - Dar antes de pedir' },
  { email: 3, day: 9, purpose: 'Case study - Proof sin vender' },
  { email: 4, day: 15, purpose: 'La oportunidad - Primera mención directa' },
  { email: 5, day: 22, purpose: 'Breakup creativo - Cerrar con clase' },
];

export function getTemplateById(id: string): EmailTemplate | undefined {
  return allTemplates.find(t => t.id === id);
}

export function getTemplateByStep(step: number): EmailTemplate | undefined {
  return allTemplates[step - 1];
}

export function processSubject(subject: string, data: TemplateData): string {
  return subject
    .replace(/\{\{businessName\}\}/g, data.businessName)
    .replace(/\{\{city\}\}/g, data.city || 'tu zona')
    .replace(/\{\{category\}\}/g, data.category || 'contractor')
    .replace(/\{\{state\}\}/g, data.state || 'Florida');
}

export default {
  allTemplates,
  SEQUENCE_SCHEDULE,
  getTemplateById,
  getTemplateByStep,
  processSubject,
  template1_MicroPregunta,
  template2_ValueFirst,
  template3_CaseStudy,
  template4_LaOportunidad,
  template5_Breakup
};
