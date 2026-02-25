/*
 * Home Page — Assembles all sections with global features
 * Features: Preloader, ScrollProgress, SearchModal (Cmd+K), ToastProvider, skip-link
 */
import { useState, useEffect, useCallback } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { useAnalytics } from '@/hooks/useAnalytics';
import { ToastProvider } from '@/components/Toast';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import CustomAgents from '@/components/CustomAgents';
import AgentCanvas from '@/components/AgentCanvas';
import SmartInsights from '@/components/SmartInsights';
import VoiceExperience from '@/components/VoiceExperience';
import BrowserAgent from '@/components/BrowserAgent';
import CustomerSpotlight from '@/components/CustomerSpotlight';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import SearchModal from '@/components/SearchModal';
import Preloader from '@/components/Preloader';
import Breadcrumb from '@/components/Breadcrumb';

export default function Home() {
  const revealRef = useReveal();
  useAnalytics();

  const [searchOpen, setSearchOpen] = useState(false);

  // Cmd+K / Ctrl+K keyboard shortcut for search
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      setSearchOpen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <ToastProvider>
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <div ref={revealRef} className="min-h-screen">
        <Navbar onSearchOpen={() => setSearchOpen(true)} />

        <main id="main-content">
          <Hero />
          <Stats />
          <div id="agent-canvas">
            <CustomAgents />
            <AgentCanvas />
          </div>
          <div id="smart-insights">
            <SmartInsights />
          </div>
          <div id="voice-experience">
            <VoiceExperience />
          </div>
          <div id="browser-agent">
            <BrowserAgent />
          </div>
          <div id="customer-spotlight">
            <CustomerSpotlight />
          </div>
          <TestimonialsCarousel />
          <div id="cta">
            <CTA />
          </div>
        </main>

        <Footer />
        <ScrollToTopButton />
        <Breadcrumb />
      </div>
    </ToastProvider>
  );
}
