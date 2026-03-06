
import React from 'react';

const services = [
  {
    title: 'Roofing & Siding',
    description: 'Specialized leads for full replacements and emergency repairs. Filtered by location, job size, and material type.',
    icon: (
      <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
    )
  },
  {
    title: 'Pools & Spa',
    description: 'Homeowners looking for new pool construction or major renovations. High-ticket leads often with pre-approved financing.',
    icon: (
      <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
    )
  },
  {
    title: 'General Construction',
    description: 'Home additions, kitchen & bathroom remodeling. We capture projects exceeding $15k in value.',
    icon: (
      <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
    )
  }
];

const Services: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {services.map((s, idx) => (
        <div key={idx} className="glass-morphism p-8 rounded-3xl hover:bg-white/[0.07] transition-all group border border-white/5 hover:border-amber-500/30">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {s.icon}
          </div>
          <h3 className="text-xl font-bold mb-4">{s.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{s.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Services;
