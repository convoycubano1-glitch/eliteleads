import React, { useState } from 'react';
import { Thermometer, ArrowLeft, CheckCircle, AlertTriangle, Snowflake } from 'lucide-react';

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
  urgency: 'critical' | 'high' | 'moderate' | 'low';
  title: string;
  description: string;
  recommendations: string[];
  estimatedSavings: number;
}

interface HVACQuizProps {
  onComplete?: (data: FormData & { result: QuizResult }) => void;
}

const QUESTIONS = [
  {
    id: 'system_age',
    question: 'How old is your HVAC system?',
    icon: '📅',
    options: [
      { id: 'new', label: 'Less than 5 years', score: 10, urgency: 0 },
      { id: 'middle', label: '5-10 years', score: 20, urgency: 1 },
      { id: 'old', label: '10-15 years', score: 30, urgency: 2 },
      { id: 'very_old', label: 'Over 15 years', score: 40, urgency: 3 },
    ],
  },
  {
    id: 'energy_bills',
    question: 'Have your energy bills been increasing?',
    icon: '💰',
    options: [
      { id: 'stable', label: 'No, they\'re stable', score: 5, urgency: 0 },
      { id: 'slight', label: 'Slight increase (5-10%)', score: 15, urgency: 1 },
      { id: 'moderate', label: 'Moderate increase (10-25%)', score: 25, urgency: 2 },
      { id: 'significant', label: 'Significant increase (25%+)', score: 35, urgency: 3 },
    ],
  },
  {
    id: 'comfort',
    question: 'How comfortable is your home?',
    icon: '🌡️',
    options: [
      { id: 'perfect', label: 'Always comfortable', score: 5, urgency: 0 },
      { id: 'mostly', label: 'Mostly comfortable', score: 10, urgency: 1 },
      { id: 'uneven', label: 'Uneven temperatures', score: 25, urgency: 2 },
      { id: 'uncomfortable', label: 'Often too hot/cold', score: 35, urgency: 3 },
    ],
  },
  {
    id: 'repairs',
    question: 'How often do you need repairs?',
    icon: '🔧',
    options: [
      { id: 'never', label: 'Rarely/never', score: 5, urgency: 0 },
      { id: 'yearly', label: 'Once a year', score: 15, urgency: 1 },
      { id: 'multiple', label: '2-3 times a year', score: 30, urgency: 2 },
      { id: 'constant', label: 'Constantly breaking', score: 40, urgency: 3 },
    ],
  },
  {
    id: 'noise',
    question: 'Does your system make unusual noises?',
    icon: '🔊',
    options: [
      { id: 'quiet', label: 'No, runs quietly', score: 5, urgency: 0 },
      { id: 'occasional', label: 'Occasional sounds', score: 15, urgency: 1 },
      { id: 'frequent', label: 'Frequent noises', score: 25, urgency: 2 },
      { id: 'loud', label: 'Very loud/grinding', score: 35, urgency: 3 },
    ],
  },
  {
    id: 'timeline',
    question: 'When are you looking to take action?',
    icon: '⏰',
    options: [
      { id: 'emergency', label: 'Immediately (emergency)', score: 40, urgency: 3 },
      { id: 'soon', label: 'Within 2 weeks', score: 30, urgency: 2 },
      { id: 'planning', label: '1-3 months', score: 20, urgency: 1 },
      { id: 'researching', label: 'Just researching', score: 10, urgency: 0 },
    ],
  },
];

