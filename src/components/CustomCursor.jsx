import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, .glass-card, .admin-tab, [role="button"]';

export const CustomCursor = () => {
  const containerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let mx = -100;
    let my = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;
    let rafId = null;

    const show = () => {
      if (!visible && containerRef.current) {
        visible = true;
        containerRef.current.style.opacity = '1';
      }
    };

    const hide = () => {
      if (visible && containerRef.current) {
        visible = false;
        containerRef.current.style.opacity = '0';
      }
    };

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        tx = mx;
        ty = my;
        show();
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
    };

    const onMouseOver = (e) => {
      const hit = e.target && e.target.closest ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      if (dotRef.current) dotRef.current.classList.toggle('hovered', !!hit);
      if (ringRef.current) ringRef.current.classList.toggle('hovered', !!hit);
    };

    const onMouseDown = () => {
      if (dotRef.current) dotRef.current.classList.add('clicked');
      if (ringRef.current) ringRef.current.classList.add('clicked');
    };

    const onMouseUp = () => {
      if (dotRef.current) dotRef.current.classList.remove('clicked');
      if (ringRef.current) ringRef.current.classList.remove('clicked');
    };

    const tick = () => {
      if (visible && ringRef.current) {
        tx += (mx - tx) * 0.22;
        ty += (my - ty) * 0.22;
        ringRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
    };
  }, []);

  return (
    <div ref={containerRef} className="custom-cursor-container" style={{ opacity: 0 }}>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />

      <style>{`
        @media (pointer: coarse), (prefers-reduced-motion: reduce) {
          .custom-cursor-container { display: none !important; }
        }
        .custom-cursor-container {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 999999;
          transition: opacity 0.15s ease;
        }
        .cursor-dot {
          position: fixed;
          top: -4px;
          left: -4px;
          width: 8px;
          height: 8px;
          background: #ffffff;
          border-radius: 50%;
          pointer-events: none;
          box-shadow: 0 0 8px rgba(255, 255, 255, 0.7);
          transition: width 0.16s, height 0.16s, background-color 0.16s, box-shadow 0.16s;
          will-change: transform;
        }
        .cursor-dot.hovered {
          width: 11px;
          height: 11px;
          top: -5.5px;
          left: -5.5px;
          background: #00f0ff;
          box-shadow: 0 0 16px #00f0ff, 0 0 28px rgba(236, 72, 153, 0.7);
        }
        .cursor-ring {
          position: fixed;
          top: -20px;
          left: -20px;
          width: 40px;
          height: 40px;
          border: 1.5px dashed rgba(255, 255, 255, 0.55);
          border-radius: 50%;
          pointer-events: none;
          transition: width 0.2s ease-out, height 0.2s ease-out, top 0.2s ease-out, left 0.2s ease-out, border-color 0.2s, box-shadow 0.2s;
          will-change: transform;
        }
        .cursor-ring.hovered {
          top: -26px;
          left: -26px;
          width: 52px;
          height: 52px;
          border-style: solid;
          border-color: #00f0ff;
          background: rgba(0, 240, 255, 0.08);
          box-shadow: 0 0 24px rgba(0, 240, 255, 0.42);
        }
        .cursor-ring.clicked {
          border-color: #ec4899;
        }
      `}</style>
    </div>
  );
};
