
import React from 'react';

const stats = [
  { label: 'Leads Delivered', value: '1.2M+', icon: '📈' },
  { label: 'Contractor Revenue', value: '$850M+', icon: '💰' },
  { label: 'Average ROI', value: '12.5x', icon: '🚀' },
  { label: 'Closing Rate', value: '28%', icon: '🤝' },
];

const Results: React.FC = () => {
  return (
    <div className="space-y-16">
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Proven <span className="gradient-text">Numbers</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">We track everything. Our data-driven approach ensures your marketing budget is an investment, not an expense.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-morphism p-8 rounded-3xl text-center border border-white/5 hover:border-amber-500/20 transition-all">
            <div className="text-4xl mb-4">{stat.icon}</div>
            <div className="text-4xl font-black text-amber-500 mb-2">{stat.value}</div>
            <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-morphism p-10 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl -z-10 group-hover:bg-amber-500/20 transition-colors"></div>
          <div className="flex gap-4 items-center mb-6">
            <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=60&h=60&fit=crop" className="w-16 h-16 rounded-full object-cover" alt="Roofing Company" />
            <div>
              <h4 className="font-black text-xl">Skyline Roofing Specialists</h4>
              <p className="text-amber-500 text-sm font-bold">Texas Market</p>
            </div>
          </div>
          <p className="text-slate-400 italic mb-8 leading-relaxed">
            "Before EliteLeads, we were buying shared leads that 5 other guys were calling. Now, we get exclusive calls from people actually looking for a new roof. Our volume tripled in 4 months."
          </p>
          <div className="flex justify-between items-center text-sm font-black border-t border-white/5 pt-6">
            <span className="text-slate-500">Monthly Contract Value</span>
            <span className="text-white">+$145,000</span>
          </div>
        </div>

        <div className="glass-morphism p-10 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl -z-10 group-hover:bg-blue-500/20 transition-colors"></div>
          <div className="flex gap-4 items-center mb-6">
            <img src="https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=60&h=60&fit=crop" className="w-16 h-16 rounded-full object-cover" alt="Pool Company" />
            <div>
              <h4 className="font-black text-xl">Crystal Clear Pools & Spas</h4>
              <p className="text-blue-500 text-sm font-bold">Florida Market</p>
            </div>
          </div>
          <p className="text-slate-400 italic mb-8 leading-relaxed">
            "The quality of leads is night and day. These aren't just 'interested' people; they have the budget and the desire to build now. Best ROI we've seen in 10 years."
          </p>
          <div className="flex justify-between items-center text-sm font-black border-t border-white/5 pt-6">
            <span className="text-slate-500">Lead to Appointment Rate</span>
            <span className="text-white">62%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
