import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, DollarSign, Zap, Leaf } from 'lucide-react';
import { SolarSavingsCalculator } from '../components/SolarSavingsCalculator';
import { submitToolLead } from '../services/toolLeadService';

const SolarSavingsPage: React.FC = () => {
  const handleComplete = async (data: any) => {
    console.log('📋 Solar Savings Calculator - Submitting lead:', data.email);
    const result = await submitToolLead({
      toolType: 'solar_savings',
      niche: 'solar',
      contactInfo: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        zipCode: data.zipCode,
      },
      toolData: {
        monthlyBill: data.monthlyBill,
        roofType: data.roofType,
        shading: data.shading,
        result: data.result,
      },
    });
    console.log('📋 Solar Savings Calculator - Result:', result);
    if (!result.success) {
      console.warn('⚠️ Solar Savings lead may not have been saved properly');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/solar-installations" 
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Solar Installations
            </Link>
            <div className="flex items-center gap-2 text-yellow-500">
              <Sun className="w-6 h-6" />
              <span className="font-bold">SolarLeads</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            Free Solar Analysis Tool
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solar Savings Calculator
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Discover how much you could save by switching to solar energy. Get a personalized estimate based on your home.
          </p>
        </div>

        {/* Calculator */}
        <SolarSavingsCalculator onComplete={handleComplete} />

        {/* Benefits Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Instant Estimates</h3>
            <p className="text-slate-400 text-sm">
              Get accurate savings projections based on your actual energy usage and home profile.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Sun className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">30% Tax Credit</h3>
            <p className="text-slate-400 text-sm">
              See how federal incentives dramatically reduce your solar investment cost.
            </p>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 text-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Go Green</h3>
            <p className="text-slate-400 text-sm">
              See your environmental impact and help reduce carbon emissions.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 bg-slate-900/50 rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-2">How accurate is this calculator?</h3>
              <p className="text-slate-400 text-sm">
                Our estimates are based on industry averages and your specific inputs. A professional 
                assessment will provide exact numbers for your home.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">What is the 30% tax credit?</h3>
              <p className="text-slate-400 text-sm">
                The federal solar tax credit (ITC) allows you to deduct 30% of your solar installation 
                cost from your federal taxes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">How long does solar installation take?</h3>
              <p className="text-slate-400 text-sm">
                Most residential installations are completed in 1-3 days, though permitting 
                and inspection may add a few weeks.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">What if I move?</h3>
              <p className="text-slate-400 text-sm">
                Solar panels typically increase home value. Studies show homes with solar 
                sell for 4-6% more than comparable homes without.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/30 border-t border-white/10 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 EliteLeads. This tool provides estimates only.</p>
        </div>
      </footer>
    </div>
  );
};

export default SolarSavingsPage;
