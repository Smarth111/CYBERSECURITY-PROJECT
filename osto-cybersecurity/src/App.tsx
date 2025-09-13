import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import pages
const HomePage = React.lazy(() => import('./pages/HomePage'));
const EndpointSecurityPage = React.lazy(() => import('./pages/EndpointSecurityPage'));
const NetworkSecurityPage = React.lazy(() => import('./pages/NetworkSecurityPage'));
const CloudSecurityPage = React.lazy(() => import('./pages/CloudSecurityPage'));
const CompliancePage = React.lazy(() => import('./pages/CompliancePage'));
const AboutUsPage = React.lazy(() => import('./pages/AboutUsPage'));
const DemoPage = React.lazy(() => import('./pages/DemoPage'));

// Import components
const Navbar = React.lazy(() => import('./components/Navbar'));
const Footer = React.lazy(() => import('./components/Footer'));

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <React.Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/endpoint-security" element={<EndpointSecurityPage />} />
              <Route path="/network-security" element={<NetworkSecurityPage />} />
              <Route path="/cloud-security" element={<CloudSecurityPage />} />
              <Route path="/compliance" element={<CompliancePage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/demo" element={<DemoPage />} />
            </Routes>
          </main>
          <Footer />
        </React.Suspense>
      </div>
    </Router>
  );
}

export default App;
