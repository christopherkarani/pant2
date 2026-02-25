/*
 * Search Modal — Cmd+K spotlight-style search
 * Keyboard navigable, filters sections and features
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, ArrowRight, Command } from 'lucide-react';

interface SearchResult {
  title: string;
  description: string;
  section: string;
  id: string;
}

const SEARCH_DATA: SearchResult[] = [
  { title: 'Agent Canvas', description: 'Build, govern, and scale enterprise AI agents', section: 'Product', id: 'agent-canvas' },
  { title: 'Smart Insights', description: 'Surface patterns and uncover root causes', section: 'Product', id: 'smart-insights' },
  { title: 'Voice Experience', description: 'Emotionally-aware agents that understand tone', section: 'Product', id: 'voice-experience' },
  { title: 'Browser Agent', description: 'Automate any web-based workflow', section: 'Product', id: 'browser-agent' },
  { title: 'Customer Spotlight', description: 'See how enterprises scaled engagement', section: 'Company', id: 'customer-spotlight' },
  { title: 'Get Started', description: 'Request a personalized demo', section: 'Action', id: 'cta' },
  { title: 'Custom Agents', description: 'Deeply configurable AI agents', section: 'Features', id: 'agent-canvas' },
  { title: 'Performance Tracking', description: 'Designed to help you reach your KPIs', section: 'Features', id: 'smart-insights' },
  { title: 'Personalized Voices', description: 'Tailor your agent voice to match your brand', section: 'Features', id: 'voice-experience' },
  { title: 'Web Navigation', description: 'Navigate and interact with any website', section: 'Features', id: 'browser-agent' },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim()
    ? SEARCH_DATA.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.section.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_DATA.slice(0, 6);

  const navigateToResult = useCallback((result: SearchResult) => {
    const element = document.getElementById(result.id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      navigateToResult(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[70] flex items-start justify-center pt-[20vh] px-4">
        <div
          className="w-full max-w-lg bg-[#1a1a1d] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 border-b border-white/[0.06]">
            <Search size={18} className="text-[#E8E6E1]/40 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search sections, features..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 py-4 bg-transparent text-[#E8E6E1] text-sm placeholder:text-[#E8E6E1]/40 focus:outline-none"
              aria-label="Search input"
              autoComplete="off"
            />
            <kbd className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-[#E8E6E1]/30 border border-white/[0.08] rounded px-1.5 py-0.5">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <div className="max-h-[320px] overflow-y-auto py-2" role="listbox">
            {results.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-[#E8E6E1]/40">
                No results found for "{query}"
              </div>
            ) : (
              results.map((result, index) => (
                <button
                  key={`${result.id}-${result.title}`}
                  onClick={() => navigateToResult(result)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors duration-100 ${
                    index === selectedIndex
                      ? 'bg-[#4DA6FF]/10 text-[#4DA6FF]'
                      : 'text-[#E8E6E1]/70 hover:bg-white/[0.03]'
                  }`}
                  role="option"
                  aria-selected={index === selectedIndex}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">{result.title}</span>
                    <span className={`text-xs ${index === selectedIndex ? 'text-[#4DA6FF]/60' : 'text-[#E8E6E1]/40'}`}>
                      {result.description}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[10px] font-mono uppercase tracking-wider ${index === selectedIndex ? 'text-[#4DA6FF]/40' : 'text-[#E8E6E1]/20'}`}>
                      {result.section}
                    </span>
                    {index === selectedIndex && <ArrowRight size={14} className="text-[#4DA6FF]/60" />}
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Footer hint */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.06] text-[10px] text-[#E8E6E1]/30 font-mono">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="border border-white/[0.08] rounded px-1 py-0.5">↑↓</kbd> navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="border border-white/[0.08] rounded px-1 py-0.5">↵</kbd> select
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="border border-white/[0.08] rounded px-1 py-0.5">esc</kbd> close
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
