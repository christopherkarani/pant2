/*
 * Navbar — Sticky nav with dropdowns, Cmd+K search, accessibility
 * Features: Scroll-to-section, keyboard shortcuts, ARIA roles, mobile menu
 */
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Search, Command } from 'lucide-react';

interface NavbarProps {
  onSearchOpen: () => void;
}

export default function Navbar({ onSearchOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    setProductOpen(false);
    setCompanyOpen(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    handleNavClick();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-scrolled' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container flex items-center justify-between h-16 md:h-[72px]">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 group"
          aria-label="Nova AI - Back to top"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-[#E8E6E1] font-serif text-lg tracking-tight font-medium">Nova</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10 relative">
          {/* Product Dropdown */}
          <div className="relative group">
            <button
              className="flex items-center gap-2 text-sm text-[#E8E6E1]/70 hover:text-[#E8E6E1] transition-colors duration-300"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
              aria-expanded={productOpen}
              aria-haspopup="true"
            >
              Product
              <ChevronDown size={14} className={`opacity-40 group-hover:opacity-60 transition-all duration-300 ${productOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-52 bg-[#1a1a1d]/95 backdrop-blur-lg border border-white/[0.06] rounded-lg overflow-hidden transition-all duration-200 ${
                productOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
              }`}
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
              role="menu"
            >
              {[
                { label: 'Agent Canvas', id: 'agent-canvas', desc: 'Build & scale AI agents' },
                { label: 'Smart Insights', id: 'smart-insights', desc: 'Surface hidden patterns' },
                { label: 'Voice Experience', id: 'voice-experience', desc: 'Emotionally-aware voice' },
                { label: 'Browser Agent', id: 'browser-agent', desc: 'Automate web workflows' },
              ].map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full px-4 py-3 text-left hover:bg-white/[0.05] transition-colors duration-200 ${i > 0 ? 'border-t border-white/[0.04]' : ''}`}
                  role="menuitem"
                >
                  <span className="block text-sm text-[#E8E6E1]/80 hover:text-white transition-colors duration-200">{item.label}</span>
                  <span className="block text-[11px] text-[#E8E6E1]/30 mt-0.5">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Company Dropdown */}
          <div className="relative group">
            <button
              className="flex items-center gap-2 text-sm text-[#E8E6E1]/70 hover:text-[#E8E6E1] transition-colors duration-300"
              onMouseEnter={() => setCompanyOpen(true)}
              onMouseLeave={() => setCompanyOpen(false)}
              aria-expanded={companyOpen}
              aria-haspopup="true"
            >
              Company
              <ChevronDown size={14} className={`opacity-40 group-hover:opacity-60 transition-all duration-300 ${companyOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-48 bg-[#1a1a1d]/95 backdrop-blur-lg border border-white/[0.06] rounded-lg overflow-hidden transition-all duration-200 ${
                companyOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
              }`}
              onMouseEnter={() => setCompanyOpen(true)}
              onMouseLeave={() => setCompanyOpen(false)}
              role="menu"
            >
              <button onClick={() => scrollToSection('customer-spotlight')} className="w-full px-4 py-3 text-sm text-[#E8E6E1]/70 hover:text-white hover:bg-white/[0.05] transition-colors duration-200 text-left" role="menuitem">Customers</button>
              <button className="w-full px-4 py-3 text-sm text-[#E8E6E1]/70 hover:text-white hover:bg-white/[0.05] transition-colors duration-200 text-left border-t border-white/[0.04]" role="menuitem">Careers</button>
              <button onClick={() => scrollToSection('cta')} className="w-full px-4 py-3 text-sm text-[#E8E6E1]/70 hover:text-white hover:bg-white/[0.05] transition-colors duration-200 text-left border-t border-white/[0.04]" role="menuitem">Contact</button>
              <button className="w-full px-4 py-3 text-sm text-[#E8E6E1]/70 hover:text-white hover:bg-white/[0.05] transition-colors duration-200 text-left border-t border-white/[0.04]" role="menuitem">Trust Center</button>
            </div>
          </div>
        </div>

        {/* Desktop CTA + Search */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search button */}
          <button
            onClick={onSearchOpen}
            className="flex items-center gap-2 text-sm text-[#E8E6E1]/50 hover:text-[#E8E6E1]/80 border border-white/[0.06] rounded-lg px-3 py-1.5 hover:border-white/[0.12] transition-all duration-300"
            aria-label="Search (Cmd+K)"
          >
            <Search size={14} aria-hidden="true" />
            <span className="text-xs">Search</span>
            <kbd className="flex items-center gap-0.5 text-[10px] font-mono text-[#E8E6E1]/30 border border-white/[0.08] rounded px-1 py-0.5 ml-1">
              <Command size={10} aria-hidden="true" />K
            </kbd>
          </button>

          <a href="#" className="text-sm text-[#E8E6E1]/70 hover:text-[#E8E6E1] transition-colors duration-300">
            Sign in
          </a>
          <button
            onClick={() => scrollToSection('cta')}
            className="text-sm font-medium text-[#111114] bg-white rounded-full px-6 py-2.5 hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)] active:scale-95"
          >
            Get started
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={onSearchOpen}
            className="text-[#E8E6E1]/60 hover:text-[#E8E6E1] transition-colors duration-200"
            aria-label="Open search"
          >
            <Search size={20} />
          </button>
          <button
            className="text-[#E8E6E1]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        } bg-[#111114]/95 backdrop-blur-lg border-t border-white/[0.06]`}
        role="menu"
      >
        <div className="container py-6 flex flex-col gap-4">
          <div>
            <button
              onClick={() => setProductOpen(!productOpen)}
              className="w-full text-[#E8E6E1]/70 text-sm py-2 hover:text-[#E8E6E1] transition-colors duration-300 flex items-center justify-between"
              aria-expanded={productOpen}
            >
              Product
              <ChevronDown size={14} className={`transition-transform duration-300 ${productOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {productOpen && (
              <div className="pl-4 py-2 space-y-2 border-l border-white/[0.06]">
                {['agent-canvas', 'smart-insights', 'voice-experience', 'browser-agent'].map((id) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="block w-full text-left text-[#E8E6E1]/60 text-sm py-1 hover:text-white transition-colors duration-200"
                    role="menuitem"
                  >
                    {id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setCompanyOpen(!companyOpen)}
              className="w-full text-[#E8E6E1]/70 text-sm py-2 hover:text-[#E8E6E1] transition-colors duration-300 flex items-center justify-between"
              aria-expanded={companyOpen}
            >
              Company
              <ChevronDown size={14} className={`transition-transform duration-300 ${companyOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {companyOpen && (
              <div className="pl-4 py-2 space-y-2 border-l border-white/[0.06]">
                <button onClick={() => scrollToSection('customer-spotlight')} className="block w-full text-left text-[#E8E6E1]/60 text-sm py-1 hover:text-white transition-colors duration-200" role="menuitem">Customers</button>
                <button className="block w-full text-left text-[#E8E6E1]/60 text-sm py-1 hover:text-white transition-colors duration-200" role="menuitem">Careers</button>
                <button onClick={() => scrollToSection('cta')} className="block w-full text-left text-[#E8E6E1]/60 text-sm py-1 hover:text-white transition-colors duration-200" role="menuitem">Contact</button>
                <button className="block w-full text-left text-[#E8E6E1]/60 text-sm py-1 hover:text-white transition-colors duration-200" role="menuitem">Trust Center</button>
              </div>
            )}
          </div>

          <a href="#" className="text-[#E8E6E1]/70 text-sm py-2 hover:text-[#E8E6E1] transition-colors duration-300">Sign in</a>
          <button
            onClick={() => scrollToSection('cta')}
            className="text-sm font-medium text-[#111114] bg-white rounded-full px-6 py-2.5 text-center hover:bg-white/90 transition-all duration-300 mt-2"
          >
            Get started
          </button>
        </div>
      </div>
    </nav>
  );
}
