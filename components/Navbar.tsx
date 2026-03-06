
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCtaClick }) => {
  const [showIndustries, setShowIndustries] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);

  const industries = [
    { name: 'Roofing', path: '/', icon: '🏠', color: 'amber' },
    { name: 'Pool & Spa', path: '/pool-leads', icon: '🏊', color: 'cyan' },
    { name: 'Construction', path: '/construction-leads', icon: '🏗️', color: 'orange' },
    { name: 'Solar', path: '/solar-leads', icon: '☀️', color: 'yellow' },
    { name: 'HVAC', path: '/hvac-leads', icon: '❄️', color: 'blue' },
    { name: 'Landscaping', path: '/landscaping-leads', icon: '🌳', color: 'green' },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileIndustriesOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 border-b border-white/5 transition-colors ${mobileMenuOpen ? 'bg-slate-900' : 'glass-morphism'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center font-black text-slate-950 text-xl">E</div>
            <span className="text-xl font-bold tracking-tight">Elite<span className="text-amber-500">Leads</span></span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link to="/how-it-works" className="hover:text-amber-500 transition-colors">How It Works</Link>
            
            {/* Industries Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowIndustries(true)}
              onMouseLeave={() => setShowIndustries(false)}
            >
              <button className="hover:text-amber-500 transition-colors flex items-center gap-1">
                Industries
                <svg className={`w-4 h-4 transition-transform ${showIndustries ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              
              {showIndustries && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden">
                  {industries.map((industry, idx) => (
                    <Link
                      key={idx}
                      to={industry.path}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
                    >
                      <span className="text-xl">{industry.icon}</span>
                      <span>{industry.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            
            <Link to="/pricing" className="hover:text-amber-500 transition-colors">Pricing</Link>
            <Link to="/success-stories" className="hover:text-amber-500 transition-colors">Results</Link>
            <Link to="/create-landing" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1">
              <span>🎁</span> Free Page
            </Link>
          </div>

          {/* Desktop CTA Button */}
          <button 
            onClick={onCtaClick}
            className="hidden md:block bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/20"
          >
            Get Leads
          </button>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-20 bg-slate-900/98 border-b border-white/10 backdrop-blur-xl">
            <div className="flex flex-col py-4">
              <Link 
                to="/how-it-works" 
                className="px-6 py-4 text-slate-300 hover:text-amber-500 hover:bg-white/5 transition-colors"
                onClick={closeMobileMenu}
              >
                How It Works
              </Link>
              
              {/* Mobile Industries Accordion */}
              <button 
                onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
                className="px-6 py-4 text-slate-300 hover:text-amber-500 hover:bg-white/5 transition-colors flex items-center justify-between"
              >
                <span>Industries</span>
                <svg className={`w-4 h-4 transition-transform ${mobileIndustriesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              
              {mobileIndustriesOpen && (
                <div className="bg-slate-800/50">
                  {industries.map((industry, idx) => (
                    <Link
                      key={idx}
                      to={industry.path}
                      className="flex items-center gap-3 px-8 py-3 text-slate-300 hover:text-amber-500 hover:bg-white/5 transition-colors"
                      onClick={closeMobileMenu}
                    >
                      <span className="text-xl">{industry.icon}</span>
                      <span>{industry.name}</span>
                    </Link>
                  ))}
                </div>
              )}
              
              <Link 
                to="/pricing" 
                className="px-6 py-4 text-slate-300 hover:text-amber-500 hover:bg-white/5 transition-colors"
                onClick={closeMobileMenu}
              >
                Pricing
              </Link>
              <Link 
                to="/success-stories" 
                className="px-6 py-4 text-slate-300 hover:text-amber-500 hover:bg-white/5 transition-colors"
                onClick={closeMobileMenu}
              >
                Results
              </Link>
              <Link 
                to="/create-landing" 
                className="px-6 py-4 text-amber-400 hover:text-amber-300 hover:bg-white/5 transition-colors flex items-center gap-2"
                onClick={closeMobileMenu}
              >
                <span>🎁</span> Free Landing Page
              </Link>
              
              {/* Mobile CTA Button */}
              <div className="px-6 py-4">
                <button 
                  onClick={() => {
                    closeMobileMenu();
                    onCtaClick();
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3 rounded-full font-bold transition-all shadow-lg shadow-amber-500/20"
                >
                  Get Leads
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
