import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PillarGrid from './components/PillarGrid';
import BeliefStatements from './components/BeliefStatements';
import JournalPreview from './components/JournalPreview';
import AboutBlock from './components/AboutBlock';
import NewsletterCapture from './components/NewsletterCapture';
import Footer from './components/Footer';
import ArticleView from './components/ArticleView';
import AboutPage from './components/AboutPage';
import ContactForm from './components/ContactForm';
import CustomCursor from './components/CustomCursor';
import AuroraBackground from './components/AuroraBackground';

import { CONTENT_ITEMS } from './data/content';
import { ViewType } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Artificial timing delay for calibration and premium feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top on direct view switches
  useEffect(() => {
    if (!selectedArticleId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentView, selectedArticleId]);

  const handleNavigate = (view: ViewType, elementId?: string) => {
    if (view === 'home') {
      setCurrentView('home');
      setSelectedArticleId(null);
      if (elementId) {
        // Allow rendering to finish, then find and scroll to the section
        setTimeout(() => {
          const element = document.getElementById(elementId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setCurrentView(view);
      setSelectedArticleId(null);
    }
  };

  const handleSelectArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setCurrentView('article');
  };

  const activeArticle = selectedArticleId
    ? CONTENT_ITEMS.find((item) => item.id === selectedArticleId)
    : null;

  return (
    <div className="text-[var(--color-paper)] min-h-screen font-sans flex flex-col selection:bg-[var(--color-accent)] selection:text-white relative overflow-hidden">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -15, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
            className="fixed inset-0 z-50 bg-[#02040a] text-[var(--color-paper)] flex flex-col justify-between p-6 md:p-12 overflow-hidden select-none"
          >
            {/* Grid matrix overlay */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <pattern id="skeleton-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(81, 208, 161, 0.3)" strokeWidth="0.5" />
                  <circle cx="0" cy="0" r="1" fill="#51D0A1" opacity="0.5" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#skeleton-grid)" />
              </svg>
            </div>

            {/* Elegant Nav Placeholder */}
            <div className="w-full max-w-6xl mx-auto flex justify-between items-center z-10 py-4 opacity-75">
              <div className="h-6 w-36 bg-white/5 rounded-md animate-pulse border border-white/5" />
              <div className="flex space-x-6">
                <div className="h-4 w-16 bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-16 bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-16 bg-white/5 rounded animate-pulse" />
              </div>
            </div>

            {/* Vertical Coordinate Line */}
            <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none z-10 flex flex-col justify-between items-center py-10">
              <div className="w-1.5 h-1.5 bg-[#51D0A1] rounded-full animate-pulse shadow-[0_0_8px_#51D0A1]" />
              <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-[#51D0A1]/20 to-[#51D0A1]/60" />
            </div>

            {/* Skeleton content layout resembling Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-7xl mx-auto items-center relative z-10 pl-4 md:pl-10 my-auto">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-8 text-left">
                <div className="space-y-4">
                  {/* Tagline Badge */}
                  <div className="inline-flex items-center space-x-2.5 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-full animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-[#51D0A1] inline-block animate-pulse" />
                    <span className="h-3 w-48 bg-white/5 rounded" />
                  </div>
                  {/* Title Lines */}
                  <div className="space-y-3">
                    <div className="h-12 w-[85%] bg-gradient-to-r from-white/[0.08] to-white/[0.02] rounded-lg animate-pulse" />
                    <div className="h-12 w-[65%] bg-gradient-to-r from-white/[0.08] to-white/[0.02] rounded-lg animate-pulse" />
                  </div>
                  {/* Subtitle Lines */}
                  <div className="space-y-2 pt-2">
                    <div className="h-4 w-[90%] bg-white/[0.03] rounded animate-pulse" />
                    <div className="h-4 w-[75%] bg-white/[0.03] rounded animate-pulse" />
                  </div>
                </div>
                {/* Explore Button */}
                <div className="h-14 w-52 rounded-full bg-white/[0.02] border border-white/5 animate-pulse" />
              </div>

              {/* Right Column: Liquid glass placeholder */}
              <div className="lg:col-span-5 flex justify-center items-center relative py-12 lg:py-0">
                <div className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] flex items-center justify-center rounded-full border border-white/5 bg-white/[0.01] shadow-[0_0_50px_rgba(81,208,161,0.02)] animate-pulse">
                  <div className="absolute rounded-full border border-dashed border-white/5" style={{ width: '230px', height: '230px' }} />
                  <div className="relative w-20 h-20 rounded-full bg-[#0E0D11]/40 border border-[#51D0A1]/20 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(81,208,161,0.05)] z-20">
                    <div className="w-6 h-6 rounded-full border-2 border-dashed border-[#51D0A1]/30 animate-spin" />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="w-full max-w-6xl mx-auto flex justify-between items-center z-10 py-4 border-t border-white/5 opacity-50 text-[10px] font-mono tracking-widest text-[#51D0A1]">
              <span>SYSTEMS: SEC_INIT // EST_CONN</span>
              <span>CALIBRATING INTERACTION CORE...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom premium desktop cursor */}
      <CustomCursor />

      {/* Aurora dynamic space background */}
      <AuroraBackground />

      {/* Global Navigation */}
      <Navigation
        currentView={currentView}
        onNavigate={handleNavigate}
        openContact={() => setIsContactOpen(true)}
      />

      {/* Primary Main Workspace */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            {/* 1. Hero Section */}
            <Hero 
              onEnterLibrary={() => handleNavigate('home', 'pillars')} 
              onSelectArticle={handleSelectArticle}
            />

            {/* 2. Pillar Grid */}
            <PillarGrid onSelectArticle={handleSelectArticle} />

            {/* 3. Belief Statement Block */}
            <BeliefStatements />

            {/* 4. Journal Preview */}
            <JournalPreview onSelectArticle={handleSelectArticle} />

            {/* 5. About/Founder block */}
            <AboutBlock onNavigateToAbout={() => handleNavigate('about')} />

            {/* 6. Newsletter Capture */}
            <NewsletterCapture />
          </>
        )}

        {currentView === 'about' && (
          <AboutPage onBackToHome={() => handleNavigate('home')} />
        )}

        {currentView === 'article' && activeArticle && (
          <ArticleView
            article={activeArticle}
            onNavigateToArticle={handleSelectArticle}
            onBack={() => {
              // Intelligently route back to previous contextual listings
              if (activeArticle.type === 'journal') {
                handleNavigate('home', 'journal');
              } else {
                handleNavigate('home', 'pillars');
              }
            }}
          />
        )}
      </main>

      {/* Global Segmented Footer */}
      <Footer
        onNavigate={handleNavigate}
        openContact={() => setIsContactOpen(true)}
      />

      {/* Direct Correspondence Form Panel */}
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
