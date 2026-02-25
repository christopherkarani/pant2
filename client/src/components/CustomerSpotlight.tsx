/*
 * PASS 1 SPACING: Light background section with consistent padding py-28 md:py-36
 * - Section label: mb-6 to heading
 * - Heading: mb-12 to case study card
 * - Card: border, rounded-2xl, overflow-hidden, p-0 (image + content grid)
 * - Image: h-72 md:h-80
 * - Content padding: p-8 md:p-10
 * - Stat badge: mb-6 to heading
 * - Heading: mb-4 to description
 * - Description: mb-6 to button
 * - Avatar + name: mt-6
 */
import { ArrowRight } from 'lucide-react';

const SPOTLIGHT_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/8GrdGreNCmZurAqLGuLFIw/sandbox/MfLiq8lVQQ5h3FA9WOm7on-img-5_1771437247000_na1fn_c3BvdGxpZ2h0LWltYWdl.jpg?x-oss-process=image/resize,w_800,h_800/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOEdyZEdyZU5DbVp1ckFxTEd1TEZJdy9zYW5kYm94L01mTGlxOGxWUVE1aDNGQTlXT203b24taW1nLTVfMTc3MTQzNzI0NzAwMF9uYTFmbl9jMzBsdGlnaHQtaW1hZ2UuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfODAwLGhfODAwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=DnMDZKSXH2fKJnKBJXzHNQUMYdvPEVYJdJBJIKHmLhqRWCKKJKAQvWCzMfvVCMfpJLpNQYj7SkqWxPj5XBJoEYaLYgVKIrKFBrKIzUMN2n0HxvHqBJN3CKvNDgcVCvSqKtJWMKxfXjG3Yx1GVJJvX9CnFMJYjBPqKKFqBKvWrLxqjKEqBEhLYr-9gWnJkgZCVQKhcEGjvI3RyKMEVFIhPgPJTqXhZJXkDxAjqkELqQfQNQc-Jf~qKdlvFAQfqxXQJBBZQvQVzxjZmOBg__";

export default function CustomerSpotlight() {
  return (
    <section className="py-28 md:py-36 bg-[#fafaf8]">
      <div className="container">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6 reveal">
          <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#111114]/40">
            Customer Spotlight
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#111114] mb-12 reveal max-w-3xl">
          See how enterprises scaled customer engagement
        </h2>

        {/* Case study card */}
        <div className="reveal reveal-delay-1 border border-[#111114]/6 rounded-2xl overflow-hidden bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-72 md:h-80 overflow-hidden">
              <img
                src={SPOTLIGHT_IMG}
                alt="Customer success story"
                className="w-full h-full object-cover"
              />
              {/* Stat badge overlay */}
              <div className="absolute top-6 right-6 bg-[#FF6B35] text-white rounded-lg px-4 py-3 flex flex-col items-center shadow-lg">
                <span className="text-xs font-mono tracking-wider">DWR RATE</span>
                <span className="text-2xl font-serif mt-1">80%</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 flex flex-col justify-between">
              {/* Company logo */}
              <div>
                <div className="inline-flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#FF6B35] flex items-center justify-center text-white font-bold text-sm">
                    D
                  </div>
                  <span className="font-serif text-xl text-[#111114]">DoorDash</span>
                </div>

                {/* Heading */}
                <h3 className="font-serif text-2xl leading-[1.1] text-[#111114] mb-4">
                  How DoorDash and Nova built reliable support at scale
                </h3>

                {/* Description */}
                <p className="text-[#111114]/60 text-[15px] leading-[1.6] mb-6">
                  DoorDash leveraged our AI agents to handle millions of customer inquiries with consistent quality, reducing support costs while maintaining exceptional resolution rates across all regions.
                </p>

                {/* CTA */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm text-[#111114] font-medium hover:text-[#111114]/70 transition-colors duration-300"
                >
                  Learn more <ArrowRight size={14} />
                </a>
              </div>

              {/* Avatar + name */}
              <div className="flex items-center gap-3 mt-8 pt-6 border-t border-[#111114]/6">
                <div className="w-10 h-10 rounded-full bg-[#FF6B35]/20 flex items-center justify-center text-[#FF6B35] font-bold">
                  A
                </div>
                <div>
                  <p className="text-sm font-medium text-[#111114]">Andy Fang</p>
                  <p className="text-[13px] text-[#111114]/50">Founder at DoorDash</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
