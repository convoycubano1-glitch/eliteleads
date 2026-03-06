import React from 'react';
import { Link } from 'react-router-dom';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/5 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="text-slate-400">
              Last updated: January 23, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">⚠️</span>
              <div>
                <h3 className="text-lg font-bold text-amber-400 mb-2">IMPORTANT NOTICE</h3>
                <p className="text-slate-300 text-sm">
                  BY USING OUR PLATFORM, YOU ACKNOWLEDGE THAT <strong className="text-white">WE PROVIDE ACCESS TO OPPORTUNITIES, NOT BUSINESS OUTCOMES</strong>. 
                  EliteLeads is a technology platform that connects contractors with potential customers. We do not guarantee sales, revenue, project completion, 
                  or any specific business results. Please read these terms carefully before using our services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-morphism rounded-3xl p-8 md:p-12 border border-white/5">
            <div className="prose prose-invert prose-slate max-w-none">
              
              {/* Section 1 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">1. Agreement to Terms</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  These Terms of Service ("Terms") constitute a legally binding agreement between you ("Client," "Contractor," "you," or "your") and 
                  EliteLeads Marketing LLC ("Company," "Platform," "we," "us," or "our") concerning your access to and use of our website, 
                  services, tools, and platform.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of these terms, 
                  you may not access our services.
                </p>
              </div>

              {/* Section 2 - NO GUARANTEE OF RESULTS */}
              <div className="mb-10 bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-red-400">🛡️ 2. No Guarantee of Results</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">ELITELEADS PROVIDES ACCESS TO OPPORTUNITIES AND SYSTEMS, NOT OUTCOMES.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>We do not guarantee sales, revenue, closed deals, or project completion</li>
                  <li>We do not guarantee any specific number of leads, quality of leads, or conversion rates</li>
                  <li>Lead quality and conversion depend on factors outside our control, including your sales process, pricing, availability, and customer service</li>
                  <li>Past performance and case studies do not guarantee future results</li>
                  <li>All estimates, projections, and ROI calculations are for informational purposes only and are not guarantees</li>
                </ul>
                <p className="text-slate-400 text-sm mt-4 italic">
                  You acknowledge that business success depends on many variables and that EliteLeads cannot be held responsible for your business outcomes.
                </p>
              </div>

              {/* Section 3 - INDEPENDENT CONTRACTORS */}
              <div className="mb-10 bg-blue-500/5 border border-blue-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-blue-400">🛡️ 3. Independent Contractor Relationship</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">WE ARE NOT A PARTY TO ANY AGREEMENT BETWEEN CONTRACTORS AND CUSTOMERS.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>EliteLeads is a technology platform that facilitates connections between contractors and potential customers</li>
                  <li>Any contract, agreement, or arrangement between you and a customer is strictly between those parties</li>
                  <li>We are not responsible for the performance, quality, timeliness, or legality of any work performed by contractors</li>
                  <li>We are not liable for any disputes, claims, damages, or issues arising from contractor-customer relationships</li>
                  <li>Contractors are solely responsible for their own business operations, employees, and subcontractors</li>
                </ul>
              </div>

              {/* Section 4 - NO EMPLOYMENT/AGENCY */}
              <div className="mb-10 bg-purple-500/5 border border-purple-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-purple-400">🛡️ 4. No Employment, Partnership, or Agency</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">NOTHING IN THESE TERMS CREATES AN EMPLOYMENT, PARTNERSHIP, JOINT VENTURE, OR AGENCY RELATIONSHIP.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>You are not an employee, partner, joint venturer, or agent of EliteLeads</li>
                  <li>You have no authority to bind EliteLeads to any contracts or obligations</li>
                  <li>We are not responsible for your tax obligations, insurance, licenses, or compliance requirements</li>
                  <li>Your relationship with EliteLeads is limited to that of a platform user and service subscriber</li>
                </ul>
              </div>

              {/* Section 5 - PAYMENT NON-REFUNDABLE */}
              <div className="mb-10 bg-orange-500/5 border border-orange-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-orange-400">🛡️ 5. Payment Terms & Non-Refundable Policy</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">ALL SETUP FEES, SUBSCRIPTION PAYMENTS, AND SERVICE CHARGES ARE NON-REFUNDABLE.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>All fees are due in advance and are non-refundable under any circumstances</li>
                  <li>This includes but is not limited to: setup fees, monthly subscriptions, lead packages, landing page fees, and any add-on services</li>
                  <li>You agree not to dispute or chargeback any authorized payments</li>
                  <li>Disputed chargebacks may result in collection action, reporting to credit bureaus, and legal fees</li>
                  <li>We reserve the right to suspend services immediately for payment failures</li>
                  <li>Cancellation must be submitted 30 days before the next billing cycle; no prorated refunds will be issued</li>
                </ul>
              </div>

              {/* Section 6 - LEAD OWNERSHIP */}
              <div className="mb-10 bg-green-500/5 border border-green-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-green-400">🛡️ 6. Lead Ownership & License</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">LEADS REMAIN THE PROPERTY OF ELITELEADS AND ARE LICENSED, NOT SOLD.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>All leads generated through our platform remain the intellectual property of EliteLeads</li>
                  <li>You receive a limited, non-exclusive license to use lead information for the purpose of providing your services</li>
                  <li>You may not resell, redistribute, share, or transfer leads to third parties</li>
                  <li>EliteLeads reserves the right to reassign, resell, or monetize leads at our discretion</li>
                  <li>Upon termination of your account, your license to use leads immediately terminates</li>
                  <li>Lead exclusivity is not guaranteed unless explicitly stated in a separate written agreement</li>
                </ul>
              </div>

              {/* Section 7 - NO EXCLUSIVITY */}
              <div className="mb-10 bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-cyan-400">🛡️ 7. No Exclusivity Unless Stated</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">EXCLUSIVITY IS NOT GUARANTEED UNLESS EXPLICITLY AGREED IN WRITING.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Unless a separate written exclusivity agreement is signed, leads and services are non-exclusive</li>
                  <li>EliteLeads may work with multiple contractors in the same area and industry</li>
                  <li>Territory, zip codes, or market exclusivity requires a separate premium agreement</li>
                  <li>Marketing materials and case studies may be used across multiple clients</li>
                </ul>
              </div>

              {/* Section 8 - COMPLIANCE RESPONSIBILITY */}
              <div className="mb-10 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-yellow-400">🛡️ 8. Compliance Responsibility</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">YOU ARE SOLELY RESPONSIBLE FOR LOCAL COMPLIANCE, LICENSING, AND REGULATIONS.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>You are responsible for maintaining all required business licenses, permits, and certifications</li>
                  <li>You are responsible for compliance with all local, state, and federal laws and regulations</li>
                  <li>You are responsible for proper insurance coverage for your business operations</li>
                  <li>You are responsible for compliance with advertising, telemarketing, and consumer protection laws</li>
                  <li>EliteLeads is not responsible for verifying your compliance status</li>
                  <li>You agree to provide proof of licensing and insurance upon request</li>
                </ul>
              </div>

              {/* Section 9 - DATA USAGE & AI */}
              <div className="mb-10 bg-pink-500/5 border border-pink-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-pink-400">🛡️ 9. Data Usage & AI Processing</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">BY USING THE PLATFORM, YOU CONSENT TO DATA PROCESSING, AI ANALYSIS, AND AUTOMATION.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>You consent to the collection, storage, and processing of all data you provide or generate on the platform</li>
                  <li>You consent to the use of artificial intelligence and machine learning to analyze data and optimize services</li>
                  <li>You consent to automated communications, including emails, SMS, and notifications</li>
                  <li>Data may be used to improve our platform, train AI models, and develop new features</li>
                  <li>Aggregated and anonymized data may be used for marketing, benchmarking, and research purposes</li>
                  <li>You grant EliteLeads a perpetual license to use feedback, suggestions, and improvements you provide</li>
                </ul>
              </div>

              {/* Section 10 - INDEMNIFICATION */}
              <div className="mb-10 bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-red-400">🛡️ 10. Indemnification</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">YOU AGREE TO HOLD THE PLATFORM HARMLESS FROM ANY CLAIMS ARISING FROM YOUR SERVICES.</strong>
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  You agree to indemnify, defend, and hold harmless EliteLeads Marketing LLC, its officers, directors, employees, agents, 
                  contractors, and affiliates from and against any and all claims, damages, obligations, losses, liabilities, costs, 
                  debts, and expenses (including attorney's fees) arising from:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Your use of and access to the platform and services</li>
                  <li>Your violation of any term of these Terms of Service</li>
                  <li>Your violation of any third-party right, including intellectual property or privacy rights</li>
                  <li>Any claim related to work performed by you or your company for customers obtained through our platform</li>
                  <li>Any claim that your services caused damage to a third party</li>
                  <li>Any regulatory action or fine related to your business operations</li>
                </ul>
              </div>

              {/* Section 11 - JURISDICTION & ARBITRATION */}
              <div className="mb-10 bg-slate-500/5 border border-slate-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-slate-300">🛡️ 11. Jurisdiction & Arbitration</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">ALL DISPUTES SHALL BE RESOLVED BY BINDING ARBITRATION.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>These Terms shall be governed by the laws of the State of Florida</li>
                  <li>Any dispute, controversy, or claim arising out of or relating to these Terms shall be settled by binding arbitration</li>
                  <li>Arbitration shall be conducted in Miami-Dade County, Florida under the rules of the American Arbitration Association</li>
                  <li>The arbitrator's decision shall be final and binding and may be entered as a judgment in any court of competent jurisdiction</li>
                  <li>You waive any right to participate in a class action lawsuit or class-wide arbitration</li>
                  <li>Each party shall bear its own costs; the prevailing party may recover reasonable attorney's fees</li>
                </ul>
              </div>

              {/* Section 12 - Description of Services */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">12. Description of Services</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  EliteLeads provides technology and marketing services for home service contractors, including but not limited to:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Lead generation and delivery systems</li>
                  <li>Landing page creation and hosting</li>
                  <li>AI-powered tools and calculators</li>
                  <li>Marketing analytics and reporting</li>
                  <li>CRM integration and automation</li>
                  <li>Digital marketing consulting</li>
                </ul>
              </div>

              {/* Section 13 - User Accounts */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">13. User Accounts</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  When you create an account with us, you must provide accurate, complete, and current information. You are responsible for:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Maintaining the confidentiality of your account credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                  <li>Keeping your contact information updated</li>
                </ul>
                <p className="text-slate-300 leading-relaxed mt-4">
                  We reserve the right to suspend or terminate accounts that violate these Terms without refund.
                </p>
              </div>

              {/* Section 14 - Acceptable Use */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">14. Acceptable Use</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  You agree not to:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Use our services for any unlawful purpose</li>
                  <li>Share lead information with third parties</li>
                  <li>Resell or redistribute leads</li>
                  <li>Harass or abuse homeowners who submit leads</li>
                  <li>Attempt to reverse-engineer our systems</li>
                  <li>Use automated bots without permission</li>
                  <li>Misrepresent your business or services</li>
                  <li>Provide false information on your profile or landing pages</li>
                </ul>
              </div>

              {/* Section 15 - Intellectual Property */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">15. Intellectual Property</h2>
                <p className="text-slate-300 leading-relaxed">
                  All content, features, and functionality of our services, including but not limited to text, graphics, logos, 
                  software, AI models, algorithms, and tools, are the exclusive property of EliteLeads and are protected by 
                  copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create 
                  derivative works without our express written consent.
                </p>
              </div>

              {/* Section 16 - Disclaimer of Warranties */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">16. Disclaimer of Warranties</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>We do not warrant that our services will be uninterrupted, secure, or error-free</li>
                  <li>We do not warrant that leads will result in completed projects or sales</li>
                  <li>We do not warrant the accuracy of AI-generated content, estimates, or recommendations</li>
                  <li>We disclaim all warranties of merchantability, fitness for a particular purpose, and non-infringement</li>
                </ul>
              </div>

              {/* Section 17 - Limitation of Liability */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">17. Limitation of Liability</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, ELITELEADS SHALL NOT BE LIABLE FOR:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                  <li>Any loss of profits, revenue, business opportunities, or goodwill</li>
                  <li>Any damages arising from your reliance on our services or content</li>
                  <li>Any damages arising from actions or omissions of customers you connect with through our platform</li>
                </ul>
                <p className="text-slate-300 leading-relaxed mt-4">
                  Our total liability for any claims under these Terms shall not exceed the amount you paid us in the 12 months preceding the claim.
                </p>
              </div>

              {/* Section 18 - Termination */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">18. Termination</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Either party may terminate the service agreement:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>With 30 days written notice for any reason</li>
                  <li>Immediately upon material breach of these Terms</li>
                  <li>Immediately if required by law</li>
                </ul>
                <p className="text-slate-300 leading-relaxed mt-4">
                  Upon termination: (a) your access to our services will cease immediately, (b) no refunds will be issued for 
                  unused services, (c) your license to use leads terminates, and (d) provisions that by their nature should 
                  survive will remain in effect including indemnification, limitation of liability, and arbitration clauses.
                </p>
              </div>

              {/* Section 19 - Changes to Terms */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">19. Changes to Terms</h2>
                <p className="text-slate-300 leading-relaxed">
                  We reserve the right to modify these Terms at any time. We will provide notice of significant changes 
                  by posting the updated Terms on our website. Your continued use of our services after such changes 
                  constitutes acceptance of the new Terms. It is your responsibility to review these Terms periodically.
                </p>
              </div>

              {/* Section 20 - Severability */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">20. Severability</h2>
                <p className="text-slate-300 leading-relaxed">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited 
                  or eliminated to the minimum extent necessary so that the remaining provisions shall remain in full force and effect.
                </p>
              </div>

              {/* Section 21 - Entire Agreement */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">21. Entire Agreement</h2>
                <p className="text-slate-300 leading-relaxed">
                  These Terms, together with our Privacy Policy and any separate Service Agreements, constitute the entire 
                  agreement between you and EliteLeads regarding your use of our services and supersede all prior 
                  agreements and understandings.
                </p>
              </div>

              {/* Section 22 - Contact */}
              <div>
                <h2 className="text-2xl font-bold mb-4 text-amber-500">22. Contact Information</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  For questions about these Terms, please contact us:
                </p>
                <ul className="text-slate-300 space-y-2">
                  <li><strong>Email:</strong> legal@eliteleads.com</li>
                  <li><strong>Phone:</strong> +1 800-GROW-NOW</li>
                  <li><strong>Address:</strong> EliteLeads Marketing LLC, 123 Marketing Blvd, Miami, FL 33101</li>
                </ul>
              </div>

            </div>
          </div>

          {/* Summary Box */}
          <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">📋 Key Points Summary</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-red-400">✗</span>
                <span className="text-slate-400">No guaranteed results or sales</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-400">✗</span>
                <span className="text-slate-400">No refunds on any payments</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400">⚡</span>
                <span className="text-slate-400">We provide opportunities, not outcomes</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400">⚡</span>
                <span className="text-slate-400">Leads are licensed, not sold</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400">🔒</span>
                <span className="text-slate-400">You're responsible for your compliance</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400">🔒</span>
                <span className="text-slate-400">Disputes resolved by arbitration</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link to="/" className="text-amber-500 hover:text-amber-400 font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
