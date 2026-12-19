import { useEffect } from 'react';

const TILT_SELECTOR = '.project-card, .service-card, .skill-card, .value-item, .cert-card, .testimonial-card, .timeline-card, .edu-card';

export const GlassCardSpotlight = () => {
  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reducedMotion) return;

    let rafId = null;
    let lastEvent = null;
    let activeCard = null;
    let activeBtn = null;

    const clearActiveCard = () => {
      if (activeCard) {
        activeCard.classList.remove('tilt-active');
        activeCard.style.removeProperty('--tilt-x');
        activeCard.style.removeProperty('--tilt-y');
        activeCard = null;
      }
    };

    const clearActiveBtn = () => {
      if (activeBtn) {
        activeBtn.style.setProperty('--mag-x', '0px');
        activeBtn.style.setProperty('--mag-y', '0px');
        activeBtn = null;
      }
    };

    const updateEffects = () => {
      rafId = null;
      const e = lastEvent;
      if (!e || !e.target || !e.target.closest) return;

      const hoveredCard = e.target.closest('.glass-card');
      if (hoveredCard !== activeCard) {
        clearActiveCard();
        activeCard = hoveredCard;
      }

      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        activeCard.style.setProperty('--mouse-x', `${x.toFixed(0)}px`);
        activeCard.style.setProperty('--mouse-y', `${y.toFixed(0)}px`);

        if (activeCard.matches(TILT_SELECTOR) && rect.width > 0 && rect.height > 0) {
          const normX = (x / rect.width - 0.5) * 2;
          const normY = (y / rect.height - 0.5) * 2;
          activeCard.style.setProperty('--tilt-x', `${(-normY * 4.2).toFixed(2)}deg`);
          activeCard.style.setProperty('--tilt-y', `${(normX * 4.2).toFixed(2)}deg`);
          activeCard.classList.add('tilt-active');
        }
      }

      const hoveredBtn = e.target.closest('.btn');
      if (hoveredBtn !== activeBtn) {
        clearActiveBtn();
        activeBtn = hoveredBtn;
      }

      if (activeBtn) {
        const rect = activeBtn.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        activeBtn.style.setProperty('--mag-x', `${(dx * 0.14).toFixed(1)}px`);
        activeBtn.style.setProperty('--mag-y', `${(dy * 0.14).toFixed(1)}px`);
      }
    };

    const handleMouseMove = (e) => {
      lastEvent = e;
      if (!rafId) {
        rafId = requestAnimationFrame(updateEffects);
      }
    };

    const resetAll = () => {
      clearActiveCard();
      clearActiveBtn();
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
