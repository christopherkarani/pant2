/*
 * Breadcrumb — Shows current section based on scroll position
 * Appears after scrolling past hero, fixed to left side
 */
import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

const SECTIONS = [
  { id: 'agent-canvas', label: 'Agent Canvas' },
  { id: 'smart-insights', label: 'Smart Insights' },
  { id: 'voice-experience', label: 'Voice Experience' },
  { id: 'browser-agent', label: 'Browser Agent' },
  { id: 'customer-spotlight', label: 'Customers' },
  { id: 'cta', label: 'Get Started' },
];

export default function Breadcrumb() {
  const [currentSection, setCurrentSection] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;

      // Only show after scrolling past hero
      setVisible(scrollY > viewportH * 0.8);

      // Find current section
      let found = '';
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportH * 0.4 && rect.bottom > 0) {
            found = section.label;
          }
        }
      }
      setCurrentSection(found);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || !currentSection) return null;

  return (
    <div
      className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-start gap-1 transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
      aria-label="Current section breadcrumb"
    >
      <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.15em] uppercase text-[#E8E6E1]/25">
        <span>Nova</span>
        <ChevronRight size={10} aria-hidden="true" />
        <span className="text-[#4DA6FF]/60">{currentSection}</span>
      </div>
      {/* Section dots */}
      <div className="flex flex-col gap-2 mt-3 ml-1">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => {
              const el = document.getElementById(section.id);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              section.label === currentSection
                ? 'bg-[#4DA6FF] scale-125'
                : 'bg-[#E8E6E1]/15 hover:bg-[#E8E6E1]/30'
            }`}
            aria-label={`Go to ${section.label}`}
            title={section.label}
          />
        ))}
      </div>
    </div>
  );
}
