/*
 * Contact Form Modal — Enhanced with confetti, toasts, skeleton loading
 * Features: Form validation, loading skeleton, confetti burst, toast notifications
 */
import { useState, useEffect, useRef } from 'react';
import { X, Mail, Building2, CheckCircle } from 'lucide-react';
import Confetti from './Confetti';
import { useToast } from './Toast';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  // Focus first input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 200);
    }
    if (!isOpen) {
      setEmail('');
      setCompany('');
      setSubmitted(false);
      setError('');
      setIsLoading(false);
      setShowConfetti(false);
    }
  }, [isOpen]);

  // Trap focus inside modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      showToast('Please enter your email address', 'error');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      showToast('Invalid email format', 'error');
      return;
    }

    if (!company.trim()) {
      setError('Company name is required');
      showToast('Please enter your company name', 'error');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      console.log('Demo request submitted:', { email, company, timestamp: new Date().toISOString() });
      
      setSubmitted(true);
      setShowConfetti(true);
      showToast('Demo request submitted successfully!', 'success');
      
      // Reset form after delay
      setTimeout(() => {
        setEmail('');
        setCompany('');
        setSubmitted(false);
        setShowConfetti(false);
        onClose();
      }, 4000);
    } catch {
      setError('Something went wrong. Please try again.');
      showToast('Failed to submit. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Confetti */}
      <Confetti active={showConfetti} duration={4000} />

      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <div
          className="relative w-full max-w-md bg-[#1a1a1d] border border-white/[0.06] rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-[#E8E6E1]/60 hover:text-[#E8E6E1] transition-colors duration-200 hover:rotate-90 transition-transform"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Content */}
          <div className="p-8 md:p-10">
            {isLoading ? (
              /* Skeleton loading state */
              <div className="space-y-6 animate-pulse" aria-label="Submitting your request">
                <div className="space-y-3">
                  <div className="h-7 w-48 bg-white/[0.06] rounded-md" />
                  <div className="h-4 w-64 bg-white/[0.04] rounded-md" />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="h-3 w-24 bg-white/[0.04] rounded" />
                    <div className="h-12 w-full bg-white/[0.06] rounded-lg" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-28 bg-white/[0.04] rounded" />
                    <div className="h-12 w-full bg-white/[0.06] rounded-lg" />
                  </div>
                  <div className="h-12 w-full bg-[#4DA6FF]/20 rounded-lg flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#4DA6FF]/30 border-t-[#4DA6FF] rounded-full animate-spin" />
                    <span className="text-sm text-[#4DA6FF]/70">Sending request...</span>
                  </div>
                </div>
              </div>
            ) : submitted ? (
              /* Success state */
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#4DA6FF]/10 flex items-center justify-center animate-in fade-in zoom-in duration-500">
                    <CheckCircle size={32} className="text-[#4DA6FF]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif text-[#E8E6E1]">
                    Demo Request Received!
                  </h3>
                  <p className="text-sm text-[#E8E6E1]/60">
                    Thanks for your interest. Our team will reach out within 24 hours.
                  </p>
                </div>
                <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-[#4DA6FF] rounded-full animate-[loadBar_3.5s_ease-in-out]" />
                </div>
              </div>
            ) : (
              /* Form state */
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 id="contact-modal-title" className="text-2xl font-serif text-[#E8E6E1]">
                    Get Started with Nova
                  </h2>
                  <p className="text-sm text-[#E8E6E1]/60">
                    Request a personalized demo of our AI agent platform
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-xs uppercase tracking-wide text-[#E8E6E1]/60">
                      Email Address
                    </label>
                    <div className="relative group">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#E8E6E1]/40 group-focus-within:text-[#4DA6FF]/70 transition-colors duration-200" />
                      <input
                        ref={firstInputRef}
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                        className="w-full pl-10 pr-4 py-3 bg-white/[0.05] border border-white/[0.06] rounded-lg text-[#E8E6E1] placeholder:text-[#E8E6E1]/40 focus:outline-none focus:border-[#4DA6FF]/50 focus:ring-1 focus:ring-[#4DA6FF]/30 transition-all duration-200"
                        disabled={isLoading}
                        required
                        aria-describedby={error ? 'form-error' : undefined}
                      />
                    </div>
                  </div>

                  {/* Company Input */}
                  <div className="space-y-2">
                    <label htmlFor="contact-company" className="text-xs uppercase tracking-wide text-[#E8E6E1]/60">
                      Company Name
                    </label>
                    <div className="relative group">
                      <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#E8E6E1]/40 group-focus-within:text-[#4DA6FF]/70 transition-colors duration-200" />
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Your Company"
                        value={company}
                        onChange={(e) => { setCompany(e.target.value); setError(''); }}
                        className="w-full pl-10 pr-4 py-3 bg-white/[0.05] border border-white/[0.06] rounded-lg text-[#E8E6E1] placeholder:text-[#E8E6E1]/40 focus:outline-none focus:border-[#4DA6FF]/50 focus:ring-1 focus:ring-[#4DA6FF]/30 transition-all duration-200"
                        disabled={isLoading}
                        required
                      />
                    </div>
                  </div>

                  {/* Error message */}
                  {error && (
                    <div id="form-error" className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400 animate-in fade-in slide-in-from-top-2 duration-200" role="alert">
                      {error}
                    </div>
                  )}

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-4 bg-[#4DA6FF] text-[#111114] rounded-lg font-medium text-sm transition-all duration-300 hover:bg-[#3A96FF] hover:shadow-[0_4px_20px_rgba(52,211,153,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Request Demo
                  </button>

                  {/* Terms note */}
                  <p className="text-xs text-[#E8E6E1]/40 text-center">
                    By submitting, you agree to our{' '}
                    <a href="#" className="text-[#E8E6E1]/60 hover:text-[#4DA6FF] underline transition-colors duration-200">
                      Privacy Policy
                    </a>
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
