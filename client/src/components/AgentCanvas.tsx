/*
 * PASS 1 SPACING: Consistent section padding py-28 md:py-36
 * PASS 4 REVAMP: Auto-advance steps, blinking cursor, white color system
 */
import { useState, useEffect, useCallback } from 'react';
import { Layers, ChevronRight } from 'lucide-react';

const DESERT_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/8GrdGreNCmZurAqLGuLFIw/sandbox/MfLiq8lVQQ5h3FA9WOm7on-img-2_1771437240000_na1fn_c2VjdGlvbi1sYW5kc2NhcGUtZGVzZXJ0.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOEdyZEdyZU5DbVp1ckFxTEd1TEZJdy9zYW5kYm94L01mTGlxOGxWUVE1aDNGQTlXT203b24taW1nLTJfMTc3MTQzNzI0MDAwMF9uYTFmbl9jMlZqZEdsdmJpMXNZVzVrYzJOaGNHVXRaR1Z6WlhKMC5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=CgoyYrbS3Id5mbKPXoBQWOI0ws7ucPS874PTqDs1q6N~CGeoyZ2Woa934PTS9Rd-OrseGDp6GU3eyMVHUwHam2fXhN2gK16nscbAAPJx-~XONXnJ06dCNOUA7TIR4C49IpL719IMC8wkVty-SsdwuAIjqm0ojcbYzUDC2I57yvnH1SOMluXjG1A9sImnnygVT1LGZo8VzEUYb-4BG2Go5H~if8x5XljE2~~jTMKtEfhoyThBDQXa1WHeZO6wnAZ6VNlP6DykFV9Iah1bzWZkei~w2XKht9DH77az2F0yjKJ1Icrl0BpEmpsdrVRRWDTCoekRhg6Q2wZDLB007O-2nQ__";

const steps = [
  {
    title: 'Create the agent',
    description: 'Start from a template or build from scratch with our guided setup flow.',
  },
  {
    title: 'Define policies',
    description: 'Set clear guardrails in plain language. Decide what should be automated, when to escalate, and how to stay compliant.',
  },
  {
    title: 'Design the logic',
    description: 'Map out conversation flows that connect seamlessly with your existing systems and workflows.',
  },
  {
    title: 'Test and launch',
    description: 'Run simulations against real scenarios before going live with confidence.',
  },
  {
    title: 'Monitor and improve',
    description: 'Track performance metrics and refine your agent continuously based on real data.',
  },
];

const SIDEBAR_ITEMS = ['Policies', 'Data sources', 'Personalization', 'Evaluation', 'Advanced'];
const SCENARIOS = ['New account onboarding', 'Loan application support', 'Fraud alert handling', 'Credit card replacement'];

export default function AgentCanvas() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeSidebar, setActiveSidebar] = useState(0);
  const [manualPause, setManualPause] = useState(false);

  const advance = useCallback(() => {
    setActiveStep((s) => (s + 1) % steps.length);
  }, []);

  // Auto-advance steps every 3s, paused on manual click
  useEffect(() => {
    if (manualPause) return;
    const id = setInterval(advance, 3000);
    return () => clearInterval(id);
  }, [advance, manualPause]);

  // Sidebar cycles independently every 2.5s
  useEffect(() => {
    const id = setInterval(() => {
      setActiveSidebar((s) => (s + 1) % SIDEBAR_ITEMS.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const handleStepClick = (i: number) => {
    setActiveStep(i);
    setManualPause(true);
    setTimeout(() => setManualPause(false), 8000);
  };

  return (
    <section id="agent-canvas" className="py-28 md:py-36 bg-[#111114]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column — text */}
          <div>
            <div className="flex items-center gap-2.5 mb-4 reveal">
              <Layers size={18} className="text-[#E8E6E1]/50" />
              <span className="font-serif text-2xl text-[#E8E6E1]">Agent Canvas</span>
            </div>
            <p className="text-[#E8E6E1]/45 text-[15px] leading-[1.6] mb-3 max-w-sm reveal">
              The fastest way to build, govern, and scale enterprise AI agents.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-sm text-[#E8E6E1]/55 hover:text-[#E8E6E1]/80 transition-colors duration-300 mb-10 reveal group"
            >
              Explore Agent Canvas <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            {/* Steps */}
            <div className="reveal">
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
                    {activeStep === i && (
                      <span className="blink-cursor ml-1 text-[#E8E6E1]/40">|</span>
                    )}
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

          {/* Right column — UI mockup */}
          <div className="relative reveal reveal-delay-2">
            <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-[#1a1a1f] hover:border-white/[0.12] transition-colors duration-300">
              {/* Mockup header */}
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/[0.04]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E8E6E1]/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E8E6E1]/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E8E6E1]/10" />
                </div>
                <span className="text-[11px] text-[#E8E6E1]/25 font-mono">Banking AI support agent</span>
                {/* Pulsing white status dot */}
                <span className="ml-auto relative flex h-5 w-5 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-white/20" />
                  <span className="relative w-2 h-2 rounded-full bg-white/60" />
                </span>
              </div>

              {/* Mockup body */}
              <div className="flex">
                {/* Sidebar */}
                <div className="w-48 border-r border-white/[0.06] p-4 hidden sm:block">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-4 h-4 rounded bg-[#E8E6E1]/8" />
                    <span className="text-[11px] text-[#E8E6E1]/25">Search...</span>
                  </div>
                  {SIDEBAR_ITEMS.map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 py-2 px-2.5 rounded-md text-[11px] mb-0.5 transition-colors duration-300 cursor-pointer ${
                        i === activeSidebar
                          ? 'bg-white/[0.06] text-[#E8E6E1]/65'
                          : 'text-[#E8E6E1]/25 hover:text-[#E8E6E1]/40 hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="w-3 h-3 rounded bg-[#E8E6E1]/6" />
                      {item}
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 p-4">
                  <div className="text-[11px] text-[#E8E6E1]/35 mb-3">Scenarios</div>
                  {SCENARIOS.map((scenario, i) => (
                    <div
                      key={scenario}
                      className={`flex items-center gap-2 py-2 px-3 rounded-md text-[11px] mb-1 transition-colors duration-300 cursor-pointer ${
                        i === 0
                          ? 'bg-white/[0.08] text-[#E8E6E1]/75'
                          : 'text-[#E8E6E1]/30 hover:text-[#E8E6E1]/45 hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-white/50' : 'bg-[#E8E6E1]/12'}`} />
                      {scenario}
                      {i === 2 && (
                        <span className="ml-auto text-[10px] bg-white/10 text-[#E8E6E1]/60 px-1.5 py-0.5 rounded">New</span>
                      )}
                    </div>
                  ))}

                  <div className="mt-5 text-[11px] text-[#E8E6E1]/35 mb-2">Supporting docs</div>
                  {['Compliance guidelines.pdf', 'ID verification.csv', 'Escalation flowchart.png'].map((doc) => (
                    <div key={doc} className="flex items-center gap-2 py-1.5 text-[11px] text-[#E8E6E1]/20 hover:text-[#E8E6E1]/35 transition-colors duration-300 cursor-pointer">
                      <div className="w-3 h-3 rounded bg-[#E8E6E1]/6" />
                      {doc}
                    </div>
                  ))}
                </div>
              </div>

              {/* Background image peek */}
              <div className="h-28 relative overflow-hidden">
                <img
                  src={DESERT_IMG}
                  alt="Desert canyon landscape"
                  className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1f] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
