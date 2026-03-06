import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import Industries from './pages/Industries';
import Pricing from './pages/Pricing';
import SuccessStories from './pages/SuccessStories';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import ClientTracking from './pages/ClientTracking';
// Niche Landing Pages
import PoolLeads from './pages/niches/PoolLeads';
import ConstructionLeads from './pages/niches/ConstructionLeads';
import SolarLeads from './pages/niches/SolarLeads';
import HVACLeads from './pages/niches/HVACLeads';
import LandscapingLeads from './pages/niches/LandscapingLeads';
// Free Landing Page System
import CreateLanding from './pages/CreateLanding';
import ContractorLanding from './pages/ContractorLanding';
import ContractorDashboard from './pages/ContractorDashboard';
// Free Tools
import FreeRoofEstimate from './pages/FreeRoofEstimate';
import StormDamage from './pages/StormDamage';
import FinancingCheck from './pages/FinancingCheck';
import RoofScan from './pages/RoofScan';
// Pool & Spa Tools
import PoolCostPage from './pages/PoolCostPage';
import PoolQuizPage from './pages/PoolQuizPage';
import PoolChecklistPage from './pages/PoolChecklistPage';
import PoolSavingsPage from './pages/PoolSavingsPage';
// Construction Tools
import ConstructionEstimatorPage from './pages/ConstructionEstimatorPage';
import RenovationROIPage from './pages/RenovationROIPage';
import ConstructionChecklistPage from './pages/ConstructionChecklistPage';
import ConstructionFinancingPage from './pages/ConstructionFinancingPage';
// Solar Tools
import SolarSavingsPage from './pages/SolarSavingsPage';
import SolarQuizPage from './pages/SolarQuizPage';
import SolarChecklistPage from './pages/SolarChecklistPage';
import SolarFinancingPage from './pages/SolarFinancingPage';
// HVAC Tools
import HVACCostPage from './pages/HVACCostPage';
import HVACQuizPage from './pages/HVACQuizPage';
import HVACChecklistPage from './pages/HVACChecklistPage';
import HVACFinancingPage from './pages/HVACFinancingPage';
// Landscaping Tools
import LandscapingEstimatorPage from './pages/LandscapingEstimatorPage';
import LandscapingQuizPage from './pages/LandscapingQuizPage';
import LandscapingChecklistPage from './pages/LandscapingChecklistPage';
import LandscapingFinancingPage from './pages/LandscapingFinancingPage';
// AI Tools
import AIRoofEstimatePage from './pages/AIRoofEstimatePage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide Navbar and Footer on contractor landing pages
  const isContractorLanding = location.pathname.startsWith('/p/');

  const scrollToForm = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById('capture-form');
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById('capture-form');
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen selection:bg-amber-500/30">
      <ScrollToTop />
      {!isContractorLanding && <Navbar onCtaClick={scrollToForm} />}
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/tracking/:trackingId" element={<ClientTracking />} />
          {/* Niche Landing Pages */}
          <Route path="/pool-leads" element={<PoolLeads />} />
          <Route path="/pools" element={<PoolLeads />} />
          <Route path="/construction-leads" element={<ConstructionLeads />} />
          <Route path="/construction" element={<ConstructionLeads />} />
          <Route path="/solar-leads" element={<SolarLeads />} />
          <Route path="/solar" element={<SolarLeads />} />
          <Route path="/hvac-leads" element={<HVACLeads />} />
          <Route path="/hvac" element={<HVACLeads />} />
          <Route path="/landscaping-leads" element={<LandscapingLeads />} />
          <Route path="/landscaping" element={<LandscapingLeads />} />
          {/* Free Landing Page System */}
          <Route path="/create-landing" element={<CreateLanding />} />
          <Route path="/free-landing" element={<CreateLanding />} />
          <Route path="/p/:slug" element={<ContractorLanding />} />
          <Route path="/dashboard/:slug" element={<ContractorDashboard />} />
          {/* Free Tools */}
          <Route path="/free-roof-estimate" element={<FreeRoofEstimate />} />
          <Route path="/roof-calculator" element={<FreeRoofEstimate />} />
          <Route path="/storm-damage" element={<StormDamage />} />
          <Route path="/storm-check" element={<StormDamage />} />
          <Route path="/financing" element={<FinancingCheck />} />
          <Route path="/financing-check" element={<FinancingCheck />} />
          <Route path="/roof-scan" element={<RoofScan />} />
          <Route path="/ai-roof-scan" element={<RoofScan />} />
          <Route path="/ai-roof-estimate" element={<AIRoofEstimatePage />} />
          <Route path="/ai-analyzer" element={<AIRoofEstimatePage />} />
          {/* Pool & Spa Tools */}
          <Route path="/tools/pool-cost-calculator" element={<PoolCostPage />} />
          <Route path="/pool-calculator" element={<PoolCostPage />} />
          <Route path="/tools/pool-quiz" element={<PoolQuizPage />} />
          <Route path="/pool-quiz" element={<PoolQuizPage />} />
          <Route path="/tools/pool-checklist" element={<PoolChecklistPage />} />
          <Route path="/pool-checklist" element={<PoolChecklistPage />} />
          <Route path="/tools/pool-savings" element={<PoolSavingsPage />} />
          <Route path="/pool-savings" element={<PoolSavingsPage />} />
          {/* Construction Tools */}
          <Route path="/tools/construction-estimator" element={<ConstructionEstimatorPage />} />
          <Route path="/construction-estimator" element={<ConstructionEstimatorPage />} />
          <Route path="/tools/renovation-roi" element={<RenovationROIPage />} />
          <Route path="/renovation-roi" element={<RenovationROIPage />} />
          <Route path="/tools/construction-checklist" element={<ConstructionChecklistPage />} />
          <Route path="/construction-checklist" element={<ConstructionChecklistPage />} />
          <Route path="/tools/construction-financing" element={<ConstructionFinancingPage />} />
          <Route path="/construction-financing" element={<ConstructionFinancingPage />} />
          {/* Solar Tools */}
          <Route path="/tools/solar-savings" element={<SolarSavingsPage />} />
          <Route path="/solar-savings-calculator" element={<SolarSavingsPage />} />
          <Route path="/tools/solar-quiz" element={<SolarQuizPage />} />
          <Route path="/solar-quiz" element={<SolarQuizPage />} />
          <Route path="/tools/solar-checklist" element={<SolarChecklistPage />} />
          <Route path="/solar-checklist" element={<SolarChecklistPage />} />
          <Route path="/tools/solar-financing" element={<SolarFinancingPage />} />
          <Route path="/solar-financing" element={<SolarFinancingPage />} />
          {/* HVAC Tools */}
          <Route path="/tools/hvac-cost" element={<HVACCostPage />} />
          <Route path="/hvac-cost-calculator" element={<HVACCostPage />} />
          <Route path="/tools/hvac-quiz" element={<HVACQuizPage />} />
          <Route path="/hvac-quiz" element={<HVACQuizPage />} />
          <Route path="/tools/hvac-checklist" element={<HVACChecklistPage />} />
          <Route path="/hvac-checklist" element={<HVACChecklistPage />} />
          <Route path="/tools/hvac-financing" element={<HVACFinancingPage />} />
          <Route path="/hvac-financing" element={<HVACFinancingPage />} />
          {/* Landscaping Tools */}
          <Route path="/tools/landscaping-estimator" element={<LandscapingEstimatorPage />} />
          <Route path="/landscaping-estimator" element={<LandscapingEstimatorPage />} />
          <Route path="/tools/landscaping-quiz" element={<LandscapingQuizPage />} />
          <Route path="/landscaping-quiz" element={<LandscapingQuizPage />} />
          <Route path="/tools/landscaping-checklist" element={<LandscapingChecklistPage />} />
          <Route path="/landscaping-checklist" element={<LandscapingChecklistPage />} />
          <Route path="/tools/landscaping-financing" element={<LandscapingFinancingPage />} />
          <Route path="/landscaping-financing" element={<LandscapingFinancingPage />} />
        </Routes>
      </main>

      {!isContractorLanding && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
