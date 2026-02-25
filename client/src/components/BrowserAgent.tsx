/*
 * Design: Browser Agent Section — Atmospheric Depth style
 * PASS 4 REVAMP: URL typing animation, staggered skeletons, white color system
 */
import { useState, useEffect } from 'react';
import { Globe, Zap, Shield } from 'lucide-react';

const URLS = [
  'portal.enterprise.com/onboarding',
  'app.vendor.io/invoices/2024',
  'crm.company.com/accounts/sync',
];

export default function BrowserAgent() {
  const [displayedUrl, setDisplayedUrl] = useState('');
  const [urlIndex, setUrlIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [progressWidth, setProgressWidth] = useState(0);

  // URL typing animation
  useEffect(() => {
    const target = URLS[urlIndex];
    if (charIndex < target.length) {
      const id = setTimeout(() => {
        setDisplayedUrl(target.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 55);
      return () => clearTimeout(id);
    } else {
      // Hold, then advance to next URL
      const id = setTimeout(() => {
        const next = (urlIndex + 1) % URLS.length;
        setUrlIndex(next);
        setCharIndex(0);
        setDisplayedUrl('');
        setProgressWidth(0);
      }, 3200);
      return () => clearTimeout(id);
    }
  }, [charIndex, urlIndex]);

  // Progress bar animation on mount
  useEffect(() => {
    const id = setTimeout(() => setProgressWidth(42), 800);
    return () => clearTimeout(id);
  }, []);

  const features = [
    {
      icon: Globe,
      title: 'Web Navigation',
      description: 'Seamlessly navigate and interact with any website, filling forms and extracting data with precision',
    },
    {
      icon: Zap,
      title: 'Real-time Execution',
      description: 'Execute complex workflows instantly without delays, handling multi-step processes in seconds',
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Enterprise-grade security with full audit trails and compliance with SOC 2, ISO 27001, and GDPR',
    },
  ];

  return (
    <section id="browser-agent" className="py-20 md:py-28 bg-[#111114]">
      <div className="container">
        {/* Section header */}
        <div className="reveal mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E8E6E1]/40">
              Browser Agent
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#E8E6E1] max-w-3xl">
            Automate any web-based workflow
          </h2>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`reveal reveal-delay-${index} group p-6 md:p-8 rounded-xl border border-white/[0.06] hover:border-white/[0.15] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300`}
              >
                <div className="w-12 h-12 rounded-lg bg-white/[0.06] flex items-center justify-center mb-6 group-hover:bg-white/[0.10] transition-colors duration-300">
                  <Icon size={24} className="text-[#E8E6E1]/50 group-hover:text-[#E8E6E1]/70 transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-medium text-[#E8E6E1] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[15px] text-[#E8E6E1]/60 leading-[1.6]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Browser Agent showcase */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - UI mockup */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#1a1a1d] to-[#111114] rounded-2xl border border-white/[0.06] overflow-hidden shadow-2xl">
              {/* Browser chrome with shimmer */}
              <div className="relative bg-[#1a1a1d] border-b border-white/[0.06] px-6 py-4 flex items-center gap-3 overflow-hidden">
                <div className="flex gap-2 flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 bg-white/[0.04] rounded px-3 py-1 text-center overflow-hidden">
                  <p className="text-xs text-[#E8E6E1]/50 font-mono truncate">
                    {displayedUrl}
                    <span className="blink-cursor text-[#E8E6E1]/30">|</span>
                  </p>
                </div>
                {/* Shimmer sweep */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)',
                    animation: 'shimmerSweep 3s ease-in-out infinite',
                  }}
                />
              </div>

              {/* Content area */}
              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <div
                    className="h-3 bg-white/[0.06] rounded w-3/4"
                    style={{ animation: 'skeletonPulse 2s ease-in-out infinite', animationDelay: '0s' }}
                  />
                  <div
                    className="h-3 bg-white/[0.06] rounded w-full"
                    style={{ animation: 'skeletonPulse 2s ease-in-out infinite', animationDelay: '0.15s' }}
                  />
                  <div
                    className="h-3 bg-white/[0.06] rounded w-5/6"
                    style={{ animation: 'skeletonPulse 2s ease-in-out infinite', animationDelay: '0.3s' }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div
                    className="h-20 bg-white/[0.04] rounded border border-white/[0.06]"
                    style={{ animation: 'skeletonPulse 2s ease-in-out infinite', animationDelay: '0.1s' }}
                  />
                  <div
                    className="h-20 bg-white/[0.04] rounded border border-white/[0.06]"
                    style={{ animation: 'skeletonPulse 2s ease-in-out infinite', animationDelay: '0.25s' }}
                  />
                </div>

                {/* Progress bars (white) */}
                <div className="space-y-2">
                  <div className="h-1.5 bg-white/[0.04] rounded overflow-hidden">
                    <div
                      className="h-full bg-white/30 rounded"
                      style={{
                        width: `${progressWidth}%`,
                        transition: 'width 1.8s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </div>
                  <div className="h-1.5 bg-white/[0.04] rounded overflow-hidden">
                    <div
                      className="h-full bg-white/15 rounded"
                      style={{
                        width: `${progressWidth * 0.6}%`,
                        transition: 'width 2.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s',
                      }}
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 h-10 bg-white/[0.06] rounded border border-white/[0.12]" />
                  <div className="flex-1 h-10 bg-white/[0.04] rounded border border-white/[0.06]" />
                </div>
              </div>
            </div>

            {/* Floating badge — white on dark */}
            <div className="absolute -bottom-4 -right-4 bg-white text-[#111114] rounded-full px-6 py-3 font-medium text-sm shadow-xl animate-pulse">
              Auto-navigating
            </div>
          </div>

          {/* Right side - Description */}
          <div className="reveal reveal-delay-1 space-y-8">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl md:text-3xl text-[#E8E6E1]">
                Intelligent browser automation
              </h3>
              <p className="text-[15px] text-[#E8E6E1]/60 leading-[1.6]">
                Nova's Browser Agent understands web interfaces like humans do. It can navigate complex websites, fill forms, extract data, and complete multi-step workflows without pre-programming every action.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Adaptive Learning', desc: 'Learns from interactions and improves accuracy over time' },
                { title: 'Error Handling', desc: 'Gracefully handles unexpected page changes and errors' },
                { title: 'Audit Trail', desc: 'Complete visibility into every action taken by the agent' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-white/[0.08] flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                  </div>
                  <div>
                    <p className="font-medium text-[#E8E6E1] mb-1">{item.title}</p>
                    <p className="text-sm text-[#E8E6E1]/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center text-sm font-medium text-[#111114] bg-white rounded-full px-8 py-3.5 hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)]"
            >
              Explore Browser Agent →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
