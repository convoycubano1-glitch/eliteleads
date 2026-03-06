
import React from 'react';
import { AIStrategyResponse } from '../types';

interface SmartAdvisorProps {
  strategy: AIStrategyResponse | null;
  isLoading: boolean;
}

const SmartAdvisor: React.FC<SmartAdvisorProps> = ({ strategy, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center space-y-8 animate-pulse">
        <div className="w-24 h-24 rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center">
          <svg className="w-12 h-12 text-amber-500 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Generating Master Strategy...</h3>
          <p className="text-slate-500">Our AI is analyzing your market competition and local demand.</p>
        </div>
      </div>
    );
  }

  if (!strategy) return null;

  return (
    <div className="glass-morphism rounded-3xl p-8 md:p-12 border border-amber-500/30">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-widest mb-4">
            AI Growth Analysis
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-6">Your <span className="text-amber-500">Scaling</span> Blueprint</h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-8 italic">
            "{strategy.summary}"
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
              <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Est. Growth</div>
              <div className="text-3xl font-black text-amber-500">{strategy.estimatedGrowth}</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
              <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Market Insight</div>
              <div className="text-sm text-slate-300 leading-snug">{strategy.marketInsight}</div>
            </div>
          </div>
        </div>

        <div className="md:w-1/3">
          <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Critical Steps</h4>
          <ul className="space-y-4">
            {strategy.keySteps.map((step, i) => (
              <li key={i} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </div>
                <span className="text-sm text-slate-300">{step}</span>
              </li>
            ))}
          </ul>
          
          <div className="mt-10 p-6 rounded-2xl bg-amber-500 text-slate-950 font-bold text-center">
            <p className="text-xs mb-2 opacity-80 uppercase tracking-widest">Ready to execute this?</p>
            <a 
              href="https://calendly.com/convoycubano/roofing-lead" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg underline hover:opacity-80 transition-opacity"
            >
              Speak with an Expert
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartAdvisor;
