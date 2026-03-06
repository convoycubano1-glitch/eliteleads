import React, { useState } from 'react';
import { saveToolLead } from '../services/toolLeadService';

interface QuizAnswer {
  questionId: string;
  answer: string;
  value: number;
}

interface PoolProfile {
  type: string;
  title: string;
  description: string;
  priceRange: { min: number; max: number };
  features: string[];
  emoji: string;
}

const QUIZ_QUESTIONS = [
  {
    id: 'purpose',
    question: '¿Cuál será el uso principal de tu piscina?',
    subtitle: 'Elige la opción que mejor describe tu estilo de vida',
    options: [
      { label: 'Ejercicio y natación', emoji: '🏊‍♂️', value: 1 },
      { label: 'Relax y descanso', emoji: '🧘', value: 2 },
      { label: 'Fiestas y reuniones', emoji: '🎉', value: 3 },
      { label: 'Diversión familiar', emoji: '👨‍👩‍👧‍👦', value: 4 },
    ],
  },
  {
    id: 'space',
    question: '¿Cuánto espacio tienes disponible?',
    subtitle: 'Medida aproximada del área para la piscina',
    options: [
      { label: 'Pequeño (menos de 300 sq ft)', emoji: '📐', value: 1 },
      { label: 'Mediano (300-600 sq ft)', emoji: '📏', value: 2 },
      { label: 'Grande (600-1000 sq ft)', emoji: '🏡', value: 3 },
      { label: 'Muy grande (más de 1000 sq ft)', emoji: '🏘️', value: 4 },
    ],
  },
  {
    id: 'design',
    question: '¿Qué estilo de diseño prefieres?',
    subtitle: 'El diseño perfecto para tu hogar',
    options: [
      { label: 'Moderno y minimalista', emoji: '🔲', value: 1 },
      { label: 'Natural y tropical', emoji: '🌴', value: 2 },
      { label: 'Clásico y elegante', emoji: '✨', value: 3 },
      { label: 'Resort/Lujo', emoji: '🏝️', value: 4 },
    ],
  },
  {
    id: 'features',
    question: '¿Qué extras te gustaría incluir?',
    subtitle: 'Selecciona las características que deseas',
    options: [
      { label: 'Solo la piscina básica', emoji: '💧', value: 1 },
      { label: 'Iluminación LED y cascada', emoji: '💡', value: 2 },
      { label: 'Spa/Jacuzzi integrado', emoji: '♨️', value: 3 },
      { label: 'Todo: spa, cascadas, área de bar', emoji: '🍹', value: 4 },
    ],
  },
  {
    id: 'budget',
    question: '¿Cuál es tu rango de presupuesto?',
    subtitle: 'Esto nos ayuda a darte recomendaciones precisas',
    options: [
      { label: 'Económico ($20k - $40k)', emoji: '💰', value: 1 },
      { label: 'Intermedio ($40k - $70k)', emoji: '💵', value: 2 },
      { label: 'Premium ($70k - $100k)', emoji: '💎', value: 3 },
      { label: 'Lujo ($100k+)', emoji: '👑', value: 4 },
    ],
  },
  {
    id: 'timeline',
    question: '¿Cuándo te gustaría empezar?',
    subtitle: 'Tu timeline ideal para el proyecto',
    options: [
      { label: 'Lo antes posible', emoji: '🚀', value: 4 },
      { label: 'En los próximos 3 meses', emoji: '📅', value: 3 },
      { label: 'En 3-6 meses', emoji: '🗓️', value: 2 },
      { label: 'Estoy investigando opciones', emoji: '🔍', value: 1 },
    ],
  },
];

