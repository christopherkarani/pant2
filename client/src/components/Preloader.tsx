/*
 * Preloader — elegant loading screen shown on initial page load
 * Fades out once content is ready
 */
import { useState, useEffect } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setVisible(false), 600);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] bg-[#111114] flex items-center justify-center transition-opacity duration-600 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
        <div className={`w-12 h-12 rounded-full bg-[#4DA6FF] flex items-center justify-center transition-transform duration-700 ${fadeOut ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        {/* Loading bar */}
        <div className="w-32 h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
          <div className="h-full bg-[#4DA6FF] rounded-full animate-[loadBar_1.2s_ease-in-out]" />
        </div>
      </div>
    </div>
  );
}
