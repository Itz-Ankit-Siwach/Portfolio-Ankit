import { useEffect, useRef } from 'react';
import './InteractiveCursor.css';

export default function InteractiveCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let activeInteractive = false;
    let magneticEl = null;
    let rafId;

    const onPointerMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
        dotRef.current.style.opacity = '1';
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--spot-x', `${target.x}px`);
        spotlightRef.current.style.setProperty('--spot-y', `${target.y}px`);
        spotlightRef.current.style.opacity = '1';
      }

      const interactive = e.target.closest('a, button, [role="button"], .case-featured-media, .case-card-media');
      activeInteractive = Boolean(interactive);
      if (ringRef.current) {
        ringRef.current.classList.toggle('is-interactive', activeInteractive);
        ringRef.current.style.opacity = '1';
      }

      // Subtle magnetic pull on primary/secondary buttons
      const nextMagnetic = e.target.closest('.btn-primary, .btn-secondary');
      if (magneticEl && magneticEl !== nextMagnetic) {
        magneticEl.style.transform = '';
      }
      magneticEl = nextMagnetic;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        magneticEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (spotlightRef.current) spotlightRef.current.style.opacity = '0';
      if (magneticEl) {
        magneticEl.style.transform = '';
        magneticEl = null;
      }
    };

    const animate = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (magneticEl) magneticEl.style.transform = '';
    };
  }, []);

  return (
    <>
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
