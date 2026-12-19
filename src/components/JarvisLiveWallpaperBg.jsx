import React, { useEffect, useRef } from 'react';

export const JarvisLiveWallpaperBg = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
      return;
    }
    const timer = setTimeout(() => {
      v.play().catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="jarvis-live-wallpaper-container" aria-hidden="true">
      <video
        ref={videoRef}
        src="/video/jarvis_hud_opt.mp4"
        poster="/images/jarvis_preview.gif"
        preload="metadata"
        loop
        muted
        playsInline
        className="jarvis-video-element"
      />

      <style>{`
        .jarvis-live-wallpaper-container {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 0;
          opacity: 0.34;
          overflow: hidden;
          mix-blend-mode: screen;
        }
        .jarvis-video-element {
          width: 93vw;
          height: 93vh;
          object-fit: contain;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(1.75);
          filter: contrast(115%) saturate(1.3);
        }

        [data-theme="light"] .jarvis-live-wallpaper-container {
          mix-blend-mode: multiply;
          opacity: 0.25;
        }
        [data-theme="light"] .jarvis-video-element {
          filter: invert(0.92) hue-rotate(190deg) saturate(1.35) contrast(140%);
        }

        @media (max-width: 768px) {
          .jarvis-video-element {
            width: 98vw;
            height: 98vh;
            transform: translate(-50%, -50%) scale(1.75);
          }
          .jarvis-live-wallpaper-container {
            opacity: 0.24;
          }
        }
      `}</style>
    </div>
  );
};
