import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SeoManager from './components/SeoManager';
import CookieConsentBanner from './components/CookieConsentBanner';

// Route-level code splitting so each page loads only the JS it needs
const HomeView = lazy(() => import('./views/HomeView'));
const StudioView = lazy(() => import('./views/StudioView'));
const VenturesView = lazy(() => import('./views/VenturesView'));
const CompaniesView = lazy(() => import('./views/CompaniesView'));
const TeamView = lazy(() => import('./views/TeamView'));
const CareersView = lazy(() => import('./views/CareersView'));
const FeedView = lazy(() => import('./views/FeedView'));
const ArticleDetailView = lazy(() => import('./views/ArticleDetailView'));
const AgbView = lazy(() => import('./views/AgbView'));
const ImpressumView = lazy(() => import('./views/ImpressumView'));
const DatenschutzView = lazy(() => import('./views/DatenschutzView'));
const AudiShowcaseView = lazy(() => import('./views/AudiShowcaseView'));
const NotFoundView = lazy(() => import('./views/NotFoundView'));

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="app-container">
      <SeoManager />
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/about" element={<TeamView />} />
          <Route path="/startups" element={<StudioView />} />
          <Route path="/corporates" element={<VenturesView />} />
          <Route path="/portfolio" element={<CompaniesView />} />
          <Route path="/contact" element={<FeedView />} />
          <Route path="/audi" element={<AudiShowcaseView />} />
          <Route path="/showcase" element={<AudiShowcaseView />} />
          <Route path="/audi-showcase" element={<AudiShowcaseView />} />
          {/* Legacy aliases */}
          <Route path="/studio" element={<StudioView />} />
          <Route path="/ventures" element={<VenturesView />} />
          <Route path="/companies" element={<CompaniesView />} />
          <Route path="/team" element={<TeamView />} />
          <Route path="/careers" element={<CareersView />} />
          <Route path="/feed" element={<FeedView />} />
          <Route path="/feed/:slug" element={<ArticleDetailView />} />
          <Route path="/agb" element={<AgbView />} />
          <Route path="/legal" element={<AgbView />} />
          <Route path="/impressum" element={<ImpressumView />} />
          <Route path="/imprint" element={<ImpressumView />} />
          <Route path="/datenschutz" element={<DatenschutzView />} />
          <Route path="/privacy" element={<DatenschutzView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </Suspense>
      <Footer />
      <CookieConsentBanner />
    </div>
  );
}
