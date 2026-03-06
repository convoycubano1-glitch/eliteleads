import React, { useState } from 'react';
import { saveToolLead } from '../services/toolLeadService';

interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  tips: string[];
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'permits',
    category: 'Legal',
    title: 'Permisos y Regulaciones',
    description: 'Verifica los permisos necesarios y regulaciones locales antes de comenzar.',
    icon: '📋',
    tips: [
      'Contacta al departamento de construcción de tu ciudad',
      'Verifica las restricciones de zonificación',
      'Pregunta sobre requisitos de cercas y barreras de seguridad',
      'Confirma los setbacks (distancias mínimas) requeridos',
    ],
  },
  {
    id: 'utilities',
    category: 'Infraestructura',
    title: 'Servicios Subterráneos',
    description: 'Identifica la ubicación de cables, tuberías y servicios antes de excavar.',
    icon: '⚡',
    tips: [
      'Llama al servicio 811 para marcar utilities',
      'Revisa si hay líneas de gas, agua o electricidad',
      'Verifica el sistema de drenaje existente',
      'Considera la ubicación del panel eléctrico',
    ],
  },
  {
    id: 'soil',
    category: 'Terreno',
    title: 'Condiciones del Suelo',
    description: 'Evalúa el tipo de suelo y condiciones del terreno.',
    icon: '🏔️',
    tips: [
      'Considera hacer un estudio de suelo',
      'Identifica el nivel freático',
      'Revisa si hay rocas o problemas de drenaje',
      'Evalúa la pendiente del terreno',
    ],
  },
  {
    id: 'access',
    category: 'Logística',
    title: 'Acceso para Construcción',
    description: 'Asegura que el equipo de construcción pueda acceder al área.',
    icon: '🚜',
    tips: [
      'Mide el ancho de puertas y pasillos (mínimo 8-10 ft)',
      'Verifica si hay obstrucciones como árboles',
      'Considera la necesidad de grúas para piscinas prefabricadas',
      'Planea dónde almacenar materiales',
    ],
  },
  {
    id: 'budget',
    category: 'Finanzas',
    title: 'Presupuesto Realista',
    description: 'Define un presupuesto que incluya todos los costos ocultos.',
    icon: '💰',
    tips: [
      'Incluye un 10-15% extra para imprevistos',
      'Considera costos de paisajismo y deck',
      'Pregunta sobre costos de mantenimiento anual',
      'Investiga opciones de financiamiento',
    ],
  },
  {
    id: 'contractors',
    category: 'Contratistas',
    title: 'Selección del Constructor',
    description: 'Elige un constructor confiable y experimentado.',
    icon: '👷',
    tips: [
      'Obtén mínimo 3 cotizaciones por escrito',
      'Verifica licencias y seguros',
      'Revisa reseñas y proyectos anteriores',
      'Pide referencias de clientes anteriores',
    ],
  },
  {
    id: 'design',
    category: 'Diseño',
    title: 'Diseño y Ubicación',
    description: 'Planifica el diseño ideal para tu espacio y necesidades.',
    icon: '🎨',
    tips: [
      'Considera la exposición al sol durante el día',
      'Piensa en la vista desde tu casa',
      'Planea el área de deck y entretenimiento',
      'Considera la privacidad de los vecinos',
    ],
  },
  {
    id: 'equipment',
    category: 'Equipamiento',
    title: 'Equipos y Sistemas',
    description: 'Elige los sistemas de filtración, calefacción y automatización.',
    icon: '⚙️',
    tips: [
      'Compara sistemas de cloro vs sal',
      'Evalúa opciones de calefacción (solar, gas, eléctrica)',
      'Considera sistemas de automatización smart',
      'Pregunta sobre la eficiencia energética',
    ],
  },
  {
    id: 'safety',
    category: 'Seguridad',
    title: 'Seguridad y Seguros',
    description: 'Implementa medidas de seguridad y actualiza tus seguros.',
    icon: '🛡️',
    tips: [
      'Instala una cerca perimetral con puerta auto-cerrable',
      'Considera una alarma de piscina',
      'Actualiza tu seguro de hogar',
      'Planea cubiertas de seguridad para cuando no esté en uso',
    ],
  },
  {
    id: 'timeline',
    category: 'Planificación',
    title: 'Timeline del Proyecto',
    description: 'Establece expectativas realistas sobre tiempos de construcción.',
    icon: '📅',
    tips: [
      'Las piscinas de vinilo toman 4-6 semanas',
      'Las de fibra de vidrio 3-4 semanas',
      'Las de gunite/concreto 8-12 semanas',
      'Considera la temporada (primavera es mejor)',
    ],
  },
];

