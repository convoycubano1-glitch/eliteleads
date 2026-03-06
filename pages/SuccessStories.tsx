import React from 'react';
import { Link } from 'react-router-dom';

const stories = [
  {
    company: 'Skyline Roofing Specialists',
    location: 'Houston, TX',
    industry: 'Roofing',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    owner: 'Marcus Thompson',
    title: 'Owner & CEO',
    quote: 'Before EliteLeads, we were spending $15k/month on shared leads that 5 other roofers were calling. Now we get exclusive calls from homeowners who actually need a new roof. Our close rate went from 8% to 32%.',
    stats: {
      before: '$45K',
      after: '$190K',
      growth: '322%',
      timeframe: '6 months'
    },
    color: 'amber'
  },
  {
    company: 'Crystal Clear Pools & Spas',
    location: 'Miami, FL',
    industry: 'Swimming Pools',
    image: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=400&h=300&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
    owner: 'Jennifer Martinez',
    title: 'Founder',
    quote: 'The quality of leads is night and day. These aren\'t just \'interested\' people; they have the budget and desire to build now. We closed a $120k pool project from our first week of leads.',
    stats: {
      before: '$180K',
      after: '$520K',
      growth: '189%',
      timeframe: '8 months'
    },
    color: 'blue'
  },
  {
    company: 'Premier Home Builders',
    location: 'Phoenix, AZ',
    industry: 'General Construction',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    owner: 'David Chen',
    title: 'Managing Director',
    quote: 'We tried every lead gen company out there. EliteLeads is the only one that delivered real, project-ready homeowners. Our team is now fully booked 3 months in advance.',
    stats: {
      before: '$320K',
      after: '$890K',
      growth: '178%',
      timeframe: '12 months'
    },
    color: 'orange'
  },
  {
    company: 'SunPower Solar Solutions',
    location: 'Los Angeles, CA',
    industry: 'Solar Energy',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    owner: 'Michael Roberts',
    title: 'CEO',
    quote: 'The leads come with so much qualification data that our sales team knows exactly what each homeowner needs before the first call. Our conversion time dropped by 60%.',
    stats: {
      before: '$210K',
      after: '$680K',
      growth: '224%',
      timeframe: '10 months'
    },
    color: 'green'
  },
  {
    company: 'Elite HVAC Services',
    location: 'Atlanta, GA',
    industry: 'HVAC',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
    owner: 'Sarah Williams',
    title: 'Operations Director',
    quote: 'We went from struggling to find quality leads to having to hire 4 new technicians to keep up with demand. EliteLeads completely transformed our business.',
    stats: {
      before: '$95K',
      after: '$340K',
      growth: '258%',
      timeframe: '9 months'
    },
    color: 'cyan'
  },
  {
    company: 'Paradise Landscaping',
    location: 'San Diego, CA',
    industry: 'Landscaping',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    owner: 'Robert Garcia',
    title: 'Founder',
    quote: 'The ROI speaks for itself. For every dollar we spend on EliteLeads, we\'re making $15 back. It\'s the best marketing investment we\'ve ever made.',
    stats: {
      before: '$75K',
      after: '$280K',
      growth: '273%',
      timeframe: '7 months'
    },
    color: 'emerald'
  }
];

const metrics = [
  { value: '500+', label: 'Contractors Served' },
  { value: '$850M+', label: 'Revenue Generated' },
  { value: '12.5x', label: 'Average ROI' },
  { value: '96%', label: 'Client Satisfaction' }
];

const getColorClass = (color: string) => {
  const colors: Record<string, string> = {
    amber: 'text-amber-500',
    blue: 'text-blue-500',
    orange: 'text-orange-500',
    green: 'text-green-500',
    cyan: 'text-cyan-500',
    emerald: 'text-emerald-500'
  };
  return colors[color] || 'text-amber-500';
};

const SuccessStories: React.FC = () => {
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
              Real Results
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
              Success <span className="gradient-text">Stories</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Don't just take our word for it. See how contractors across the country have transformed their businesses with EliteLeads.
            </p>
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {metrics.map((metric, idx) => (
              <div key={idx} className="glass-morphism p-6 rounded-2xl text-center border border-white/5">
                <div className="text-3xl font-black text-amber-500 mb-1">{metric.value}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {stories.map((story, idx) => (
              <div key={idx} className="glass-morphism rounded-3xl overflow-hidden border border-white/5 hover:border-amber-500/20 transition-all group">
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.company}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 right-6">
                    <div className="flex items-center gap-4">
                      <img 
                        src={story.avatar} 
                        alt={story.owner}
                        className="w-14 h-14 rounded-full border-2 border-white/20"
                      />
                      <div>
                        <h3 className="text-xl font-bold">{story.company}</h3>
                        <p className={`text-sm ${getColorClass(story.color)}`}>{story.industry} • {story.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-slate-300 italic mb-6 leading-relaxed">"{story.quote}"</p>
                  
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-sm font-bold">{story.owner}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-sm text-slate-500">{story.title}</span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-4 gap-2 p-4 rounded-2xl bg-white/5">
                    <div className="text-center">
                      <div className="text-xs text-slate-500 mb-1">Before</div>
                      <div className="text-sm font-bold">{story.stats.before}</div>
                    </div>
                    <div className="text-center border-x border-white/10">
                      <div className="text-xs text-slate-500 mb-1">After</div>
                      <div className="text-sm font-bold text-amber-500">{story.stats.after}</div>
                    </div>
                    <div className="text-center border-r border-white/10">
                      <div className="text-xs text-slate-500 mb-1">Growth</div>
                      <div className="text-sm font-bold text-green-500">+{story.stats.growth}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-slate-500 mb-1">Timeline</div>
                      <div className="text-sm font-bold">{story.stats.timeframe}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonial Placeholder */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Hear From Our <span className="text-amber-500">Clients</span></h2>
            <p className="text-slate-400">Watch video testimonials from contractors who've experienced the EliteLeads difference.</p>
          </div>
          
          <div className="glass-morphism rounded-3xl overflow-hidden border border-white/10 aspect-video flex items-center justify-center bg-slate-900">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-amber-500/30 transition-colors">
                <svg className="w-8 h-8 text-amber-500 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p className="text-slate-500 text-sm">Video testimonials coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready to Write Your <span className="text-amber-500">Success Story</span>?
          </h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Join the hundreds of contractors who have transformed their businesses with EliteLeads.
          </p>
          <Link 
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-amber-500/25"
          >
            START YOUR SUCCESS STORY
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
