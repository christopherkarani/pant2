/*
 * PASS 1 SPACING: Consistent section padding py-28 md:py-36
 * - Section label: mb-6 (24px) to heading
 * - Grid gap: gap-16 lg:gap-24 between heading and cards
 * - Card padding: p-6 for breathing room
 * - Card gap: gap-5
 * PASS 3 POLISH: Enhanced hover effects with icon color change and background
 */
import { Settings2, PenTool, Bot } from 'lucide-react';

const features = [
  {
    icon: Settings2,
    title: 'Deeply configurable',
    description: 'Adjust every parameter to align with your operational needs',
  },
  {
    icon: PenTool,
    title: 'Auto policy drafting',
    description: 'Begin with just a conversation transcript',
  },
  {
    icon: Bot,
    title: 'Built-in Assistant',
    description: 'AI helps you craft your ideal support agent',
  },
];

export default function CustomAgents() {
  return (
    <section className="py-28 md:py-36 bg-[#111114]">
      <div className="container">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6 reveal">
          <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E8E6E1]/40">
            Custom Agents
          </span>
        </div>

        {/* Heading + features grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#E8E6E1] reveal">
            Built to handle<br />complexity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal reveal-delay-${i + 1} border border-white/[0.06] rounded-xl p-6 hover:border-white/[0.12] hover:bg-white/[0.02] transition-all duration-300 group`}
              >
                <f.icon size={20} className="text-[#E8E6E1]/35 mb-5 group-hover:text-[#4DA6FF]/50 transition-colors duration-300" strokeWidth={1.5} />
                <h3 className="text-sm font-medium text-[#E8E6E1] mb-1.5">{f.title}</h3>
                <p className="text-[13px] text-[#E8E6E1]/45 leading-[1.5] group-hover:text-[#E8E6E1]/55 transition-colors duration-300">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