const PoolChecklist: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [showDownloadForm, setShowDownloadForm] = useState(false);
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleItem = (itemId: string) => {
    setCheckedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const progress = Math.round((checkedItems.length / CHECKLIST_ITEMS.length) * 100);

  const handleDownload = async () => {
    if (!name || !email || !phone) return;
    setIsSubmitting(true);
    
    try {
      await saveToolLead({
        name,
        email,
        phone,
        toolType: 'pool_checklist' as any,
        toolName: 'Pool Construction Checklist',
        checklistProgress: progress,
        completedItems: checkedItems.map(id => 
          CHECKLIST_ITEMS.find(item => item.id === id)?.title || id
        ),
        pendingItems: CHECKLIST_ITEMS
          .filter(item => !checkedItems.includes(item.id))
          .map(item => item.title),
      } as any).then(result => {
        console.log('📋 Pool Checklist lead result:', {
          trackingId: result.trackingId,
          emailSent: result.emailSent,
          success: result.success
        });
        if (!result.emailSent) {
          console.warn('⚠️ Email was not sent for Pool Checklist lead');
        }
      });
      
      setSubmitted(true);
      
      // Generate PDF-like content for download
      setTimeout(() => {
        const content = generateChecklistContent();
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'pool-construction-checklist.html';
        a.click();
        URL.revokeObjectURL(url);
      }, 500);
    } catch (error) {
      console.error('❌ Error saving Pool Checklist lead:', error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateChecklistContent = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Pool Construction Checklist - 10 Things to Check Before Building</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    h1 { color: #0891b2; }
    .item { border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 15px; }
    .item-header { display: flex; align-items: center; gap: 10px; }
    .checkbox { width: 20px; height: 20px; }
    .category { background: #0891b2; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
    .tips { margin-top: 10px; padding-left: 20px; }
    .tips li { margin-bottom: 5px; color: #64748b; }
    .footer { margin-top: 30px; text-align: center; color: #64748b; }
  </style>
</head>
<body>
  <h1>🏊 10 Cosas Que Debes Revisar Antes de Construir Tu Piscina</h1>
  <p>Prepared for: ${name}</p>
  <p>Progress: ${progress}% complete</p>
  
  ${CHECKLIST_ITEMS.map(item => `
    <div class="item">
      <div class="item-header">
        <input type="checkbox" class="checkbox" ${checkedItems.includes(item.id) ? 'checked' : ''}>
        <span class="category">${item.category}</span>
        <strong>${item.icon} ${item.title}</strong>
      </div>
      <p>${item.description}</p>
      <ul class="tips">
        ${item.tips.map(tip => `<li>${tip}</li>`).join('')}
      </ul>
    </div>
  `).join('')}
  
  <div class="footer">
    <p>Generated by EliteLeads Pool Tools</p>
    <p>For personalized quotes, visit our website</p>
  </div>
</body>
</html>
    `;
  };

  const groupedItems = CHECKLIST_ITEMS.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
          <span>✅</span>
          <span>Checklist Gratuita</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          10 Cosas Que Debes Revisar Antes de Construir
        </h2>
        <p className="text-slate-400 text-lg">
          Evita errores costosos con esta guía completa de preparación.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
              progress === 100 ? 'bg-green-500 text-white' : 'bg-cyan-500/20 text-cyan-400'
            }`}>
              {progress === 100 ? '🎉' : `${Math.round(progress)}%`}
            </div>
            <div>
              <div className="text-white font-semibold">Tu Progreso</div>
              <div className="text-slate-400 text-sm">{checkedItems.length} de {CHECKLIST_ITEMS.length} completados</div>
            </div>
          </div>
          <button
            onClick={() => setShowDownloadForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all flex items-center gap-2"
          >
            <span>📥</span> Descargar PDF
          </button>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              progress === 100 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                : 'bg-gradient-to-r from-cyan-500 to-blue-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-4">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-lg font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
              {category}
            </h3>
            {items.map((item) => (
              <div 
                key={item.id}
                className={`bg-slate-800/50 backdrop-blur rounded-xl border transition-all mb-3 ${
                  checkedItems.includes(item.id) 
                    ? 'border-green-500/50 bg-green-500/5' 
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <div 
                  className="p-4 flex items-start gap-4 cursor-pointer"
                  onClick={() => toggleExpanded(item.id)}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleItem(item.id); }}
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-1 transition-all ${
                      checkedItems.includes(item.id)
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-slate-600 hover:border-cyan-500'
                    }`}
                  >
                    {checkedItems.includes(item.id) && '✓'}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-2xl">{item.icon}</span>
                      <span className={`font-semibold ${
                        checkedItems.includes(item.id) ? 'text-green-400' : 'text-white'
                      }`}>
                        {item.title}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                  
                  <button className="text-slate-400 hover:text-white transition-colors">
                    {expandedItems.includes(item.id) ? '▲' : '▼'}
                  </button>
                </div>
                
                {expandedItems.includes(item.id) && (
                  <div className="px-4 pb-4 pt-0 border-t border-slate-700/50">
                    <h5 className="text-sm font-medium text-cyan-400 mb-2 mt-3">💡 Consejos:</h5>
                    <ul className="space-y-2">
                      {item.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="text-cyan-500 mt-0.5">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Download Modal */}
      {showDownloadForm && !submitted && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-6 md:p-8 max-w-md w-full border border-slate-700">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">📥</div>
              <h3 className="text-2xl font-bold text-white mb-2">Descarga tu Checklist</h3>
              <p className="text-slate-400">
                Ingresa tus datos para recibir la checklist completa en PDF.
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre *"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu email *"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Tu teléfono *"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
              />
            </div>

            <button
              onClick={handleDownload}
              disabled={!name || !email || !phone || isSubmitting}
              className="w-full mt-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting ? 'Preparando...' : 'Descargar Checklist Gratis →'}
            </button>

            <div className="text-xs text-slate-500 text-center mt-4">
              Al descargar, aceptas recibir información sobre construcción de piscinas.
            </div>

            <button
              onClick={() => setShowDownloadForm(false)}
              className="w-full mt-4 text-slate-400 hover:text-white transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {submitted && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-6 md:p-8 max-w-md w-full border border-green-500/30">
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-white mb-2">¡Descarga Iniciada!</h3>
              <p className="text-slate-300 mb-4">
                Tu checklist se está descargando. También te enviaremos una copia por email.
              </p>
              <p className="text-slate-400 text-sm mb-6">
                Un especialista te contactará para ayudarte con tu proyecto de piscina.
              </p>
              <button
                onClick={() => { setShowDownloadForm(false); setSubmitted(false); }}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all"
              >
                Continuar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Card */}
      <div className="mt-8 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="text-5xl">🏊</div>
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-xl font-semibold text-white mb-2">
              ¿Listo para el siguiente paso?
            </h4>
            <p className="text-slate-400">
              Conecta con constructores certificados y recibe cotizaciones gratuitas.
            </p>
          </div>
          <a
            href="/tools/pool-cost-calculator"
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all whitespace-nowrap"
          >
            Calcular Mi Piscina →
          </a>
        </div>
      </div>
    </div>
  );
};

export default PoolChecklist;
