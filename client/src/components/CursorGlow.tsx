/*
 * CursorGlow — Sitewide subtle radial gradient that follows the cursor.
 * Adds depth to dark sections without being distracting.
 */
import { useState, useEffect } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-[background] duration-500 ease-out"
      style={{
        background: `radial-gradient(700px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.035), transparent 40%)`,
      }}
      aria-hidden="true"
    />
  );
}
