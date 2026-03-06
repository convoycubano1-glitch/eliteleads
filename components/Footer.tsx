
import React from 'react';
import { Link } from 'react-router-dom';
import LiveActivityFeed from './LiveActivityFeed';

const Footer: React.FC = () => {
  return (
    <>
      {/* Live Activity Feed */}
      <LiveActivityFeed />
      
      <footer className="bg-slate-950 border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-black text-slate-950">R</div>
              <span className="text-xl font-bold tracking-tight">Roofing<span className="text-amber-500">Leads</span></span>
            </Link>
            <p className="text-slate-500 max-w-sm mb-8">
              Transforming the home services sector through advanced technology and results-based marketing.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500/20 transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-slate-400 rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/how-it-works" className="hover:text-amber-500 transition-colors">How it Works</Link></li>
              <li><Link to="/industries" className="hover:text-amber-500 transition-colors">Industries</Link></li>
              <li><Link to="/pricing" className="hover:text-amber-500 transition-colors">Pricing</Link></li>
              <li><Link to="/success-stories" className="hover:text-amber-500 transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="mailto:info@roofingleads.space" className="hover:text-amber-500 transition-colors">info@roofingleads.space</a></li>
              <li><a href="tel:+17869876934" className="hover:text-amber-500 transition-colors">+1 (786) 987-6934</a></li>
              <li><a href="https://wa.me/17865432478" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a></li>
              <li><a href="https://www.roofingleads.space" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">www.roofingleads.space</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 border-t border-white/5 pt-8">
          <p>© 2026 RoofingLeads by Neiver Alvarez. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-slate-400">Terms of Service</Link>
            <span className="hover:text-slate-400 cursor-pointer">Cookie Settings</span>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-[10px] text-slate-600 text-center max-w-4xl mx-auto leading-relaxed">
            <strong className="text-slate-500">DISCLAIMER:</strong> RoofingLeads/EliteLeads is a technology platform that provides access to opportunities and marketing systems, not guaranteed business outcomes. 
            We do not guarantee sales, revenue, leads, or project completion. All estimates, projections, and AI recommendations are for informational purposes only. 
            We are not a party to any agreement between contractors and customers. Contractors are independent and solely responsible for their own compliance, licensing, and service quality. 
            All payments are non-refundable. By using our platform, you agree to our <Link to="/terms-of-service" className="text-amber-500 hover:underline">Terms of Service</Link> and <Link to="/privacy-policy" className="text-amber-500 hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
