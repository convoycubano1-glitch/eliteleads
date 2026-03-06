import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import TrackingTimeline from '../components/TrackingTimeline';
import StatusBadge from '../components/StatusBadge';
import { LeadTracking, STATUS_CONFIG, EMAIL_SEQUENCE_CONFIG } from '../types/tracking';
import { getLeadByTrackingId } from '../services/firebase';

const ClientTracking: React.FC = () => {
  const { trackingId } = useParams<{ trackingId: string }>();
  const [lead, setLead] = useState<LeadTracking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLead = async () => {
      if (!trackingId) {
        setError('No tracking ID provided');
        setLoading(false);
        return;
      }

      try {
        const leadData = await getLeadByTrackingId(trackingId);
        if (leadData) {
          setLead(leadData);
        } else {
          setError('Tracking ID not found. Please check your email for the correct link.');
        }
      } catch (err) {
        console.error('Error fetching lead:', err);
        setError('Unable to load tracking information. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [trackingId]);

  // Demo data for preview
  const demoLead: LeadTracking = {
    id: 'demo-123',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '(786) 555-1234',
    company: 'Smith Roofing Co.',
    industry: 'Roofing',
    status: 'strategy',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
    emailSequence: [
      { type: 'welcome', sent: true, sentAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { type: 'strategy', sent: true, sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }
    ],
    timeline: [
      { step: 'received', title: 'Lead Received', description: 'Form submitted', completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { step: 'analysis', title: 'Analysis', description: 'Completed', completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }
    ],
    aiStrategy: 'Focus on Google Local Services Ads combined with targeted Facebook campaigns...'
  };

  const displayLead = lead || (trackingId === 'demo' ? demoLead : null);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Loading your tracking information...</p>
        </div>
      </div>
    );
  }

  if (error || !displayLead) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24">
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-3xl font-bold mb-4">Tracking Not Found</h1>
          <p className="text-slate-400 mb-8">
            {error || 'We couldn\'t find a tracking record with this ID.'}
          </p>
          <Link 
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-3 rounded-xl font-bold transition-all"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const currentConfig = STATUS_CONFIG.find(s => s.id === displayLead.status);
  const completedEmails = displayLead.emailSequence.filter(e => e.sent).length;
  const totalEmails = EMAIL_SEQUENCE_CONFIG.length;

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Tracking ID: {trackingId}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Welcome, <span className="gradient-text">{displayLead.name}</span>!
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Track the progress of your lead generation campaign for <strong className="text-white">{displayLead.company}</strong>
            </p>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Current Status */}
            <div className="glass-morphism rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-2xl">
                  {currentConfig?.icon}
                </div>
                <div>
                  <p className="text-sm text-slate-500">Current Status</p>
                  <StatusBadge status={displayLead.status} size="md" />
                </div>
              </div>
              <p className="text-slate-400 text-sm">{currentConfig?.description}</p>
            </div>

            {/* Email Sequence */}
            <div className="glass-morphism rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl">
                  📧
                </div>
                <div>
                  <p className="text-sm text-slate-500">Emails Sent</p>
                  <p className="text-2xl font-bold text-white">{completedEmails}/{totalEmails}</p>
                </div>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${(completedEmails / totalEmails) * 100}%` }}
                />
              </div>
            </div>

            {/* Assigned Specialist */}
            <div className="glass-morphism rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                    NA
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Your Specialist</p>
                  <p className="text-lg font-bold text-white">Neiver Alvarez</p>
                </div>
              </div>
              <div className="flex gap-2">
                <a 
                  href="https://wa.me/17865432478"
                  className="flex-1 py-2 px-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-sm font-medium rounded-lg text-center transition-colors"
                >
                  💬 WhatsApp
                </a>
                <a 
                  href="tel:+17869876934"
                  className="flex-1 py-2 px-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-sm font-medium rounded-lg text-center transition-colors"
                >
                  📞 Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="glass-morphism rounded-2xl p-8 border border-white/5">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="text-3xl">📍</span>
                Your Journey
              </h2>
              <TrackingTimeline lead={displayLead} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="glass-morphism rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span>⚡</span> Quick Actions
              </h3>
              <div className="space-y-3">
                <a 
                  href="https://wa.me/17865432478?text=Hi! I'm checking on my lead generation campaign status."
                  className="flex items-center gap-3 p-3 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl transition-colors group"
                >
                  <span className="text-xl">💬</span>
                  <div>
                    <p className="font-medium text-emerald-400 group-hover:text-emerald-300">Chat on WhatsApp</p>
                    <p className="text-xs text-slate-500">Get instant support</p>
                  </div>
                </a>
                <a 
                  href="tel:+17869876934"
                  className="flex items-center gap-3 p-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl transition-colors group"
                >
                  <span className="text-xl">📞</span>
                  <div>
                    <p className="font-medium text-blue-400 group-hover:text-blue-300">Schedule a Call</p>
                    <p className="text-xs text-slate-500">Talk to your specialist</p>
                  </div>
                </a>
                <a 
                  href="mailto:info@roofingleads.space"
                  className="flex items-center gap-3 p-3 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 rounded-xl transition-colors group"
                >
                  <span className="text-xl">📧</span>
                  <div>
                    <p className="font-medium text-purple-400 group-hover:text-purple-300">Send Email</p>
                    <p className="text-xs text-slate-500">We respond within 2 hours</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Email History */}
            <div className="glass-morphism rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span>📬</span> Email Updates
              </h3>
              <div className="space-y-3">
                {displayLead.emailSequence
                  .filter(e => e.sent)
                  .map((email, index) => {
                    const config = EMAIL_SEQUENCE_CONFIG.find(c => c.type === email.type);
                    return (
                      <div key={index} className="flex items-start gap-3 p-3 bg-slate-800/50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{config?.subject.split(',')[0]}</p>
                          <p className="text-xs text-slate-500">
                            Sent {email.sentAt ? new Date(email.sentAt).toLocaleDateString() : 'recently'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                
                {displayLead.emailSequence.filter(e => e.sent).length === 0 && (
                  <p className="text-slate-500 text-sm text-center py-4">
                    No emails sent yet. Check back soon!
                  </p>
                )}
              </div>
            </div>

            {/* What's Next */}
            <div className="glass-morphism rounded-2xl p-6 border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-amber-400">
                <span>🎯</span> What's Next?
              </h3>
              {displayLead.status === 'strategy' && (
                <div>
                  <p className="text-slate-300 text-sm mb-4">
                    Your marketing strategy is ready! Schedule a call to review it with our expert.
                  </p>
                  <a 
                    href="https://wa.me/17865432478?text=Hi! I'd like to schedule a call to review my marketing strategy."
                    className="block w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-center transition-colors"
                  >
                    Schedule Strategy Call
                  </a>
                </div>
              )}
              {displayLead.status === 'received' && (
                <p className="text-slate-300 text-sm">
                  We're analyzing your market and competition. Your strategy will be ready within 24 hours!
                </p>
              )}
              {displayLead.status === 'analysis' && (
                <p className="text-slate-300 text-sm">
                  Our AI is crunching the numbers. You'll receive your personalized strategy soon!
                </p>
              )}
              {displayLead.status === 'consultation' && (
                <p className="text-slate-300 text-sm">
                  Time to hop on a call! Let's discuss your custom lead generation plan.
                </p>
              )}
            </div>

            {/* Documents Checklist */}
            <div className="glass-morphism rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span>📋</span> Checklist
              </h3>
              <div className="space-y-2">
                {[
                  { label: 'Submit lead form', done: true },
                  { label: 'Review AI strategy', done: displayLead.status !== 'received' && displayLead.status !== 'analysis' },
                  { label: 'Schedule consultation', done: ['proposal', 'contract', 'live', 'results'].includes(displayLead.status) },
                  { label: 'Review proposal', done: ['contract', 'live', 'results'].includes(displayLead.status) },
                  { label: 'Sign contract', done: ['live', 'results'].includes(displayLead.status) },
                  { label: 'Campaign goes live', done: displayLead.status === 'results' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${item.done ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                      {item.done && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm ${item.done ? 'text-slate-300 line-through' : 'text-slate-400'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Need Help Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="glass-morphism rounded-2xl p-8 border border-white/5 text-center">
          <h3 className="text-2xl font-bold mb-2">Have Questions?</h3>
          <p className="text-slate-400 mb-6">
            Our team is here to help you every step of the way.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://wa.me/17865432478"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
            <a 
              href="mailto:info@roofingleads.space"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-colors"
            >
              📧 Send Email
            </a>
            <a 
              href="tel:+17869876934"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-colors"
            >
              📞 +1 (786) 987-6934
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientTracking;
