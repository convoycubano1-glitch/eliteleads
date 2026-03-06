import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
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
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-slate-400">
              Last updated: January 23, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-morphism rounded-3xl p-8 md:p-12 border border-white/5">
            <div className="prose prose-invert prose-slate max-w-none">
              
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">1. Introduction</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  EliteLeads Marketing ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
                </p>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">2. Information We Collect</h2>
                
                <h3 className="text-lg font-bold mb-3 text-white">Personal Data</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We may collect personally identifiable information, such as:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2 mb-6">
                  <li>Name and company name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Business information (industry, revenue range)</li>
                  <li>Service area and location</li>
                </ul>

                <h3 className="text-lg font-bold mb-3 text-white">Derivative Data</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Our servers automatically collect information when you access the site, including:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Pages visited and time spent</li>
                  <li>Referring website addresses</li>
                </ul>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">3. How We Use Your Information</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Provide, operate, and maintain our services</li>
                  <li>Generate and deliver qualified leads to our clients</li>
                  <li>Improve and personalize user experience</li>
                  <li>Understand how users interact with our website</li>
                  <li>Develop new products, services, and features</li>
                  <li>Communicate with you for customer service and updates</li>
                  <li>Send marketing and promotional communications (with your consent)</li>
                  <li>Process payments and transactions</li>
                  <li>Prevent fraudulent activity and ensure security</li>
                </ul>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">4. Disclosure of Your Information</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We may share your information in the following situations:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li><strong>With Contractors:</strong> Lead information is shared with our contractor clients who have purchased leads in your service area.</li>
                  <li><strong>Service Providers:</strong> We may share your information with third-party vendors who perform services on our behalf.</li>
                  <li><strong>Business Transfers:</strong> In connection with any merger, acquisition, or sale of company assets.</li>
                  <li><strong>Legal Requirements:</strong> If required by law or to protect our rights and safety.</li>
                </ul>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">5. Cookies and Tracking Technologies</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to track activity on our website. Cookies are files with a small amount of data that may include an anonymous unique identifier.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.
                </p>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">6. Data Security</h2>
                <p className="text-slate-300 leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">7. Your Rights</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Depending on your location, you may have certain rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>Right to access your personal data</li>
                  <li>Right to rectify inaccurate information</li>
                  <li>Right to erasure ("right to be forgotten")</li>
                  <li>Right to restrict processing</li>
                  <li>Right to data portability</li>
                  <li>Right to object to processing</li>
                  <li>Right to withdraw consent</li>
                </ul>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">8. California Privacy Rights</h2>
                <p className="text-slate-300 leading-relaxed">
                  California residents have specific rights under the California Consumer Privacy Act (CCPA). You have the right to request disclosure of what personal information we collect, request deletion of your information, and opt-out of the sale of your personal information.
                </p>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">9. Children's Privacy</h2>
                <p className="text-slate-300 leading-relaxed">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you become aware that a child has provided us with personal information, please contact us.
                </p>
              </div>

              <div className="mb-10 bg-pink-500/5 border border-pink-500/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-pink-400">🛡️ 10. AI Processing & Automation</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  <strong className="text-white">BY USING OUR PLATFORM, YOU CONSENT TO AI PROCESSING AND AUTOMATION.</strong>
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                  <li>We use artificial intelligence and machine learning to analyze data, generate estimates, and provide recommendations</li>
                  <li>Your data may be used to train and improve our AI models and algorithms</li>
                  <li>Automated systems may be used for communications, lead scoring, and matching</li>
                  <li>AI-generated content, estimates, and recommendations are for informational purposes only and may not be accurate</li>
                  <li>We do not guarantee the accuracy of any AI-generated output</li>
                  <li>You consent to receiving automated communications including emails, SMS, and notifications</li>
                </ul>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4 text-amber-500">11. Changes to This Policy</h2>
                <p className="text-slate-300 leading-relaxed">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-amber-500">12. Contact Us</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  If you have questions about this Privacy Policy, please contact us:
                </p>
                <ul className="text-slate-300 space-y-2">
                  <li><strong>Email:</strong> privacy@eliteleads.com</li>
                  <li><strong>Phone:</strong> +1 800-GROW-NOW</li>
                  <li><strong>Address:</strong> EliteLeads Marketing LLC, 123 Marketing Blvd, Miami, FL 33101</li>
                </ul>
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

export default PrivacyPolicy;
