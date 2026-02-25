/*
 * PASS 1 SPACING: Consistent section padding py-28 md:py-36
 * PASS 4 REVAMP: Auto-advance steps, float animation, white color system
 */
import { useState, useEffect, useCallback } from 'react';
import { Lightbulb, TrendingUp, Sparkles, Zap, ChevronRight } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Performance tracking',
    description: 'Designed to help you reach your KPIs',
  },
  {
    icon: Sparkles,
    title: 'Tailored recommendations',
    description: 'Based on your unique business context',
  },
  {
    icon: Zap,
    title: 'Auto-optimize',
    description: 'Ready-to-implement policy refinements',
  },
];

const steps = [
  {
    title: 'Choose an objective',
    description: 'Select a metric like resolution rate, escalation rate, or customer satisfaction.',
  },
  {
    title: 'Generate insights',
    description: 'Let the AI analyze patterns across thousands of interactions to surface actionable findings.',
  },
  {
    title: 'Validate at scale',
    description: 'Review transcripts, run hypotheses across thousands of calls, and confirm the root cause.',
  },
];


export default function SmartInsights() {
  const [activeStep, setActiveStep] = useState(0);
  const [manualPause, setManualPause] = useState(false);

  const advance = useCallback(() => {
    setActiveStep((s) => (s + 1) % steps.length);
  }, []);

  useEffect(() => {
    if (manualPause) return;
    const id = setInterval(advance, 3000);
    return () => clearInterval(id);
  }, [advance, manualPause]);

  const handleStepClick = (i: number) => {
    setActiveStep(i);
    setManualPause(true);
    setTimeout(() => setManualPause(false), 8000);
  };

  return (
    <section id="smart-insights" className="py-28 md:py-36 bg-[#111114]">
      <div className="container">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6 reveal">
          <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E8E6E1]/40">
            Smart Suggestions
          </span>
        </div>

        {/* Heading + features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start mb-24">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#E8E6E1] reveal">
            Improve as<br />you go
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal reveal-delay-${i + 1} border border-white/[0.06] rounded-xl p-6 hover:border-white/[0.12] hover:bg-white/[0.02] transition-all duration-300 group`}
              >
                <f.icon
                  size={20}
                  className="text-[#E8E6E1]/35 mb-5 group-hover:text-[#E8E6E1]/55 transition-colors duration-300 group-hover:rotate-12 transition-transform"
                  strokeWidth={1.5}
                />
                <h3 className="text-sm font-medium text-[#E8E6E1] mb-1.5">{f.title}</h3>
                <p className="text-[13px] text-[#E8E6E1]/45 leading-[1.5] group-hover:text-[#E8E6E1]/55 transition-colors duration-300">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Product showcase — reversed layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-20">
          {/* Left — Remotion video: Live Pattern Detection */}
          <div className="relative reveal">
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-300 bg-[#111114]">
              <video
                src="/videos/improve.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full block"
                style={{ aspectRatio: '12/7' }}
              />
            </div>
          </div>

          {/* Right — Text + steps */}
          <div className="reveal reveal-delay-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Lightbulb size={18} className="text-[#E8E6E1]/50" />
              <span className="font-serif text-2xl text-[#E8E6E1]">Smart Insights</span>
            </div>
            <p className="text-[#E8E6E1]/45 text-[15px] leading-[1.6] mb-3 max-w-sm">
              Your agent will surface patterns and uncover root causes, then offer actionable tips on how to update your policies to improve support performance.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-sm text-[#E8E6E1]/55 hover:text-[#E8E6E1]/80 transition-colors duration-300 mb-10 group"
            >
              Explore Smart Insights <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            {/* Steps */}
            <div>
              {steps.map((step, i) => (
                <button
                  key={step.title}
                  onClick={() => handleStepClick(i)}
                  className="w-full text-left border-t border-white/[0.08] py-4 transition-all duration-200 group hover:bg-white/[0.01]"
                >
                  <h4
                    className={`text-[15px] font-medium transition-colors duration-200 ${
                      activeStep === i ? 'text-[#E8E6E1]' : 'text-[#E8E6E1]/35 group-hover:text-[#E8E6E1]/50'
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p className={`text-[14px] text-[#E8E6E1]/45 leading-[1.6] mt-2 transition-opacity duration-300 ${
                    activeStep === i ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                  }`}>
                    {step.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
