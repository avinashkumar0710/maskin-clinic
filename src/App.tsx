import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { NewsletterBanner } from './components/NewsletterBanner';
import { Footer } from './components/Footer';
import { FloatingChatWidget } from './components/FloatingChatWidget';
import { HomePage } from './pages/HomePage';
import { AboutUsPage, VisionMissionPage, WhyUsPage, OurTeamPage } from './pages/AboutPages';
import { GalleryPage } from './pages/GalleryPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { TreatmentPage } from './pages/TreatmentPage';
import { BlogPage, BlogArticlePage } from './pages/BlogPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#faf8f5]">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/vision-mission" element={<VisionMissionPage />} />
            <Route path="/why-us" element={<WhyUsPage />} />
            <Route path="/our-team" element={<OurTeamPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/treatment/:slug" element={<TreatmentPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <NewsletterBanner />
        <Footer />
        <FloatingChatWidget />
      </div>
    </BrowserRouter>
  );
}

export default App;
