import React, { useEffect, useRef } from 'react';

export const BlackPearlShipBg = () => {
  const frameRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateRotation = () => {
      rafId = null;
      if (!frameRef.current) return;
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / (height || 1)) * 360;
      frameRef.current.style.transform = `rotate(${scrolled.toFixed(1)}deg)`;
    };

    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateRotation);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="black-pearl-ship-container" aria-hidden="true">
      <div ref={frameRef} className="black-pearl-frame">
        <img 
          src="/images/black_pearl_ship.png" 
          alt="Black Pearl Pirate Ship" 
          className="black-pearl-img"
          loading="lazy"
        />
      </div>

      <style>{`
        .black-pearl-ship-container {
          position: fixed;
          top: 50%;
          right: 3%;
          width: 420px;
          height: 420px;
          transform: translateY(-50%);
          pointer-events: none;
          z-index: 0;
          opacity: 0.3;
          mix-blend-mode: screen;
        }
        .black-pearl-frame {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform;
          filter: saturate(1.25);
        }
        .black-pearl-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }

        [data-theme="light"] .black-pearl-ship-container {
          mix-blend-mode: multiply;
          opacity: 0.28;
        }
        [data-theme="light"] .black-pearl-frame {
          filter: invert(0.85) saturate(1.3);
        }

        @media (max-width: 1024px) {
          .black-pearl-ship-container {
            width: 300px;
            height: 300px;
            right: -40px;
            opacity: 0.22;
          }
        }
        @media (max-width: 640px) {
          .black-pearl-ship-container {
            width: 220px;
            height: 220px;
            right: -60px;
            opacity: 0.18;
          }
        }
      `}</style>
    </div>
  );
};
