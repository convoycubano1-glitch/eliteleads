import React from 'react';
import { Link } from 'react-router-dom';
import PoolQuiz from '../components/PoolQuiz';

const PoolQuizPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-12">
            <Link to="/" className="text-2xl font-bold text-white">
              Elite<span className="text-cyan-400">Leads</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link 
                to="/tools/pool-cost-calculator" 
                className="text-slate-400 hover:text-white transition-colors hidden md:block"
              >
                Pool Calculator
              </Link>
              <Link 
                to="/tools/pool-checklist" 
                className="text-slate-400 hover:text-white transition-colors hidden md:block"
              >
                Checklist
              </Link>
              <Link 
                to="/industries/pool-spa" 
                className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
              >
                Pool & Spa Services
              </Link>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {[
              { icon: '🌊', text: 'Interactive Quiz' },
              { icon: '⏱️', text: '2 Minutes' },
              { icon: '🎯', text: 'Personalized Results' },
              { icon: '🔒', text: 'No Obligation' },
              { icon: '✅', text: 'Free Quotes' },
            ].map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-400 text-sm">
                <span className="text-lg">{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>

          {/* Quiz Component */}
          <PoolQuiz />

          {/* Other Tools CTA */}
          <div className="mt-16 pt-16 border-t border-slate-800">
            <h2 className="text-2xl font-bold text-center text-white mb-8">Más Herramientas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link 
                to="/tools/pool-cost-calculator" 
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-4">🏊</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  Calculadora de Costos
                </h3>
                <p className="text-slate-400 text-sm">
                  Obtén un estimado detallado del costo de tu piscina ideal.
                </p>
              </Link>
              <Link 
                to="/tools/pool-checklist" 
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  Checklist Pre-Construcción
                </h3>
                <p className="text-slate-400 text-sm">
                  10 cosas esenciales que debes revisar antes de construir.
                </p>
              </Link>
              <Link 
                to="/tools/pool-savings" 
                className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  Calculadora de Ahorro
                </h3>
                <p className="text-slate-400 text-sm">
                  Descubre cuánto puedes ahorrar en mantenimiento de piscina.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} EliteLeads. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="text-slate-500 hover:text-white text-sm">Política de Privacidad</Link>
              <Link to="/terms-of-service" className="text-slate-500 hover:text-white text-sm">Términos de Servicio</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PoolQuizPage;