const POOL_PROFILES: Record<string, PoolProfile> = {
  basic: {
    type: 'basic',
    title: 'Piscina Esencial',
    description: 'Una piscina funcional y atractiva que cumple con tus necesidades básicas de diversión y ejercicio.',
    priceRange: { min: 25000, max: 40000 },
    features: ['Piscina de vinilo o fibra de vidrio', 'Sistema de filtración eficiente', 'Escalera de entrada', 'Cubierta básica'],
    emoji: '🏊',
  },
  comfort: {
    type: 'comfort',
    title: 'Piscina Confort',
    description: 'El equilibrio perfecto entre funcionalidad y estilo. Ideal para familias que buscan calidad.',
    priceRange: { min: 40000, max: 70000 },
    features: ['Piscina de gunite o fibra de vidrio premium', 'Iluminación LED multicolor', 'Borde infinito o cascada pequeña', 'Sistema de sal', 'Deck de 300 sq ft'],
    emoji: '✨',
  },
  premium: {
    type: 'premium',
    title: 'Piscina Premium',
    description: 'Para quienes buscan una experiencia de resort en casa. Diseño impresionante y características de lujo.',
    priceRange: { min: 70000, max: 100000 },
    features: ['Piscina de gunite con acabado premium', 'Spa/Jacuzzi integrado', 'Sistema de cascadas', 'Iluminación de ambiente', 'Automatización inteligente', 'Deck de 500+ sq ft'],
    emoji: '💎',
  },
  luxury: {
    type: 'luxury',
    title: 'Oasis de Lujo',
    description: 'El máximo en diseño y lujo. Una obra maestra que transforma tu jardín en un verdadero resort.',
    priceRange: { min: 100000, max: 200000 },
    features: ['Diseño arquitectónico personalizado', 'Piscina infinity con spa', 'Gruta y cascadas naturales', 'Bar acuático', 'Cocina exterior completa', 'Automatización total', 'Deck y paisajismo premium'],
    emoji: '👑',
  },
};

const PoolQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [profile, setProfile] = useState<PoolProfile | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Contact form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (option: { label: string; emoji: string; value: number }) => {
    const newAnswers = [...answers, {
      questionId: QUIZ_QUESTIONS[currentQuestion].id,
      answer: option.label,
      value: option.value,
    }];
    setAnswers(newAnswers);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate results
      setIsAnalyzing(true);
      setTimeout(() => {
        const totalScore = newAnswers.reduce((sum, a) => sum + a.value, 0);
        const avgScore = totalScore / newAnswers.length;
        
        let profileType: string;
        if (avgScore <= 1.5) profileType = 'basic';
        else if (avgScore <= 2.5) profileType = 'comfort';
        else if (avgScore <= 3.5) profileType = 'premium';
        else profileType = 'luxury';
        
        setProfile(POOL_PROFILES[profileType]);
        setIsAnalyzing(false);
        setShowResults(true);
      }, 2000);
    }
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone) return;
    setIsSubmitting(true);
    
    try {
      const answersSummary = answers.reduce((acc, a) => {
        acc[a.questionId] = a.answer;
        return acc;
      }, {} as Record<string, string>);

      await saveToolLead({
        name,
        email,
        phone,
        toolType: 'pool_quiz' as any,
        toolName: 'Pool Dream Quiz',
        quizAnswers: answersSummary,
        recommendedProfile: profile?.type || 'unknown',
        profileTitle: profile?.title || '',
        estimatedBudget: profile?.priceRange || { min: 0, max: 0 },
        features: profile?.features || [],
      } as any).then(result => {
        console.log('📋 Pool Quiz lead result:', {
          trackingId: result.trackingId,
          emailSent: result.emailSent,
          success: result.success
        });
        if (!result.emailSent) {
          console.warn('⚠️ Email was not sent for Pool Quiz lead');
        }
      });
      
      setSubmitted(true);
    } catch (error) {
      console.error('❌ Error saving Pool Quiz lead:', error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setProfile(null);
    setShowContactForm(false);
    setSubmitted(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
          <span>🌊</span>
          <span>Quiz Interactivo</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          ¿Cuánto Cuesta la Piscina de Tus Sueños?
        </h2>
        <p className="text-slate-400 text-lg">
          Responde 6 preguntas rápidas y descubre tu piscina ideal.
        </p>
      </div>

      {/* Analyzing Animation */}
      {isAnalyzing && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-12 border border-slate-700 text-center">
          <div className="w-20 h-20 mx-auto mb-6 relative">
            <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-4xl">🏊</div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Analizando tus respuestas...</h3>
          <p className="text-slate-400">Creando tu perfil de piscina personalizado</p>
        </div>
      )}

      {/* Quiz Questions */}
      {!showResults && !isAnalyzing && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Pregunta {currentQuestion + 1} de {QUIZ_QUESTIONS.length}</span>
              <span>{Math.round((currentQuestion / QUIZ_QUESTIONS.length) * 100)}% completado</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                style={{ width: `${(currentQuestion / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              {QUIZ_QUESTIONS[currentQuestion].question}
            </h3>
            <p className="text-slate-400">
              {QUIZ_QUESTIONS[currentQuestion].subtitle}
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {QUIZ_QUESTIONS[currentQuestion].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="p-5 rounded-xl border-2 border-slate-700 hover:border-cyan-500 bg-slate-900/50 hover:bg-cyan-500/10 transition-all text-left group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl group-hover:scale-110 transition-transform">{option.emoji}</span>
                  <span className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                    {option.label}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Back Button */}
          {currentQuestion > 0 && (
            <button
              onClick={() => {
                setCurrentQuestion(currentQuestion - 1);
                setAnswers(answers.slice(0, -1));
              }}
              className="mt-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
            >
              ← Pregunta anterior
            </button>
          )}
        </div>
      )}

      {/* Results */}
      {showResults && profile && !showContactForm && (
        <div className="space-y-6">
          {/* Profile Card */}
          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl p-8 border border-cyan-500/30 text-center">
            <div className="text-7xl mb-4">{profile.emoji}</div>
            <h3 className="text-3xl font-bold text-white mb-2">{profile.title}</h3>
            <p className="text-slate-300 text-lg mb-6">{profile.description}</p>
            
            <div className="inline-block bg-slate-900/50 rounded-xl px-6 py-4">
              <p className="text-slate-400 text-sm">Inversión Estimada</p>
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {formatCurrency(profile.priceRange.min)} - {formatCurrency(profile.priceRange.max)}
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span>✨</span> Lo que incluye tu perfil
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-300">
                  <span className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 text-sm">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30">
            <h4 className="text-xl font-semibold text-white mb-2">
              🎯 ¿Quieres recibir cotizaciones reales?
            </h4>
            <p className="text-slate-400 mb-4">
              Conectamos con constructores de piscinas certificados en tu área para darte precios exactos.
            </p>
            <button
              onClick={() => setShowContactForm(true)}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all"
            >
              Obtener Cotizaciones Gratis →
            </button>
          </div>

          <button
            onClick={restartQuiz}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ← Volver a hacer el quiz
          </button>
        </div>
      )}

      {/* Contact Form */}
      {showContactForm && !submitted && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 md:p-8 border border-slate-700">
          <div className="text-center mb-6">
            <div className="text-5xl mb-4">{profile?.emoji}</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Recibe Cotizaciones para tu {profile?.title}
            </h3>
            <p className="text-slate-400">
              Constructores certificados te contactarán en menos de 24 horas.
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre completo *"
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu correo electrónico *"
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
            onClick={handleSubmit}
            disabled={!name || !email || !phone || isSubmitting}
            className="w-full mt-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Mi Solicitud →'}
          </button>

          <div className="text-xs text-slate-500 text-center mt-4 space-y-1">
            <p>
              Al enviar, aceptas nuestros{' '}
              <a href="/terms-of-service" target="_blank" className="text-cyan-500 hover:underline">Términos</a>
              {' '}y{' '}
              <a href="/privacy-policy" target="_blank" className="text-cyan-500 hover:underline">Política de Privacidad</a>.
            </p>
            <p className="text-slate-600 italic">
              ⚠️ Los estimados son aproximados. El costo final depende de las condiciones del sitio.
            </p>
          </div>

          <button
            onClick={() => setShowContactForm(false)}
            className="w-full mt-4 text-slate-400 hover:text-white transition-colors"
          >
            ← Volver a los resultados
          </button>
        </div>
      )}

      {/* Success */}
      {submitted && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold text-white mb-2">¡Solicitud Enviada!</h3>
          <p className="text-slate-300 mb-4">
            Constructores de piscinas en tu área te contactarán pronto con cotizaciones personalizadas para tu {profile?.title}.
          </p>
          <button
            onClick={restartQuiz}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Hacer otro quiz →
          </button>
        </div>
      )}

      {/* Trust Badges */}
      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-xs text-slate-400">Constructores Certificados</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">🔒</div>
          <div className="text-xs text-slate-400">Sin Compromiso</div>
        </div>
        <div className="bg-slate-800/30 rounded-xl p-4">
          <div className="text-2xl mb-1">💬</div>
          <div className="text-xs text-slate-400">Soporte 24/7</div>
        </div>
      </div>
    </div>
  );
};

export default PoolQuiz;
