import React from 'react';
import { Link } from 'react-router-dom';

const industries = [
  {
    title: 'Roofing & Siding',
    description: 'Full roof replacements, storm damage repairs, siding installations, and gutter services. We target homeowners who need major work done—not just a patch job.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
    color: 'amber',
    stats: {
      avgLead: '$8,500',
      closeRate: '32%',
      leads: '45K+'
    },
    services: ['Full Roof Replacement', 'Storm Damage Repair', 'Siding Installation', 'Gutter Systems', 'Roof Inspections']
  },
  {
    title: 'Swimming Pools & Spas',
    description: 'New pool construction, major renovations, and luxury spa installations. These are high-ticket projects with clients who have the budget to invest.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
      </svg>
    ),
    color: 'blue',
    stats: {
      avgLead: '$45,000',
      closeRate: '24%',
      leads: '18K+'
    },
    services: ['Inground Pool Construction', 'Pool Renovation', 'Spa & Hot Tub Installation', 'Pool Decking', 'Water Features']
  },
  {
    title: 'General Construction',
    description: 'Home additions, major renovations, and new construction projects. We focus on projects exceeding $15k in value to maximize your ROI.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
    color: 'orange',
    stats: {
      avgLead: '$28,000',
      closeRate: '28%',
      leads: '32K+'
    },
    services: ['Home Additions', 'Kitchen Remodeling', 'Bathroom Renovation', 'Basement Finishing', 'Structural Repairs']
  },
  {
    title: 'Solar Energy',
    description: 'Residential solar panel installations and battery storage systems. Homeowners looking to reduce energy costs and go green.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
      </svg>
    ),
    color: 'green',
    stats: {
      avgLead: '$22,000',
      closeRate: '35%',
      leads: '28K+'
    },
    services: ['Solar Panel Installation', 'Battery Storage', 'Solar Roof Tiles', 'Grid Connection', 'Energy Audits']
  },
  {
    title: 'HVAC Services',
    description: 'Complete HVAC system installations, replacements, and major repairs. Emergency leads and planned upgrades for maximum value.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    color: 'cyan',
    stats: {
      avgLead: '$7,500',
      closeRate: '38%',
      leads: '52K+'
    },
    services: ['AC Installation', 'Heating Systems', 'Duct Work', 'HVAC Replacement', 'Emergency Repairs']
  },
  {
    title: 'Landscaping & Hardscape',
    description: 'Major landscaping projects, outdoor living spaces, patios, and driveways. High-value projects that transform outdoor spaces.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
      </svg>
    ),
    color: 'emerald',
    stats: {
      avgLead: '$12,000',
      closeRate: '30%',
      leads: '24K+'
    },
    services: ['Landscape Design', 'Patio Construction', 'Driveway Installation', 'Retaining Walls', 'Outdoor Kitchens']
  }
];

const getColorClasses = (color: string) => {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/30' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/30' },
    orange: { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/30' },
    green: { bg: 'bg-green-500/10', text: 'text-green-500', border: 'border-green-500/30' },
    cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-500', border: 'border-cyan-500/30' },
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-emerald-500/30' }
  };
  return colors[color] || colors.amber;
};

const Industries: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-8">
              Specialized Markets
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
              Industries We <span className="gradient-text">Dominate</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              We don't do generic marketing. We're specialists in high-value home service industries where every lead can mean a major contract.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((industry, idx) => {
              const colors = getColorClasses(industry.color);
              return (
                <div key={idx} className={`glass-morphism rounded-3xl p-8 border border-white/5 hover:${colors.border} transition-all group`}>
                  <div className="flex items-start gap-6 mb-6">
                    <div className={`w-20 h-20 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text} group-hover:scale-110 transition-transform`}>
                      {industry.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{industry.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{industry.description}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-2xl bg-white/5">
                    <div className="text-center">
                      <div className={`text-xl font-black ${colors.text}`}>{industry.stats.avgLead}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">Avg. Lead Value</div>
                    </div>
                    <div className="text-center border-x border-white/10">
                      <div className={`text-xl font-black ${colors.text}`}>{industry.stats.closeRate}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">Close Rate</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-xl font-black ${colors.text}`}>{industry.stats.leads}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">Leads Delivered</div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="flex flex-wrap gap-2">
                    {industry.services.map((service, sidx) => (
                      <span key={sidx} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-slate-400 border border-white/10">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Don't See Your <span className="text-amber-500">Industry</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            We're constantly expanding into new markets. Contact us to discuss your specific needs and see if we can help grow your business.
          </p>
          <Link 
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-amber-500/25"
          >
            CONTACT US TODAY
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Industries;
