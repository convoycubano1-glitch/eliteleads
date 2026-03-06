import React, { useState } from 'react';
import { Trees, ArrowLeft, CheckCircle, Leaf } from 'lucide-react';

interface QuizAnswer {
  questionId: string;
  answerId: string;
}

interface FormData {
  answers: QuizAnswer[];
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface QuizResult {
  score: number;
  style: string;
  title: string;
  description: string;
  recommendations: string[];
  budgetRange: string;
}

interface LandscapingQuizProps {
  onComplete?: (data: FormData & { result: QuizResult }) => void;
}

const QUESTIONS = [
  {
    id: 'main_goal',
    question: 'What\'s your main goal for your outdoor space?',
    icon: '🎯',
    options: [
      { id: 'entertain', label: 'Entertaining guests', style: 'luxury', budget: 3 },
      { id: 'relax', label: 'Personal relaxation', style: 'zen', budget: 2 },
      { id: 'family', label: 'Family activities', style: 'functional', budget: 2 },
      { id: 'curb_appeal', label: 'Boost curb appeal', style: 'classic', budget: 2 },
    ],
  },
  {
    id: 'maintenance',
    question: 'How much maintenance are you willing to do?',
    icon: '🌱',
    options: [
      { id: 'none', label: 'Minimal - I want it easy', style: 'modern', budget: 3 },
      { id: 'some', label: 'Moderate - A few hours/month', style: 'balanced', budget: 2 },
      { id: 'enjoy', label: 'I enjoy gardening', style: 'garden', budget: 1 },
      { id: 'hire', label: 'I\'ll hire maintenance', style: 'luxury', budget: 3 },
    ],
  },
  {
    id: 'features',
    question: 'Which features interest you most?',
    icon: '✨',
    options: [
      { id: 'patio', label: 'Patio/Outdoor living', style: 'luxury', budget: 3 },
      { id: 'plants', label: 'Beautiful plantings', style: 'garden', budget: 2 },
      { id: 'fire', label: 'Fire pit/Outdoor fireplace', style: 'cozy', budget: 2 },
      { id: 'water', label: 'Water feature/Pool', style: 'luxury', budget: 3 },
    ],
  },
  {
    id: 'style_pref',
    question: 'What style speaks to you?',
    icon: '🎨',
    options: [
      { id: 'modern', label: 'Modern & Clean', style: 'modern', budget: 3 },
      { id: 'natural', label: 'Natural & Organic', style: 'natural', budget: 2 },
      { id: 'traditional', label: 'Traditional & Classic', style: 'classic', budget: 2 },
      { id: 'tropical', label: 'Tropical Paradise', style: 'tropical', budget: 2 },
    ],
  },
  {
    id: 'space_size',
    question: 'How would you describe your outdoor space?',
    icon: '📐',
    options: [
      { id: 'small', label: 'Cozy (under 1,000 sq ft)', style: 'compact', budget: 1 },
      { id: 'medium', label: 'Medium (1,000-3,000 sq ft)', style: 'balanced', budget: 2 },
      { id: 'large', label: 'Large (3,000-5,000 sq ft)', style: 'expansive', budget: 3 },
      { id: 'estate', label: 'Estate (5,000+ sq ft)', style: 'luxury', budget: 4 },
    ],
  },
  {
    id: 'timeline',
    question: 'When are you looking to start?',
    icon: '📅',
    options: [
      { id: 'now', label: 'Ready to start now', style: 'urgent', budget: 3 },
      { id: 'soon', label: 'Within 1-2 months', style: 'planning', budget: 2 },
      { id: 'season', label: 'This season', style: 'seasonal', budget: 2 },
      { id: 'next_year', label: 'Planning for next year', style: 'future', budget: 1 },
    ],
  },
];

const STYLE_DESCRIPTIONS: Record<string, { title: string; description: string; recommendations: string[] }> = {
  luxury: {
    title: '🌟 Luxury Outdoor Living',
    description: 'You appreciate premium materials and high-end features. Your ideal outdoor space is an extension of your home with all the amenities for entertaining.',
    recommendations: ['Custom paver patio', 'Outdoor kitchen with grill island', 'Professional landscape lighting', 'Premium plantings with irrigation'],
  },
  modern: {
    title: '🔲 Modern Minimalist',
    description: 'Clean lines and low maintenance appeal to you. You want a sophisticated space that looks great with minimal upkeep.',
    recommendations: ['Architectural concrete or large-format pavers', 'Ornamental grasses and succulents', 'Smart irrigation system', 'Contemporary planters'],
  },
  garden: {
    title: '🌸 Garden Paradise',
    description: 'You love the beauty of nature and enjoy hands-on gardening. Your perfect space is filled with color and life.',
    recommendations: ['Perennial garden beds', 'Flowering shrubs and trees', 'Garden pathways', 'Potting station or greenhouse'],
  },
  natural: {
    title: '🍃 Natural Retreat',
    description: 'You want your outdoor space to feel like an escape into nature. Organic shapes and native plants create your sanctuary.',
    recommendations: ['Native plant landscaping', 'Natural stone features', 'Rain garden or bioswale', 'Wildlife-friendly plantings'],
  },
  classic: {
    title: '🏛️ Timeless Classic',
    description: 'Traditional elegance never goes out of style. You appreciate symmetry, structure, and proven design principles.',
    recommendations: ['Brick or flagstone patio', 'Formal hedge borders', 'Classic lawn areas', 'Foundation plantings'],
  },
  functional: {
    title: '👨‍👩‍👧‍👦 Family-Friendly Fun',
    description: 'Your outdoor space is for making memories. Durability and function matter as much as beauty.',
    recommendations: ['Durable turf or play area', 'Covered patio for shade', 'Built-in seating', 'Low-maintenance plantings'],
  },
};

export const LandscapingQuiz: React.FC<LandscapingQuizProps> = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    answers: [],
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [result, setResult] = useState<QuizResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateResult = (quizAnswers: QuizAnswer[]): QuizResult => {
    const styleCount: Record<string, number> = {};
    let totalBudget = 0;
    
    quizAnswers.forEach(answer => {
      const question = QUESTIONS.find(q => q.id === answer.questionId);
      const option = question?.options.find(o => o.id === answer.answerId);
      if (option) {
        styleCount[option.style] = (styleCount[option.style] || 0) + 1;
        totalBudget += option.budget;
      }
    });

    // Find dominant style
    const dominantStyle = Object.entries(styleCount).reduce(
      (a, b) => (b[1] > a[1] ? b : a),
      ['classic', 0]
    )[0];

    const avgBudget = totalBudget / QUESTIONS.length;
    const budgetRange = avgBudget >= 2.5 ? '$15,000 - $50,000+' :
                       avgBudget >= 1.5 ? '$8,000 - $20,000' : '$5,000 - $12,000';

    const styleInfo = STYLE_DESCRIPTIONS[dominantStyle] || STYLE_DESCRIPTIONS.classic;

    return {
      score: Math.round((totalBudget / (QUESTIONS.length * 4)) * 100),
      style: dominantStyle,
      title: styleInfo.title,
      description: styleInfo.description,
      recommendations: styleInfo.recommendations,
      budgetRange,
    };
  };