export const HVACQuiz: React.FC<HVACQuizProps> = ({ onComplete }) => {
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
    let totalScore = 0;
    let totalUrgency = 0;
    
    quizAnswers.forEach(answer => {
      const question = QUESTIONS.find(q => q.id === answer.questionId);
      const option = question?.options.find(o => o.id === answer.answerId);
      totalScore += option?.score || 0;
      totalUrgency += option?.urgency || 0;
    });

    const maxScore = QUESTIONS.length * 40;
    const percentage = (totalScore / maxScore) * 100;
    const avgUrgency = totalUrgency / QUESTIONS.length;

    // Calculate estimated savings based on system age and issues
    const baseSavings = 400;
    const savingsMultiplier = percentage / 50;
    const estimatedSavings = Math.round(baseSavings * savingsMultiplier);

    if (avgUrgency >= 2.5 || percentage >= 75) {
      return {
        score: Math.round(percentage),
        urgency: 'critical',
        title: '🚨 Critical - Replacement Recommended',
        description: 'Your system shows signs of significant wear. Replacing now could save you from expensive emergency repairs and high energy bills.',
        recommendations: [
          'Schedule an emergency assessment',
          'Get quotes for system replacement',
          'Ask about emergency financing options',
          'Consider high-efficiency upgrades',
        ],
        estimatedSavings,
      };
    } else if (avgUrgency >= 1.5 || percentage >= 50) {
      return {
        score: Math.round(percentage),
        urgency: 'high',
        title: '⚠️ High Priority - Action Needed Soon',
        description: 'Your system is showing wear that could lead to problems. Planning a replacement now gives you time to find the best deals.',
        recommendations: [
          'Schedule a professional inspection',
          'Get multiple quotes to compare',
          'Research financing options',
          'Consider upgrading efficiency',
        ],
        estimatedSavings,
      };
    } else if (avgUrgency >= 0.75 || percentage >= 30) {
      return {
        score: Math.round(percentage),
        urgency: 'moderate',
        title: '📋 Moderate - Start Planning',
        description: 'Your system still works but may need attention soon. This is a good time to research options and budget for upgrades.',
        recommendations: [
          'Schedule annual maintenance',
          'Start researching replacement options',
          'Consider a maintenance plan',
          'Get a system efficiency check',
        ],
        estimatedSavings,
      };
    } else {
      return {
        score: Math.round(percentage),
        urgency: 'low',
        title: '✅ Good Condition - Maintain It',
        description: 'Your system appears to be in good shape. Regular maintenance will keep it running efficiently for years to come.',
        recommendations: [
          'Continue regular maintenance',
          'Change filters regularly',
          'Schedule annual tune-ups',
          'Monitor energy bills for changes',
        ],
        estimatedSavings: 200,
      };
    }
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
          <div className={`px-6 py-8 text-white text-center ${
            result.urgency === 'critical' ? 'bg-gradient-to-r from-red-500 to-orange-500' :
            result.urgency === 'high' ? 'bg-gradient-to-r from-orange-500 to-yellow-500' :
            result.urgency === 'moderate' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
            'bg-gradient-to-r from-green-500 to-emerald-500'
          }`}>
            <div className="text-6xl mb-4">{result.score}%</div>
            <h2 className="text-2xl font-bold">{result.title}</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <p className="text-slate-300 text-center">{result.description}</p>

            <div className="bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
              <div className="text-sm text-slate-400">Potential Annual Savings with Upgrade</div>
              <div className="text-3xl font-bold text-green-400">${result.estimatedSavings}</div>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <h4 className="font-semibold text-white mb-3">📋 Our Recommendations:</h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <h4 className="font-semibold text-blue-400 mb-2">What's Next?</h4>
              <p className="text-sm text-slate-300">
                A certified HVAC technician will contact you within 24 hours to discuss your 
                results and schedule a free in-home assessment.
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
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Thermometer className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Almost There!</h2>
            </div>
            <p className="text-blue-100">Get your personalized HVAC assessment</p>
            
            <div className="mt-6 h-2 bg-blue-800/30 rounded-full overflow-hidden">
              <div className="h-full bg-white w-full" />
            </div>
          </div>

          <div className="p-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />
            <input
              type="text"
              placeholder="Home Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-blue-500 focus:outline-none text-white"
            />

            <p className="text-xs text-slate-500">
              By submitting, you agree to receive your HVAC assessment and connect with licensed contractors.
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
                    ? 'bg-blue-500 text-white hover:bg-blue-400'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? 'Analyzing...' : 'Get My Results'}
                <Thermometer className="w-4 h-4" />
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
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Thermometer className="w-8 h-8" />
            <h2 className="text-2xl font-bold">HVAC Health Check</h2>
          </div>
          <p className="text-blue-100">Is it time to replace your system?</p>
          
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-blue-800/30 rounded-full overflow-hidden">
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
                className="w-full p-4 rounded-xl border-2 border-slate-700 bg-slate-800 text-left hover:border-blue-500 hover:bg-blue-500/10 transition-all group"
              >
                <span className="font-medium text-white group-hover:text-blue-400">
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

export default HVACQuiz;
