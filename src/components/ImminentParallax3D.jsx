import React, { useEffect, useRef } from 'react';

export const ImminentParallax3D = () => {
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const layers = Array.from(scene.querySelectorAll('.imminent-layer'));
    const depths = layers.map((el) => parseFloat(el.getAttribute('data-depth') || '0'));

    const scalarX = 25;
    const scalarY = 15;
    const frictionX = 0.1;
    const frictionY = 0.1;
    const invertX = true;
    const invertY = true;

    let ww = window.innerWidth;
    let wh = window.innerHeight;
    let wcx = ww * 0.5;
    let wcy = wh * 0.5;
    let wrx = Math.max(wcx, ww - wcx);
    let wry = Math.max(wcy, wh - wcy);

    let ix = 0;
    let iy = 0;
    let vx = 0;
    let vy = 0;
    let rafId = null;

    const updateDimensions = () => {
      ww = window.innerWidth;
      wh = window.innerHeight;
      wcx = ww * 0.5;
      wcy = wh * 0.5;
      wrx = Math.max(wcx, ww - wcx);
      wry = Math.max(wcy, wh - wcy);
    };

    const onMouseMove = (e) => {
      ix = (e.clientX - wcx) / (wrx || 1);
      iy = (e.clientY - wcy) / (wry || 1);
    };

    const onDeviceOrientation = (e) => {
      if (e.beta !== null && e.gamma !== null) {
        ix = Math.max(-1, Math.min(1, (e.gamma || 0) / 30));
        iy = Math.max(-1, Math.min(1, (e.beta || 0) / 30));
      }
    };

    const animate = () => {
      const mx = ix * ww * (scalarX / 100);
      const my = iy * wh * (scalarY / 100);

      vx += (mx - vx) * frictionX;
      vy += (my - vy) * frictionY;

      for (let i = 0; i < layers.length; i++) {
        const depth = depths[i];
        const xOffset = (vx * depth * (invertX ? -1 : 1)).toFixed(2);
        const yOffset = (vy * depth * (invertY ? -1 : 1)).toFixed(2);
        layers[i].style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
    window.addEventListener('resize', updateDimensions);
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  return (
    <div className="imminent-parallax-wrapper" aria-hidden="true">
      <ul ref={sceneRef} className="imminent-scene">
        {/* Depth 0.25: Sphere */}
        <li className="imminent-layer" data-depth="0.25">
          <div className="imminent-sphere">
            <img src="/images/imminent/sphere.png" alt="" />
          </div>
        </li>

        {/* Depth 0.40: Far Flakes */}
        <li className="imminent-layer" data-depth="0.40">
          <div className="imminent-flake f-d1-2">
            <img src="/images/imminent/flakes/depth1/flakes2.png" alt="" />
          </div>
          <div className="imminent-flake f-d1-4">
            <img src="/images/imminent/flakes/depth1/flakes4.png" alt="" />
          </div>
        </li>

        {/* Depth 0.50: Mid-Far Flakes */}
        <li className="imminent-layer" data-depth="0.50">
          <div className="imminent-flake f-d2-1">
            <img src="/images/imminent/flakes/depth2/flakes1.png" alt="" />
          </div>
          <div className="imminent-flake f-d2-2">
            <img src="/images/imminent/flakes/depth2/flakes2.png" alt="" />
          </div>
        </li>

        {/* Depth 0.60: Mid Flakes */}
        <li className="imminent-layer" data-depth="0.60">
          <div className="imminent-flake f-d3-2">
            <img src="/images/imminent/flakes/depth3/flakes2.png" alt="" />
          </div>
          <div className="imminent-flake f-d3-3">
            <img src="/images/imminent/flakes/depth3/flakes3.png" alt="" />
          </div>
          <div className="imminent-flake f-d3-4">
            <img src="/images/imminent/flakes/depth3/flakes4.png" alt="" />
          </div>
        </li>

        {/* Depth 0.80: Near Flakes */}
        <li className="imminent-layer" data-depth="0.80">
          <div className="imminent-flake f-d4">
            <img src="/images/imminent/flakes/depth4/flakes.png" alt="" />
          </div>
        </li>

        {/* Depth 1.00: Foreground Flakes */}
        <li className="imminent-layer" data-depth="1.00">
          <div className="imminent-flake f-d5">
            <img src="/images/imminent/flakes/depth5/flakes.png" alt="" />
          </div>
        </li>
      </ul>

      <style>{`
        .imminent-parallax-wrapper {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .imminent-scene {
          position: relative;
          width: 100%;
          height: 100%;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .imminent-layer {
          position: absolute;
          inset: -6%;
          width: 112%;
          height: 112%;
          will-change: transform;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }
        .imminent-sphere {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.92);
          opacity: 0.24;
          filter: invert(1) sepia(1) saturate(5) hue-rotate(175deg) drop-shadow(0 0 36px rgba(0, 240, 255, 0.45));
        }
        [data-theme="light"] .imminent-sphere {
          filter: sepia(1) saturate(4) hue-rotate(185deg) drop-shadow(0 0 28px rgba(2, 132, 199, 0.35));
          opacity: 0.22;
        }
        .imminent-flake {
          position: absolute;
          opacity: 0.48;
          filter: invert(1) sepia(1) saturate(5) hue-rotate(190deg) brightness(1.2) drop-shadow(0 0 18px rgba(0, 240, 255, 0.45));
        }
        .f-d2-1, .f-d3-3, .f-d5 {
          filter: invert(1) sepia(1) saturate(6) hue-rotate(275deg) brightness(1.2) drop-shadow(0 0 18px rgba(236, 72, 153, 0.45));
        }
        [data-theme="light"] .imminent-flake {
          filter: sepia(1) saturate(4.5) hue-rotate(185deg) brightness(0.85);
          opacity: 0.36;
        }
        [data-theme="light"] .f-d2-1,
        [data-theme="light"] .f-d3-3,
        [data-theme="light"] .f-d5 {
          filter: sepia(1) saturate(5) hue-rotate(280deg) brightness(0.85);
        }
        .imminent-flake img {
          display: block;
          max-width: 100%;
          height: auto;
          transform: scale(0.68);
        }
        .f-d1-2 { right: 36%; top: 22%; }
        .f-d1-4 { right: 6%; top: 8%; }
        .f-d2-1 { left: 14%; top: 28%; opacity: 0.22; }
        .f-d2-2 { right: 20%; bottom: 16%; opacity: 0.22; }
        .f-d3-2 { right: 16%; bottom: 22%; }
        .f-d3-3 { left: 10%; bottom: 16%; }
        .f-d3-4 { left: 12%; top: 52%; }
        .f-d4 { left: -4%; top: 32%; opacity: 0.26; }
        .f-d5 { right: -12%; top: 6%; opacity: 0.24; }

        @media (max-width: 768px) {
          .imminent-flake img { transform: scale(0.45); }
          .f-d4, .f-d5 { opacity: 0.14; }
        }
      `}</style>
    </div>
  );
};

