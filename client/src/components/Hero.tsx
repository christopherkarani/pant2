/*
 * Hero Section — Atmospheric Depth design
 * Features: Framer Motion entrance animations, parallax on mouse move, Ken Burns, cursor gradient
 */
import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';

const HERO_IMG = "https://framerusercontent.com/images/x1ioW6hoCO0EWJfApnLyqDWxrs.png?scale-down-to=2048";

const LOGOS = ['Meridian', 'Arclight', 'Vantage', 'Helix Corp', 'Stratos', 'Pinnacle'];

const ease = [0.25, 0.46, 0.45, 0.94] as const;

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      aria-label="Hero section"
    >
      {/* Background image with Ken Burns + parallax */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={HERO_IMG}
          alt=""
          role="presentation"
          fetchPriority="high"
          loading="eager"
          className="w-full h-full object-cover ken-burns"
          style={{
            transform: `scale(1.05) translate(${mousePos.x * -12}px, ${mousePos.y * -8}px)`,
            transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111114]/50 via-[#111114]/20 to-[#111114]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent" />

        {/* Cursor-following radial gradient */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at ${50 + mousePos.x * 25}% ${50 + mousePos.y * 25}%, rgba(255, 255, 255, 0.06), transparent 60%)`,
            transition: 'background 0.6s ease-out',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Announcement pill */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2.5 border border-[#E8E6E1]/15 rounded-full px-4 py-1.5 mb-8 hover:border-white/20 hover:bg-white/5 transition-all duration-300 group"
          aria-label="Nova launches Workflow Engine — learn more"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
          <span className="text-[11px] font-mono tracking-[0.15em] text-[#E8E6E1]/60 uppercase group-hover:text-[#E8E6E1]/80 transition-colors duration-300">
            Nova launches Workflow Engine
          </span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#E8E6E1]/30 group-hover:text-[#E8E6E1]/50 transition-colors duration-300" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.a>

        {/* Main heading — staggered word reveal */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] text-[#E8E6E1] mb-5">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.25, ease }}
          >
            AI that thinks clearly.
          </motion.span>{' '}
          <br className="hidden sm:block" />
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.5, ease }}
          >
            Scales effortlessly.
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="text-base md:text-lg text-[#E8E6E1]/50 mb-10 max-w-md mx-auto leading-relaxed"
        >
          Intelligent agents for enterprise operations
        </motion.p>

        {/* CTA — spring scale on hover/tap */}
        <motion.a
          href="#cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ transition: undefined } as React.CSSProperties}
          className="inline-flex items-center text-sm font-medium text-[#111114] bg-white rounded-full px-7 py-3 shadow-lg hover:bg-white/90 hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)] active:scale-95"
          aria-label="Get started with Nova AI"
        >
          Get started
        </motion.a>
      </div>

      {/* Logo bar at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-0 left-0 right-0 py-7 border-t border-white/[0.06]"
        aria-label="Trusted by leading companies"
      >
        <div className="container flex items-center justify-center gap-8 md:gap-14 flex-wrap">
          {LOGOS.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + i * 0.08 }}
              className="text-[11px] md:text-xs font-mono tracking-[0.2em] text-[#E8E6E1]/40 uppercase"
            >
              {name}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