  const handleAnswer = (answerId: string) => {
    const newAnswers = [
      ...answers,
      { questionId: QUESTIONS[currentQuestion].id, answerId },
    ];
    setAnswers(newAnswers);

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFormData({ ...formData, answers: newAnswers });
      setShowForm(true);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const quizResult = calculateResult(answers);
    setResult(quizResult);
    
    if (onComplete) {
      onComplete({ ...formData, result: quizResult });
    }
    
    setIsSubmitting(false);
  };

  const goBack = () => {
    if (showForm) {
      setShowForm(false);
    } else if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const question = QUESTIONS[currentQuestion];
  const progress = showForm ? 100 : ((currentQuestion) / QUESTIONS.length) * 100;

  if (result) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-8 text-white text-center">
            <Leaf className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">{result.title}</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <p className="text-slate-300 text-center">{result.description}</p>

            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
              <div className="text-sm text-slate-400">Estimated Budget Range</div>
              <div className="text-2xl font-bold text-emerald-400">{result.budgetRange}</div>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <h4 className="font-semibold text-white mb-3">🌿 Recommended Features:</h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <h4 className="font-semibold text-green-400 mb-2">What's Next?</h4>
              <p className="text-sm text-slate-300">
                A landscaping design specialist will contact you within 24 hours to discuss 
                your vision and schedule a free on-site consultation.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Trees className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Get Your Results!</h2>
            </div>
            <p className="text-emerald-100">Discover your perfect outdoor style</p>
            
            <div className="mt-6 h-2 bg-emerald-800/30 rounded-full overflow-hidden">
              <div className="h-full bg-white w-full" />
            </div>
          </div>

          <div className="p-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
            />
            <input
              type="text"
              placeholder="Home Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-emerald-500 focus:outline-none text-white"
            />

            <p className="text-xs text-slate-500">
              By submitting, you agree to receive your style profile and connect with local landscaping pros.
            </p>

            <div className="flex gap-3">
              <button
                onClick={goBack}
                className="flex-1 px-6 py-3 border-2 border-slate-700 rounded-xl font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  formData.name && formData.email && formData.phone && !isSubmitting
                    ? 'bg-emerald-500 text-white hover:bg-emerald-400'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? 'Analyzing...' : 'See My Style'}
                <Trees className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-white/10">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Trees className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Outdoor Style Quiz</h2>
          </div>
          <p className="text-emerald-100">Discover your perfect landscape design</p>
          
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-emerald-800/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="p-6">
          <div className="text-center mb-6">
            <span className="text-4xl mb-4 block">{question.icon}</span>
            <h3 className="text-xl font-semibold text-white">{question.question}</h3>
          </div>

          <div className="space-y-3">
            {question.options.map(option => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className="w-full p-4 rounded-xl border-2 border-slate-700 bg-slate-800 text-left hover:border-emerald-500 hover:bg-emerald-500/10 transition-all group"
              >
                <span className="font-medium text-white group-hover:text-emerald-400">
                  {option.label}
                </span>
              </button>
            ))}
          </div>

          {currentQuestion > 0 && (
            <button
              onClick={goBack}
              className="mt-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous question
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandscapingQuiz;
