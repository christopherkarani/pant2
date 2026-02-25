/*
 * Stats Section — Animated counters with SVG progress rings
 * Features: Scroll-triggered rings, progress bars, white accent colors
 */
import { useCounter } from '@/hooks/useCounter';
import { useState, useEffect } from 'react';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~339

function StatItem({
  value,
  suffix,
  label,
  delay,
  ringPct,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
  ringPct: number;
}) {
  const { ref, count } = useCounter(value, 2200);
  const [hovered, setHovered] = useState(false);
  const [ringActive, setRingActive] = useState(false);
  const isComplete = count === value;

  useEffect(() => {
    if (isComplete && !ringActive) {
      setRingActive(true);
    }
  }, [isComplete, ringActive]);

  const ringOffset = CIRCUMFERENCE * (1 - ringPct);

  return (
    <div
      ref={ref}
      className={`text-center py-10 md:py-12 transition-all duration-500 cursor-default reveal group ${
        hovered ? 'scale-[1.03]' : 'scale-100'
      }`}
      style={{ transitionDelay: `${delay}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="figure"
      aria-label={`${label}: ${value}${suffix}`}
    >
      <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E8E6E1]/35 mb-6 group-hover:text-[#FFB088]/60 transition-colors duration-500">
        {label}
      </p>

      {/* SVG ring + number stacked */}
      <div className="relative inline-flex items-center justify-center">
        <svg
          width="144"
          height="144"
          viewBox="0 0 144 144"
          className="-rotate-90 absolute"
          aria-hidden="true"
        >
          {/* Track ring */}
          <circle
            cx="72"
            cy="72"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          {/* Animated fill ring */}
          <circle
            cx="72"
            cy="72"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={ringActive ? ringOffset : CIRCUMFERENCE}
            style={{
              transition: ringActive
                ? 'stroke-dashoffset 2.2s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
                : 'none',
            }}
          />
        </svg>

        <p
          className={`font-serif text-6xl md:text-7xl lg:text-8xl tabular-nums leading-none transition-all duration-500 ${
            isComplete && hovered
              ? 'text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]'
              : 'text-[#E8E6E1]'
          } ${isComplete ? 'count-complete' : ''}`}
        >
          <span className={isComplete ? 'stat-shimmer' : ''}>{count}</span>
          <span className="text-[#E8E6E1]/40">{suffix}</span>
        </p>
      </div>

      {/* Progress bar */}
      <div className="mx-auto mt-5 h-[1px] bg-white/[0.05] w-20 overflow-hidden rounded-full">
        <div
          className="h-full bg-white/20 rounded-full"
          style={{
            width: ringActive ? `${ringPct * 100}%` : '0%',
            transition: ringActive
              ? 'width 2.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s'
              : 'none',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Hover underline */}
      <div
        className={`mx-auto mt-4 h-[1px] bg-white/20 transition-all duration-700 ${
          hovered ? 'w-16 opacity-100' : 'w-0 opacity-0'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}

export default function Stats() {
  return (
    <section
      className="py-20 md:py-28 bg-[#111114] border-t border-white/[0.04]"
      aria-label="Key statistics"
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          <StatItem
            value={47}
            suffix="%"
            label="Resolution Rate"
            delay={0}
            ringPct={0.47}
          />
          <StatItem
            value={42}
            suffix=""
            label="Supported Languages"
            delay={0.1}
            ringPct={0.84}
          />
          <StatItem
            value={5}
            suffix="+"
            label="Enterprise Clients"
            delay={0.2}
            ringPct={0.5}
          />
        </div>
      </div>
    </section>
  );
}
