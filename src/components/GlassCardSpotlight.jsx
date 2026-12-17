import { useEffect } from 'react';

const TILT_SELECTOR = '.project-card, .service-card, .skill-card, .value-item, .cert-card, .testimonial-card, .timeline-card, .edu-card';

export const GlassCardSpotlight = () => {
  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reducedMotion) return;

    let rafId = null;
    let lastEvent = null;

    const updateEffects = () => {
      rafId = null;
      const e = lastEvent;
      if (!e) return;

      const cards = document.querySelectorAll('.glass-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        const isHovered =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;

        if (card.matches(TILT_SELECTOR)) {
          if (isHovered && rect.width > 0 && rect.height > 0) {
            const normX = (x / rect.width - 0.5) * 2;
            const normY = (y / rect.height - 0.5) * 2;
            const tiltX = (-normY * 4.5).toFixed(2);
            const tiltY = (normX * 4.5).toFixed(2);
            card.style.setProperty('--tilt-x', `${tiltX}deg`);
            card.style.setProperty('--tilt-y', `${tiltY}deg`);
            card.classList.add('tilt-active');
          } else if (card.classList.contains('tilt-active')) {
            card.classList.remove('tilt-active');
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--tilt-y', '0deg');
          }
        }
      });

      const buttons = document.querySelectorAll('.btn');
      buttons.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);

        if (dist < Math.max(rect.width, 90) * 0.75) {
          btn.style.setProperty('--mag-x', `${(dx * 0.14).toFixed(1)}px`);
          btn.style.setProperty('--mag-y', `${(dy * 0.14).toFixed(1)}px`);
        } else {
          btn.style.setProperty('--mag-x', '0px');
          btn.style.setProperty('--mag-y', '0px');
        }
      });
    };

    const handleMouseMove = (e) => {
      lastEvent = e;
      if (!rafId) {
        rafId = requestAnimationFrame(updateEffects);
      }
    };

    const resetAll = () => {
      document.querySelectorAll('.tilt-active').forEach((c) => c.classList.remove('tilt-active'));
      document.querySelectorAll('.btn').forEach((b) => {
        b.style.setProperty('--mag-x', '0px');
        b.style.setProperty('--mag-y', '0px');
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', resetAll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', resetAll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
};
