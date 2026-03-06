
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          Generating Real-Time Leads
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1]">
          We Don't Sell Clicks. <br />
          We Sell <span className="gradient-text">Contracts</span>.
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          The #1 lead generation platform for Roofing, Pools, and General Construction. 
          We connect you with customers ready to sign, not just tire-kickers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onCtaClick}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-amber-500/25"
          >
            I WANT MORE CLIENTS NOW
          </button>
          <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/10 glass-morphism">
            <div className="flex -space-x-3">
              {['roofer1', 'contractor2', 'builder3', 'worker4'].map((seed, i) => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/40?img=${i + 10}`} 
                  className="w-8 h-8 rounded-full border-2 border-slate-950" 
                  alt="Contractor Avatar"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="text-xs font-bold">+500 Contractors</div>
              <div className="text-[10px] text-slate-500">Trusting our system</div>
            </div>
          </div>
        </div>

        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
          <img 
            src="/images/1825e22f-e2ab-49a6-9344-38ee484bfb68.png" 
            alt="Professional Roofing Contractor" 
            className="rounded-3xl border border-white/10 shadow-2xl mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
