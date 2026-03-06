import React, { useState } from 'react';
import { Sun, ArrowRight, ArrowLeft, CheckCircle, Home, Zap, Calendar } from 'lucide-react';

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
  rating: 'excellent' | 'good' | 'fair' | 'poor';
  title: string;
  description: string;
  recommendations: string[];
}

interface SolarQuizProps {
  onComplete?: (data: FormData & { result: QuizResult }) => void;
}

const QUESTIONS = [
  {
    id: 'ownership',
    question: 'Do you own your home?',
    icon: '🏠',
    options: [
      { id: 'own', label: 'Yes, I own it', score: 25 },
      { id: 'buying', label: 'Currently buying', score: 20 },
      { id: 'rent', label: 'No, I rent', score: 0 },
    ],
  },
  {
    id: 'roof_age',
    question: 'How old is your roof?',
    icon: '🏗️',
    options: [
      { id: 'new', label: 'Less than 5 years', score: 25 },
      { id: 'middle', label: '5-15 years', score: 20 },
      { id: 'old', label: '15-25 years', score: 10 },
      { id: 'very_old', label: 'Over 25 years', score: 5 },
    ],
  },
  {
    id: 'electric_bill',
    question: "What's your monthly electric bill?",
    icon: '⚡',
    options: [
      { id: 'high', label: '$200 or more', score: 25 },
      { id: 'medium', label: '$100 - $200', score: 20 },
      { id: 'low', label: '$50 - $100', score: 10 },
      { id: 'very_low', label: 'Less than $50', score: 5 },
    ],
  },
  {
    id: 'sun_exposure',
    question: 'How much sun does your roof receive?',
    icon: '☀️',
    options: [
      { id: 'full', label: 'Full sun all day', score: 25 },
      { id: 'mostly', label: 'Mostly sunny', score: 20 },
      { id: 'partial', label: 'Partial shade', score: 10 },
      { id: 'shaded', label: 'Heavily shaded', score: 0 },
    ],
  },
  {
    id: 'timeline',
    question: 'When are you looking to go solar?',
    icon: '📅',
    options: [
      { id: 'asap', label: 'As soon as possible', score: 25 },
      { id: 'soon', label: 'Within 3 months', score: 20 },
      { id: 'planning', label: '3-6 months', score: 15 },
      { id: 'researching', label: 'Just researching', score: 10 },
    ],
  },
  {
    id: 'financing',
    question: 'How do you plan to pay for solar?',
    icon: '💳',
    options: [
      { id: 'cash', label: 'Cash purchase', score: 25 },
      { id: 'loan', label: 'Solar loan/financing', score: 25 },
      { id: 'lease', label: 'Lease/PPA', score: 15 },
      { id: 'unsure', label: 'Not sure yet', score: 10 },
    ],
  },
];

export const SolarQuiz: React.FC<SolarQuizProps> = ({ onComplete }) => {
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
    
    quizAnswers.forEach(answer => {
      const question = QUESTIONS.find(q => q.id === answer.questionId);
      const option = question?.options.find(o => o.id === answer.answerId);
      totalScore += option?.score || 0;
    });

    const maxScore = QUESTIONS.length * 25;
    const percentage = (totalScore / maxScore) * 100;

    if (percentage >= 80) {
      return {
        score: Math.round(percentage),
        rating: 'excellent',
        title: '🌟 Excellent Solar Candidate!',
        description: 'Your home is an ideal match for solar energy. You could see significant savings and fast payback.',
        recommendations: [
          'Schedule a free home assessment',
          'Ask about 30% federal tax credit',
          'Consider adding battery storage',
          'Get quotes from 3+ installers',
        ],
      };
    } else if (percentage >= 60) {
      return {
        score: Math.round(percentage),
        rating: 'good',
        title: '👍 Good Solar Candidate',
        description: 'Your home has good potential for solar. A few factors may affect savings, but solar could still be a great investment.',
        recommendations: [
          'Get a professional roof assessment',
          'Explore financing options',
          'Consider tree trimming if needed',
          'Ask about partial system options',
        ],
      };
    } else if (percentage >= 40) {
      return {
        score: Math.round(percentage),
        rating: 'fair',
        title: '🤔 Fair Solar Candidate',
        description: 'Solar may work for your home, but some improvements might be needed first. A professional assessment will help clarify your options.',
        recommendations: [
          'Consider roof repairs/replacement',
          'Evaluate shade mitigation options',
          'Look into community solar programs',
          'Talk to an installer about solutions',
        ],
      };
    } else {
      return {
        score: Math.round(percentage),
        rating: 'poor',
        title: '⚠️ Challenges Detected',
        description: "Based on your answers, there may be some barriers to solar. Don't give up - there may still be options available.",
        recommendations: [
          'Explore community solar programs',
          'Consider if renting/moving is planned',
          'Look into roof replacement first',
          'Ask about alternative solutions',
        ],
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
            result.rating === 'excellent' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
            result.rating === 'good' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
            result.rating === 'fair' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
            'bg-gradient-to-r from-slate-600 to-slate-700'
          }`}>
            <div className="text-6xl mb-4">{result.score}%</div>
            <h2 className="text-2xl font-bold">{result.title}</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <p className="text-slate-300 text-center">{result.description}</p>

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

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
              <h4 className="font-semibold text-yellow-400 mb-2">What's Next?</h4>
              <p className="text-sm text-slate-300">
                A solar expert will contact you within 24 hours to discuss your results and 
                schedule a free home assessment.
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
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Sun className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Almost There!</h2>
            </div>
            <p className="text-yellow-100">Get your personalized solar score</p>
            
            <div className="mt-6 h-2 bg-yellow-800/30 rounded-full overflow-hidden">
              <div className="h-full bg-white w-full" />
            </div>
          </div>

          <div className="p-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />
            <input
              type="text"
              placeholder="Home Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none text-white"
            />

            <p className="text-xs text-slate-500">
              By submitting, you agree to receive your solar assessment and connect with qualified installers.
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
                    ? 'bg-yellow-500 text-slate-900 hover:bg-yellow-400'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? 'Calculating...' : 'Get My Score'}
                <Sun className="w-4 h-4" />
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
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sun className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Is Your Home Solar Ready?</h2>
          </div>
          <p className="text-yellow-100">Answer 6 quick questions to find out</p>
          
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-yellow-800/30 rounded-full overflow-hidden">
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
                className="w-full p-4 rounded-xl border-2 border-slate-700 bg-slate-800 text-left hover:border-yellow-500 hover:bg-yellow-500/10 transition-all group"
              >
                <span className="font-medium text-white group-hover:text-yellow-400">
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

export default SolarQuiz;
