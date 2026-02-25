/*
 * Footer — Light background with back-to-top link, scroll-to-section navigation
 * Features: Back to top button, section links, compliance badges, social icons
 */
import { ArrowUp } from 'lucide-react';

const productLinks = [
  { label: 'Agent Canvas', id: 'agent-canvas' },
  { label: 'Insights', id: 'smart-insights' },
  { label: 'Voice Experience', id: 'voice-experience' },
  { label: 'Browser Agent', id: 'browser-agent' },
];

const companyLinks = [
  { label: 'Customers', id: 'customer-spotlight' },
  { label: 'Careers', id: '' },
  { label: 'Contact', id: 'cta' },
  { label: 'Trust Center', id: '' },
];

const resourceLinks = [
  { label: 'Blog', id: '' },
  { label: 'Privacy Policy', id: '' },
  { label: 'Terms of Service', id: '' },
];

function scrollTo(id: string) {
  if (id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer className="bg-[#fafaf8] border-t border-[#111114]/[0.06] pt-20 md:pt-28 pb-8" role="contentinfo">
      <div className="container">
        {/* Back to top */}
        <div className="flex justify-end mb-10">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs font-mono tracking-[0.15em] uppercase text-[#111114]/40 hover:text-[#4DA6FF] transition-all duration-300"
            aria-label="Back to top of page"
          >
            Back to top
            <span className="w-8 h-8 rounded-full border border-[#111114]/10 group-hover:border-[#4DA6FF]/40 group-hover:bg-[#4DA6FF]/5 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 mb-16">
          {/* Logo column */}
          <div className="col-span-2 md:col-span-1">
            <button onClick={scrollToTop} className="flex items-center gap-2 mb-4 group" aria-label="Nova AI - scroll to top">
              <div className="w-7 h-7 rounded-full bg-[#4DA6FF] flex items-center justify-center group-hover:bg-[#3A96FF] transition-colors duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-[#111114] font-serif text-lg group-hover:text-[#4DA6FF] transition-colors duration-300">Nova</span>
            </button>

            <p className="text-xs text-[#111114]/40 leading-relaxed mb-6 max-w-[180px]">
              Intelligent AI agents for enterprise operations.
            </p>

            {/* Compliance badges */}
            <div className="flex items-center gap-2" aria-label="Compliance certifications">
              {['SOC2', 'ISO', 'GDPR'].map((badge) => (
                <span key={badge} className="text-[10px] font-mono text-[#111114]/40 border border-[#111114]/10 rounded px-2 py-1 hover:border-[#111114]/20 hover:text-[#111114]/60 transition-all duration-300 cursor-default">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Product links */}
          <nav aria-label="Product navigation">
            <h3 className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#111114]/40 mb-5">Product</h3>
            <ul className="space-y-3" role="list">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-[#111114]/60 hover:text-[#4DA6FF] transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company links */}
          <nav aria-label="Company navigation">
            <h3 className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#111114]/40 mb-5">Company</h3>
            <ul className="space-y-3" role="list">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => link.id ? scrollTo(link.id) : undefined}
                    className="text-sm text-[#111114]/60 hover:text-[#4DA6FF] transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources links */}
          <nav aria-label="Resources navigation">
            <h3 className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#111114]/40 mb-5">Resources</h3>
            <ul className="space-y-3" role="list">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <button className="text-sm text-[#111114]/60 hover:text-[#4DA6FF] transition-colors duration-300">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-[#111114]/[0.06] gap-4">
          <p className="text-xs text-[#111114]/30">
            &copy; 2026 Nova AI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#111114]/30 hover:text-[#4DA6FF] transition-colors duration-300" aria-label="Follow us on X (Twitter)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="text-[#111114]/30 hover:text-[#4DA6FF] transition-colors duration-300" aria-label="Follow us on LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
