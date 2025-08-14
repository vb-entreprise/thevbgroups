/**
 * Main App Component - VB Groups Website
 * 
 * This is the root component that sets up routing for the multipage website.
 * It uses React Router for navigation between different pages of the site.
 * 
 * @author VB Entreprise
 * @version 1.0.0
 */

import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
// import { usePageTracking } from './hooks/usePageTracking';

// Import components from index
import {
  Header,
  Footer,
  LoadingSpinner,
  ErrorBoundary,
  ScrollToTop,
  ScrollProgressBar,
  FloatingActionButton
} from './components';

// Lazy load page components
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const PortfolioDetailPage = lazy(() => import('./pages/PortfolioDetailPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const WelcomePage = lazy(() => import('./pages/WelcomePage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ColorPalette = lazy(() => import('./components/ColorPalette'));
const Chatbot = lazy(() => import('./components/Chatbot'));

// Loading component with accessibility
const PageLoading = () => (
  <div role="alert" aria-busy="true" className="flex items-center justify-center min-h-screen">
    <LoadingSpinner />
    <span className="sr-only">Loading page content...</span>
  </div>
);

function App() {
  // Initialize page tracking
  // usePageTracking();

  useEffect(() => {
    console.log('App component mounted'); // Debug log
  }, []);

  return (
    <HelmetProvider>
      <ErrorBoundary>
        <Router>
          <ScrollToTop />
          <div className="App font-inter relative">
            <ScrollProgressBar />
            
            {/* Skip Link for Accessibility */}
            <a 
              href="#main-content" 
              className="skip-link bg-vb-primary text-white p-3 fixed -top-40 left-0 z-50 focus:top-0 transition-all"
            >
              Skip to main content
            </a>
            
            <Header />
            
            <main id="main-content" tabIndex={-1}>
              <AnimatePresence mode="wait">
                <Suspense fallback={<PageLoading />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                    <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/blog/:slug" element={<BlogDetailPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/careers" element={<CareersPage />} />
                    <Route path="/partners" element={<PartnersPage />} />
                    <Route path="/welcome" element={<WelcomePage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/colors" element={<ColorPalette />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </AnimatePresence>
            </main>
            
            <Footer />
            
            <Suspense fallback={null}>
              <Chatbot />
            </Suspense>


          </div>
        </Router>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;