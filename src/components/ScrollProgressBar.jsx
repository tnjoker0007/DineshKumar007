import React, { useEffect, useRef } from 'react';

export const ScrollProgressBar = () => {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateBar = () => {
      rafId = null;
      if (!barRef.current) return;
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      barRef.current.style.width = `${scrolled.toFixed(2)}%`;
    };

    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateBar);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="scroll-progress-container">
      <div ref={barRef} className="scroll-progress-bar" style={{ width: '0%' }} />

      <style>{`
        .scroll-progress-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 3.5px;
          background: rgba(255, 255, 255, 0.05);
          z-index: 999999;
          pointer-events: none;
        }
        .scroll-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #00f0ff 0%, #3b82f6 50%, #ec4899 100%);
        }
      `}</style>
    </div>
  );
};
