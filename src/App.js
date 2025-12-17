import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header'; 
import './App.css';
import LoanOffer from './components/LoanOffer';  
import InfoSection from './components/InfoSection';  
import ApplySection from './components/ApplySection';
import ConditionsSection from './components/ConditionsSection';
import DisclosureSection from './components/DisclosureSection';
import SiteFooterSection from './components/SiteFooterSection'; 
import FullInformationPage from './pages/FullInformationPage'; 
import BorrowerInfoPage from './pages/BorrowerInfoPage'; 
import LoginPage from './pages/LoginPage'; 
import AccessibilityBar from './components/AccessibilityBar';
import CollateralCars from './pages/CollateralCars';
import SuccessPage from './pages/SuccessPage'; 
import LoanApplications from './pages/LoanApplications';
import ViewClientsPage from './pages/ViewClientsPage';
import ApprovedLoans from './pages/ApprovedLoans';
import Payments from './pages/Payments';
import Admins from './pages/Admins';
import Rejections from './pages/RejectionsList';
import AssistantPage from './pages/AssistantPage';
import AppraisersPage from './pages/AppraisersPage';
import AppraiserDashboard from './pages/AppraiserDashboard';
import AssistantDashboard from './pages/AssistantDashboard';

const App = () => {
  const [token, setToken] = useState(null); 

  const handleLogin = (newToken) => {
    setToken(newToken); 
  };

  return (
    <Router>
      <AccessibilityBar />
      <Header />
      <Routes>
        <Route path="/" element={
          <main>
            <LoanOffer />
            <InfoSection />
            <ApplySection />
            <ConditionsSection />
            <DisclosureSection />
          </main>
        } />
        <Route path="/login" element={<LoginPage handleLogin={handleLogin} />} />
        <Route path="/borrower-info" element={<BorrowerInfoPage />} />
        <Route path="/full-information" element={<FullInformationPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/view-collateral-cars" element={<CollateralCars />} />
        <Route path="/view-loans" element={<LoanApplications />} />
        <Route path="/view-clients" element={<ViewClientsPage />} />
        <Route path="/view-approved-loans" element={<ApprovedLoans />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/admin" element={<Admins />} />
        <Route path="/rejection" element={<Rejections />} />
        <Route path="/assistants" element={<AssistantPage />} />
        <Route path="/appraisers" element={<AppraisersPage />} />
        <Route path="/appraiser-dashboard" element={<AppraiserDashboard />} />
        <Route path="/assistants-dashboard" element={<AssistantDashboard />} />
      </Routes>

      <SiteFooterSection /> 
    </Router>
  );
}

export default App;
