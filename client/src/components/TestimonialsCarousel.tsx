/*
 * Design: Testimonials Carousel — Atmospheric Depth style
 * Auto-rotating carousel with manual controls and smooth transitions
 */
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  company: string;
  metric?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Nova reduced our support response time from 2 days to instant resolutions. The AI agents are remarkably accurate and handle complex scenarios we thought would require human intervention.",
    author: "Sarah Chen",
    title: "VP of Customer Support",
    company: "TechCorp",
    metric: "80% deflection rate"
  },
  {
    id: 2,
    quote: "Implementing Nova was the easiest AI integration we've ever done. Within two weeks, we had agents handling 40% of our support volume. The ROI was immediate.",
    author: "Marcus Johnson",
    title: "Operations Director",
    company: "FinanceFlow",
    metric: "40% cost reduction"
  },
  {
    id: 3,
    quote: "The customization capabilities are incredible. We were able to fine-tune the agents to match our brand voice perfectly. Our customers can't tell they're talking to AI.",
    author: "Elena Rodriguez",
    title: "CTO",
    company: "LogisticsPro",
    metric: "90% satisfaction"
  },
  {
    id: 4,
    quote: "Nova's analytics dashboard gives us insights we never had before. We can see exactly where our support process is breaking down and fix it immediately.",
    author: "David Park",
    title: "Head of Support",
    company: "RetailHub",
    metric: "50% faster insights"
  },
  {
    id: 5,
    quote: "The voice experience is phenomenal. Customers are impressed by how natural the conversations feel. We've seen a 35% increase in customer satisfaction since deploying Nova.",
    author: "Jessica Williams",
    title: "Customer Experience Lead",
    company: "CloudServices",
    metric: "35% satisfaction increase"
  }
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Auto-rotate every 5 seconds

    return () => clearInterval(timer);
  }, [autoPlay]);

  const goToSlide = (index: number) => {
    setCurrent(index);
    setAutoPlay(false);
    // Resume auto-play after 10 seconds of inactivity
    const timer = setTimeout(() => setAutoPlay(true), 10000);
    return () => clearTimeout(timer);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoPlay(false);
  };

  const testimonial = testimonials[current];

  return (
    <section className="py-20 md:py-28 bg-[#111114]">
      <div className="container">
        {/* Section header */}
        <div className="reveal text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FFB088]" />
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E8E6E1]/40">
              Customer Success
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] leading-[1.08] text-[#E8E6E1] max-w-3xl mx-auto">
            Trusted by leading enterprises
          </h2>
        </div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          {/* Testimonial card */}
          <div className="relative bg-white/[0.02] border border-white/[0.06] rounded-2xl p-8 md:p-12 min-h-[400px] flex flex-col justify-between transition-all duration-500">
            {/* Quote */}
            <blockquote className="mb-8">
              <p className="text-lg md:text-xl leading-[1.6] text-[#E8E6E1] font-light">
                "{testimonial.quote}"
              </p>
            </blockquote>

            {/* Author info */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-[#E8E6E1]">{testimonial.author}</p>
                  <p className="text-sm text-[#E8E6E1]/60">{testimonial.title}</p>
                  <p className="text-sm text-[#4DA6FF]">{testimonial.company}</p>
                </div>
                {testimonial.metric && (
                  <div className="bg-[#4DA6FF]/10 border border-[#4DA6FF]/30 rounded-lg px-4 py-2 text-right">
                    <p className="text-xs uppercase tracking-wide text-[#4DA6FF] font-medium">
                      {testimonial.metric}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-12">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'w-8 bg-[#4DA6FF]'
                      : 'w-2 bg-white/[0.2] hover:bg-white/[0.4]'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full border border-white/[0.06] text-[#E8E6E1]/60 hover:text-[#E8E6E1] hover:border-[#4DA6FF]/50 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full border border-white/[0.06] text-[#E8E6E1]/60 hover:text-[#E8E6E1] hover:border-[#4DA6FF]/50 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Slide counter */}
          <div className="text-center mt-8">
            <p className="text-sm text-[#E8E6E1]/40">
              {current + 1} of {testimonials.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
