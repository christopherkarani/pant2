/*
 * Design: Atmospheric Depth — Warm gradient background with large watermark text,
 * dark text on light background, peach dot label
 * Integrated contact form modal for lead capture
 */
import { useState } from 'react';
import ContactFormModal from './ContactFormModal';

const CTA_BG = "https://private-us-east-1.manuscdn.com/sessionFile/8GrdGreNCmZurAqLGuLFIw/sandbox/MfLiq8lVQQ5h3FA9WOm7on-img-5_1771437262000_na1fn_Y3RhLWdyYWRpZW50LWJn.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOEdyZEdyZU5DbVp1ckFxTEd1TEZJdy9zYW5kYm94L01mTGlxOGxWUVE1aDNGQTlXT203b24taW1nLTVfMTc3MTQzNzI2MjAwMF9uYTFmbl9ZM1JoTFdkeVlXUnBaVzUwTFdKbi5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QkIYEI3BCv94SHSq6RX5wKkMY7KpsqfPfqjzC82I3ZE3qYaaX7n2qrinYSEGKHloZpaJnFfTcuVhH4mbvzWSMPZMfke2K6oSPcwGSH9tV6hmWJVbzQdnZVAeWF25JB2VX0KPwvNHpfcAI2E~WdFe3~u6s5kYme-Cbu6RopvdOmAutw~U0aeEL7RoCWIxMX3oTaBC9eKfp5midkKZbU1vQDqsJBTaSC-Msh9ab1QSyWkeEqsg48DQYRv7NcI0HyeTTgxE6JcbjGn-NlLEgcFEsJofLedzeQmqrQQcrOl2QvN59k-a24efAL9~QLXaYl62oVsMuhpLsL9dvyPilHizlA__";

export default function CTA() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <section id="cta" className="relative py-28 md:py-36 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={CTA_BG}
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fafaf8]/80 via-[#fafaf8]/60 to-[#fafaf8]/90" />
        </div>

        {/* Watermark text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-serif text-8xl md:text-9xl lg:text-[12rem] text-[#111114]/[0.04] leading-none whitespace-nowrap">
            Ready
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="reveal">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#111114]/40">
                  Get a personalized demo
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#111114] mb-6">
                Ready to see the Nova AI agent in action?
              </h2>
            </div>

            <div className="reveal reveal-delay-1">
              <p className="text-[#111114]/60 text-[15px] leading-[1.6] mb-10 max-w-md">
                Nova's AI agents handle complex workflows at scale, from live delivery issues to compliance decisions, while maintaining over 90% resolution accuracy in production.
              </p>
              <button
                onClick={() => setIsFormOpen(true)}
                className="inline-flex items-center text-sm font-medium text-[#111114] bg-white rounded-full px-8 py-3.5 hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      <ContactFormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  );
}
