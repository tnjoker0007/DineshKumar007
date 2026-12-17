import React, { useEffect, useState } from 'react';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable custom cursor on touch screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const handleElementHover = () => {
      const interactiveEls = document.querySelectorAll('a, button, input, select, textarea, .glass-card, .admin-tab, [role="button"]');
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    handleElementHover();
    const interval = setInterval(handleElementHover, 2500);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let animationFrameId;
    const follow = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.18,
        y: prev.y + (position.y - prev.y) * 0.18,
      }));
      animationFrameId = requestAnimationFrame(follow);
    };
    animationFrameId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="custom-cursor-container">
      {/* Primary Dot Cursor */}
      <div 
        className={`cursor-dot ${isHovered ? 'hovered' : ''} ${isClicked ? 'clicked' : ''}`} 
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
      {/* Trailing Outer Ring Cursor */}
      <div 
        className={`cursor-ring ${isHovered ? 'hovered' : ''} ${isClicked ? 'clicked' : ''}`} 
        style={{ transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)` }}
      />

      <style>{`
        @media (pointer: coarse) {
          .custom-cursor-container { display: none !important; }
        }
        .custom-cursor-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 999999;
        }
        .cursor-dot {
          position: fixed;
          top: -4px;
          left: -4px;
          width: 8px;
          height: 8px;
          background: var(--accent-primary);
          border-radius: 2px;
          pointer-events: none;
          box-shadow: 0 0 12px var(--accent-primary);
          transition: width 0.2s, height 0.2s, background-color 0.2s, transform 0.2s;
          will-change: transform;
        }
        .cursor-dot.hovered {
          width: 12px;
          height: 12px;
          top: -6px;
          left: -6px;
          background: var(--accent-tertiary);
          box-shadow: 0 0 18px var(--accent-tertiary);
        }
        .cursor-ring {
          position: fixed;
          top: -18px;
          left: -18px;
          width: 36px;
          height: 36px;
          border: 1.5px solid var(--accent-soft-border);
          border-radius: 50%;
          pointer-events: none;
          box-shadow: 0 0 18px var(--accent-soft);
          transition: width 0.25s ease-out, height 0.25s ease-out, top 0.25s ease-out, left 0.25s ease-out, border-color 0.25s;
          will-change: transform;
        }
        .cursor-ring.hovered {
          top: -26px;
          left: -26px;
          width: 52px;
          height: 52px;
          border-color: var(--accent-primary);
          background: var(--accent-soft);
          box-shadow: 0 0 28px var(--accent-soft);
        }
        .cursor-ring.clicked {
          transform: scale(0.85);
          border-color: var(--accent-secondary);
        }
      `}</style>
    </div>
  );
};
