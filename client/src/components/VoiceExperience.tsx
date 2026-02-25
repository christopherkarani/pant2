/*
 * PASS 1 SPACING: Consistent section padding py-28 md:py-36
 * PASS 4 REVAMP: Animated waveform equalizer, white color system
 */
import { Mic, AudioWaveform, Globe, Timer, ChevronRight } from 'lucide-react';


const features = [
  {
    icon: AudioWaveform,
    title: 'Personalized voices',
    description: "Tailor your agent's voice to match your brand identity",
  },
  {
    icon: Globe,
    title: 'Dynamic interrupts',
    description: 'Designed to adapt to a global audience seamlessly',
  },
  {
    icon: Timer,
    title: 'Ultra-low latency',
    description: 'Industry-leading voice response time under 300ms',
  },
];


export default function VoiceExperience() {
  return (
    <section id="voice-experience" className="py-28 md:py-36 bg-[#111114]">
      <div className="container">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6 reveal">
          <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E8E6E1]/40">
            Natural Voice
          </span>
        </div>

        {/* Heading + features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start mb-24">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#E8E6E1] reveal">
            Engage with<br />empathy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal reveal-delay-${i + 1} border border-white/[0.06] rounded-xl p-6 hover:border-white/[0.12] hover:bg-white/[0.02] transition-all duration-300 group`}
              >
                <f.icon
                  size={20}
                  className="text-[#E8E6E1]/35 mb-5 group-hover:text-[#E8E6E1]/55 transition-colors duration-300"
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

        {/* Product showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-20">
          {/* Left — Text */}
          <div className="reveal">
            <div className="flex items-center gap-2.5 mb-4">
              <Mic size={18} className="text-[#E8E6E1]/50" />
              <span className="font-serif text-2xl text-[#E8E6E1]">Voice Experience</span>
            </div>
            <p className="text-[#E8E6E1]/45 text-[15px] leading-[1.6] mb-3 max-w-sm">
              Emotionally-aware agents that understand tone, intent, and context. They fluidly handle accents, interruptions, and rapid turns of conversation to ensure every interaction feels natural.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-sm text-[#E8E6E1]/55 hover:text-[#E8E6E1]/80 transition-colors duration-300 group"
            >
              Explore Voice Experience <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Right — Remotion video: Live Call Intelligence */}
          <div className="relative reveal reveal-delay-2">
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-300 bg-[#111114]">
              <video
                src="/videos/voice.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full block"
                style={{ aspectRatio: '12/7' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
