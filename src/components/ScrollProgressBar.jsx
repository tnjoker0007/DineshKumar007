import React, { useEffect, useState } from 'react';

export const ScrollProgressBar = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollPercent(scrolled || 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-progress-container">
      <div 
        className="scroll-progress-bar" 
        style={{ width: `${scrollPercent}%` }}
      />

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
          background: var(--gradient-brand);
          box-shadow: 0 0 14px var(--accent-soft-border);
          transition: width 0.1s ease-out;
        }
      `}</style>
    </div>
  );
};
