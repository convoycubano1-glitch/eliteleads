import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ContractorProfile, ContractorLead, NICHE_CONFIGS } from '../types';
import { getContractorBySlug, getContractorLeads, getContractorStats, updateLeadStatus } from '../services/contractorService';

const ContractorDashboard: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [contractor, setContractor] = useState<ContractorProfile | null>(null);
  const [leads, setLeads] = useState<ContractorLead[]>([]);
  const [stats, setStats] = useState({ totalLeads: 0, newLeads: 0, conversionRate: 0, viewCount: 0 });
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<ContractorLead | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    const loadData = async () => {
      if (!slug) return;

      const [contractorData, leadsData, statsData] = await Promise.all([
        getContractorBySlug(slug),
        getContractorLeads(slug),
        getContractorStats(slug)
      ]);

      if (contractorData) {
        setContractor(contractorData);
        setLeads(leadsData);
        setStats(statsData);
      }

      setLoading(false);
    };

    loadData();
  }, [slug]);

  const handleStatusChange = async (leadId: string, newStatus: ContractorLead['status']) => {
    const success = await updateLeadStatus(leadId, newStatus);
    if (success) {
      setLeads(prev => prev.map(lead => 
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      ));
    }
  };

  const filteredLeads = filterStatus === 'all' 
    ? leads 
    : leads.filter(lead => lead.status === filterStatus);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'contacted': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'qualified': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'quoted': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'won': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'lost': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!contractor) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Dashboard Not Found</h1>
          <p className="text-slate-400 mb-8">This contractor page doesn't exist.</p>
          <Link to="/create-landing" className="px-6 py-3 bg-amber-500 text-white font-bold rounded-xl">
            Create Your Free Page
          </Link>
        </div>
      </div>
    );
  }

  const config = NICHE_CONFIGS[contractor.niche];
  const primaryColor = contractor.primaryColor || config?.color || '#f59e0b';

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-slate-700/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">{contractor.businessName}</h1>
            <p className="text-slate-400">Dashboard</p>
          </div>
          <div className="flex gap-3">
            <a
              href={`/p/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Landing Page
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(`https://roofingleads.space/p/${slug}`)}
              className="px-4 py-2 text-white rounded-lg transition-colors"
              style={{ backgroundColor: primaryColor }}
            >
              Copy Link
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <p className="text-slate-400 text-sm mb-1">Total Leads</p>
            <p className="text-3xl font-bold text-white">{stats.totalLeads}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-blue-500/30">
            <p className="text-slate-400 text-sm mb-1">New Leads</p>
            <p className="text-3xl font-bold text-blue-400">{stats.newLeads}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <p className="text-slate-400 text-sm mb-1">Page Views</p>
            <p className="text-3xl font-bold text-white">{stats.viewCount}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-green-500/30">
            <p className="text-slate-400 text-sm mb-1">Conversion Rate</p>
            <p className="text-3xl font-bold text-green-400">{stats.conversionRate.toFixed(1)}%</p>
          </div>
        </div>

        {/* Leads Section */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
          <div className="p-6 border-b border-slate-700/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-xl font-bold text-white">Your Leads</h2>
            <div className="flex gap-2 flex-wrap">
              {['all', 'new', 'contacted', 'qualified', 'quoted', 'won', 'lost'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1 rounded-full text-sm capitalize transition-colors ${
                    filterStatus === status 
                      ? 'bg-amber-500 text-white' 
                      : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {filteredLeads.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-slate-700/50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">No leads yet</h3>
              <p className="text-slate-400 mb-4">Share your landing page to start receiving leads!</p>
              <button
                onClick={() => navigator.clipboard.writeText(`https://roofingleads.space/p/${slug}`)}
                className="px-4 py-2 text-white rounded-lg transition-colors"
                style={{ backgroundColor: primaryColor }}
              >
                Copy Your Page Link
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Lead</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Project</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Budget</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {filteredLeads.map(lead => (
                    <tr key={lead.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-white font-medium">{lead.name}</p>
                          <p className="text-slate-400 text-sm">{lead.email}</p>
                          <p className="text-slate-500 text-sm">{lead.phone}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-white">{lead.projectType}</p>
                        {lead.projectDescription && (
                          <p className="text-slate-400 text-sm line-clamp-2">{lead.projectDescription.substring(0, 60)}...</p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-white">{lead.estimatedBudget || '-'}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-slate-400 text-sm">{formatDate(lead.createdAt)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={lead.status}
                          onChange={(e) => lead.id && handleStatusChange(lead.id, e.target.value as ContractorLead['status'])}
                          className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(lead.status)} bg-transparent focus:outline-none cursor-pointer`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="quoted">Quoted</option>
                          <option value="won">Won</option>
                          <option value="lost">Lost</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <a
                            href={`tel:${lead.phone}`}
                            className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors"
                            title="Call"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                          </a>
                          <a
                            href={`mailto:${lead.email}`}
                            className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                            title="Email"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </a>
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="p-2 bg-slate-500/20 text-slate-400 rounded-lg hover:bg-slate-500/30 transition-colors"
                            title="View Details"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <span className="text-xl">📱</span>
              </div>
              <h3 className="font-semibold text-white">Share on Social</h3>
            </div>
            <p className="text-slate-400 text-sm">Post your landing page link on Facebook, Instagram, and LinkedIn to attract more leads.</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-xl">⚡</span>
              </div>
              <h3 className="font-semibold text-white">Respond Fast</h3>
            </div>
            <p className="text-slate-400 text-sm">Leads contacted within 5 minutes are 9x more likely to convert. Speed matters!</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <span className="text-xl">📊</span>
              </div>
              <h3 className="font-semibold text-white">Track Status</h3>
            </div>
            <p className="text-slate-400 text-sm">Update lead status to track your sales pipeline and measure conversion rates.</p>
          </div>
        </div>

        {/* Upgrade CTA */}
        <div 
          className="mt-8 rounded-xl p-8 text-center"
          style={{ 
            background: `linear-gradient(135deg, ${primaryColor}30 0%, transparent 100%)`,
            border: `1px solid ${primaryColor}40`
          }}
        >
          <h3 className="text-2xl font-bold text-white mb-2">Want More Leads?</h3>
          <p className="text-slate-300 mb-6">
            Upgrade to Premium and get access to exclusive, pre-qualified leads in your area.
          </p>
          <a
            href="https://calendly.com/convoycubano/roofing-lead"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 text-white font-bold rounded-xl transition-all hover:opacity-90"
            style={{ backgroundColor: primaryColor }}
          >
            Book a Demo Call →
          </a>
        </div>
      </main>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Lead Details</h3>
              <button
                onClick={() => setSelectedLead(null)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-slate-400 text-sm">Name</p>
                <p className="text-white text-lg">{selectedLead.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-sm">Phone</p>
                  <a href={`tel:${selectedLead.phone}`} className="text-amber-400 hover:underline">{selectedLead.phone}</a>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Email</p>
                  <a href={`mailto:${selectedLead.email}`} className="text-amber-400 hover:underline">{selectedLead.email}</a>
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Project Type</p>
                <p className="text-white">{selectedLead.projectType}</p>
              </div>
              {selectedLead.projectDescription && (
                <div>
                  <p className="text-slate-400 text-sm">Project Description</p>
                  <p className="text-white">{selectedLead.projectDescription}</p>
                </div>
              )}
              {selectedLead.estimatedBudget && (
                <div>
                  <p className="text-slate-400 text-sm">Estimated Budget</p>
                  <p className="text-white">{selectedLead.estimatedBudget}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                {selectedLead.city && (
                  <div>
                    <p className="text-slate-400 text-sm">City</p>
                    <p className="text-white">{selectedLead.city}</p>
                  </div>
                )}
                {selectedLead.zipCode && (
                  <div>
                    <p className="text-slate-400 text-sm">Zip Code</p>
                    <p className="text-white">{selectedLead.zipCode}</p>
                  </div>
                )}
              </div>
              <div>
                <p className="text-slate-400 text-sm">Preferred Contact</p>
                <p className="text-white capitalize">{selectedLead.preferredContactMethod}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Received</p>
                <p className="text-white">{formatDate(selectedLead.createdAt)}</p>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex gap-3">
              <a
                href={`tel:${selectedLead.phone}`}
                className="flex-1 py-3 bg-green-500 text-white font-bold rounded-xl text-center hover:bg-green-600 transition-colors"
              >
                📞 Call Now
              </a>
              <a
                href={`mailto:${selectedLead.email}`}
                className="flex-1 py-3 bg-blue-500 text-white font-bold rounded-xl text-center hover:bg-blue-600 transition-colors"
              >
                ✉️ Send Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractorDashboard;
