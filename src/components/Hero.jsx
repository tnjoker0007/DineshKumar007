import React, { useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Instagram, Twitter, Linkedin, Github, ArrowDown, Download, Send, Cpu, ShieldCheck, Activity, Sparkles } from 'lucide-react';

export const Hero = () => {
  const { data, setCurrentPage } = usePortfolio();
  const { personalInfo } = data;
  const stageRef = useRef(null);
  const rafRef = useRef(null);

  const handleStageMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = stageRef.current;
    if (!el || rafRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = el.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
      el.style.setProperty('--hx', `${(nx * 14).toFixed(1)}px`);
      el.style.setProperty('--hy', `${(ny * 14).toFixed(1)}px`);
      el.style.setProperty('--hrx', `${(-ny * 7).toFixed(1)}deg`);
      el.style.setProperty('--hry', `${(nx * 7).toFixed(1)}deg`);
    });
  };

  const resetStage = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--hx', '0px');
    el.style.setProperty('--hy', '0px');
    el.style.setProperty('--hrx', '0deg');
    el.style.setProperty('--hry', '0deg');
  };

  const scrollToAbout = () => {
    const target = document.getElementById('about-section');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="hero-section"
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={resetStage}
    >
      <div className="container">
        {/* Top Decorative JARVIS Command Center Status Bar */}
        <div className="jarvis-boot-strip animate-slide-up">
          <div className="boot-banner-left">
            <span className="boot-dot"></span>
            <span className="boot-cmd-text">SYSTEM INITIALIZED // WELCOME TO MY DIGITAL WORLD</span>
          </div>
          <div className="boot-telemetry-pills" aria-hidden="true">
            <span className="hud-status-pill"><Activity size={12} /> SYSTEM ONLINE</span>
            <span className="hud-status-pill"><Cpu size={12} /> AI CORE ACTIVE</span>
            <span className="hud-status-pill"><ShieldCheck size={12} /> DEVELOPER PROFILE LOADED</span>
            <span className="hud-status-pill pill-emerald">ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>

        <div className="hero-grid">
          {/* Left Column: Futuristic Command Introduction */}
          <div className="hero-content animate-slide-left">
            <div className="badge badge-emerald animate-glow">
              <span className="dot-pulse"></span>
              {personalInfo.statusBadge}
            </div>

            <div className="hero-text">
              <span className="hero-greeting">&gt;_ IDENTITY_VERIFIED //</span>
              <h1 className="hero-title">{personalInfo.name}</h1>
              <h2 className="hero-title-subtitle">{personalInfo.title}</h2>

              <p className="hero-tagline">{personalInfo.tagline}</p>
              <p className="hero-bio">{personalInfo.bio}</p>

              {/* Existing Action CTAs Preserved */}
              <div className="hero-actions">
                <a
                  href="/Dinesh_Kumar_E_Resume.pdf"
                  download="Dinesh_Kumar_E_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Download size={17} />
                  <span>Hire Me</span>
                </a>

                <button
                  className="btn btn-secondary"
                  onClick={() => setCurrentPage('hire')}
                >
                  <Send size={16} />
                  <span>Download CV</span>
                </button>
              </div>
            </div>

            <button type="button" className="hero-scroll-cue" onClick={scrollToAbout}>
              <span className="scroll-cue-line"></span>
              <ArrowDown size={14} className="scroll-cue-arrow" />
              <span>INITIATE SYSTEM SCAN</span>
            </button>
          </div>

          {/* Right Column: Central Holographic Arc-Reactor Portrait HUD */}
          <div className="hero-visual animate-slide-right">
            <div className="hero-3d-stage">
              <div className="reactor-aura" aria-hidden="true"></div>

              {/* Calibrated SVG Mechanical HUD Reticle Rings */}
              <svg className="hud-svg-reticle reticle-outer" viewBox="0 0 440 440" aria-hidden="true">
                <circle cx="220" cy="220" r="206" fill="none" stroke="rgba(0, 240, 255, 0.35)" strokeWidth="1.5" strokeDasharray="16 10 4 10" />
                <circle cx="220" cy="220" r="190" fill="none" stroke="rgba(0, 136, 255, 0.45)" strokeWidth="2" strokeDasharray="55 32 18 32" />
              </svg>

              <svg className="hud-svg-reticle reticle-inner" viewBox="0 0 440 440" aria-hidden="true">
                <circle cx="220" cy="220" r="172" fill="none" stroke="rgba(0, 240, 255, 0.6)" strokeWidth="2.5" strokeDasharray="40 25 8 25" />
              </svg>

              {/* Floating Holographic HUD Readouts */}
              <div className="hero-hud-chip chip-top-left" aria-hidden="true">
                <Cpu size={13} className="hud-chip-icon" />
                <span>CORE // ARC-01</span>
              </div>
              <div className="hero-hud-chip chip-top-right" aria-hidden="true">
                <Sparkles size={13} className="hud-chip-icon" />
                <span>{personalInfo.location}</span>
              </div>

              <div className="avatar-frame">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="avatar-img"
                />
                <div className="avatar-scan-beam" aria-hidden="true"></div>
              </div>

              {/* Social Media Icons Dock */}
              <div className="social-icons">
                {personalInfo.socials?.github && (
                  <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                    <Github size={19} />
                  </a>
                )}
                {personalInfo.socials?.instagram && (
                  <a href={personalInfo.socials.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                    <Instagram size={19} />
                  </a>
                )}
                {personalInfo.socials?.twitter && (
                  <a href={personalInfo.socials.twitter} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X / Twitter">
                    <Twitter size={19} />
                  </a>
                )}
                {personalInfo.socials?.linkedin && (
                  <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                    <Linkedin size={19} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: 2.2rem 0 5rem;
          overflow: hidden;
          min-height: calc(100vh - 76px);
          display: flex;
          align-items: center;
          --hx: 0px;
          --hy: 0px;
          --hrx: 0deg;
          --hry: 0deg;
        }
        .jarvis-boot-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          padding: 0.65rem 1rem;
          margin-bottom: 2.4rem;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-light);
          backdrop-filter: blur(12px);
          filter: grayscale(100%);
          transition: all var(--transition-normal);
        }
        .jarvis-boot-strip:hover {
          filter: grayscale(0%);
          background: rgba(0, 240, 255, 0.06);
          border-color: var(--pop-cyan);
          box-shadow: 0 0 26px -6px rgba(0, 240, 255, 0.4);
        }
        .boot-banner-left {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .boot-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--text-main);
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.65);
          animation: pulseGlow 2s ease-in-out infinite;
          transition: all var(--transition-fast);
        }
        .jarvis-boot-strip:hover .boot-dot {
          background: var(--pop-cyan);
          box-shadow: 0 0 14px var(--pop-cyan);
        }
        .boot-cmd-text {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text-main);
          transition: color var(--transition-fast);
        }
        .jarvis-boot-strip:hover .boot-cmd-text {
          color: var(--pop-cyan);
        }
        .boot-telemetry-pills {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .hud-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.24rem 0.62rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-light);
          font-family: var(--font-mono);
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          transition: all var(--transition-fast);
        }
        .jarvis-boot-strip:hover .hud-status-pill {
          background: rgba(0, 136, 255, 0.12);
          border-color: rgba(0, 240, 255, 0.35);
          color: #e0f7ff;
        }
        .jarvis-boot-strip:hover .hud-status-pill.pill-emerald {
          color: var(--pop-emerald);
          border-color: rgba(16, 185, 129, 0.45);
          background: rgba(16, 185, 129, 0.12);
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 3rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }
        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.15rem;
        }
        .hero-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.7rem;
        }
        .hero-greeting {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .hero-text:hover .hero-greeting {
          color: var(--pop-cyan);
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 4.8vw, 4rem);
          font-weight: 800;
          line-height: 1.05;
          margin: 0;
          letter-spacing: 0.01em;
          color: var(--text-main);
        }
        .hero-title-subtitle {
          font-family: var(--font-hud);
          font-size: clamp(1.38rem, 2.4vw, 2rem);
          font-weight: 700;
          line-height: 1.2;
          margin: 0.1rem 0 0.25rem;
          letter-spacing: 0.03em;
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: filter var(--transition-normal);
        }
        .hero-text:hover .hero-title-subtitle {
          background: var(--pop-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-tagline {
          font-size: 1.06rem;
          font-weight: 600;
          color: var(--text-main);
          opacity: 0.94;
          max-width: 560px;
        }
        .hero-bio {
          font-size: 0.94rem;
          color: var(--text-muted);
          line-height: 1.72;
          max-width: 560px;
          padding-left: 0.9rem;
          border-left: 2px solid var(--border-light);
          transition: border-color var(--transition-fast);
        }
        .hero-text:hover .hero-bio {
          border-left-color: var(--pop-cyan);
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1.1rem;
          flex-wrap: wrap;
        }
        .hero-actions .btn {
          padding: 0.9rem 1.95rem;
        }
        .hero-scroll-cue {
          margin-top: 1.2rem;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: transparent;
          border: none;
          color: var(--text-dim);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          cursor: pointer;
          transition: color var(--transition-fast);
        }
        .hero-scroll-cue:hover {
          color: var(--pop-cyan);
        }
        .scroll-cue-line {
          width: 28px;
          height: 1px;
          background: currentColor;
        }
        .scroll-cue-arrow {
          animation: float 2.2s ease-in-out infinite;
        }

        /* Holographic Arc-Reactor 3D Portrait Stage (B&W at Rest, Color Pop on Hover) */
        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }
        .hero-3d-stage {
          position: relative;
          width: 440px;
          height: 440px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: perspective(1100px) rotateX(var(--hrx)) rotateY(var(--hry));
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          transform-style: preserve-3d;
        }
        .reactor-aura {
          position: absolute;
          width: 390px;
          height: 390px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.16) 0%, rgba(163, 163, 163, 0.08) 45%, transparent 72%);
          filter: blur(22px);
          transform: translate3d(calc(var(--hx) * -0.5), calc(var(--hy) * -0.5), -30px);
          pointer-events: none;
          transition: background 0.4s ease, transform 0.25s ease-out;
        }
        .hero-3d-stage:hover .reactor-aura {
          background: radial-gradient(circle, rgba(0, 240, 255, 0.36) 0%, rgba(168, 85, 247, 0.22) 45%, transparent 72%);
        }
        .hud-svg-reticle {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          filter: grayscale(100%) brightness(1.5);
          transition: filter 0.4s ease;
        }
        .hero-3d-stage:hover .hud-svg-reticle {
          filter: grayscale(0%) drop-shadow(0 0 12px rgba(0, 240, 255, 0.55));
        }
        .reticle-outer {
          animation: orbitSpin 30s linear infinite;
        }
        .reticle-inner {
          animation: orbitSpinReverse 18s linear infinite;
        }
        .avatar-frame {
          position: relative;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          padding: 8px;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.55), rgba(12, 12, 12, 0.95) 50%, rgba(163, 163, 163, 0.55));
          box-shadow: 0 0 42px rgba(255, 255, 255, 0.14), inset 0 0 24px rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transform: translate3d(calc(var(--hx) * 0.65), calc(var(--hy) * 0.65), 24px);
          transition: transform 0.25s ease-out, box-shadow 0.4s ease, background 0.4s ease;
        }
        .hero-3d-stage:hover .avatar-frame {
          background: linear-gradient(145deg, #00f0ff, #2563eb 50%, #ec4899);
          box-shadow:
            0 0 55px rgba(0, 240, 255, 0.48),
            0 0 36px rgba(236, 72, 153, 0.32);
        }
        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          filter: grayscale(100%) contrast(1.12);
          background-color: var(--bg-secondary);
          transition: filter 0.45s ease;
        }
        .hero-3d-stage:hover .avatar-img {
          filter: grayscale(0%) saturate(1.18) contrast(1.04);
        }
        .avatar-scan-beam {
          position: absolute;
          left: 0;
          right: 0;
          height: 36px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          border-bottom: 1.5px solid rgba(255, 255, 255, 0.55);
          animation: avatarScan 4.5s ease-in-out infinite;
          pointer-events: none;
        }
        .hero-3d-stage:hover .avatar-scan-beam {
          background: linear-gradient(180deg, transparent, rgba(0, 240, 255, 0.28), transparent);
          border-bottom-color: rgba(0, 240, 255, 0.85);
        }
        @keyframes avatarScan {
          0%, 100% { transform: translateY(-160px); opacity: 0.25; }
          50% { transform: translateY(160px); opacity: 0.85; }
        }
        .hero-hud-chip {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.45rem 0.85rem;
          border-radius: var(--radius-full);
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--border-light);
          box-shadow: var(--glass-shadow);
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text-main);
          z-index: 6;
          white-space: nowrap;
          transition: all var(--transition-fast);
        }
        .hero-3d-stage:hover .hero-hud-chip {
          border-color: var(--pop-cyan);
          box-shadow: 0 0 22px rgba(0, 240, 255, 0.32);
        }
        .chip-top-left {
          top: 32px;
          left: -10px;
          transform: translate3d(calc(var(--hx) * 1.15), calc(var(--hy) * 1.15), 40px);
        }
        .chip-top-right {
          top: 72px;
          right: -14px;
          transform: translate3d(calc(var(--hx) * -1.0), calc(var(--hy) * 1.0), 45px);
        }
        .hud-chip-icon { color: var(--text-main); transition: color var(--transition-fast); }
        .hero-3d-stage:hover .hud-chip-icon { color: var(--pop-cyan); }

        .social-icons {
          position: absolute;
          bottom: 8px;
          left: 50%;
          transform: translate3d(calc(-50% + var(--hx) * 0.85), calc(var(--hy) * 0.85), 42px);
          display: flex;
          gap: 0.7rem;
          padding: 0.45rem 0.85rem;
          border-radius: var(--radius-full);
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--border-light);
          box-shadow: var(--glass-shadow);
          z-index: 10;
        }
        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-light);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          text-decoration: none;
        }
        .social-icon:hover {
          background: var(--pop-btn-gradient);
          border-color: transparent;
          color: #ffffff;
          transform: translateY(-3px);
          box-shadow: 0 0 24px rgba(0, 240, 255, 0.65);
        }

        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.8rem;
            text-align: center;
          }
          .hero-content, .hero-text {
            align-items: center;
          }
          .hero-bio {
            border-left: none;
            padding-left: 0;
          }
          .hero-actions, .hero-scroll-cue {
            justify-content: center;
          }
          .hero-3d-stage { width: 340px; height: 340px; }
          .reactor-aura { width: 300px; height: 300px; }
          .avatar-frame { width: 238px; height: 238px; }
          .chip-top-left { top: 10px; left: 0; }
          .chip-top-right { top: 44px; right: 0; }
        }
        @media (max-width: 640px) {
          .boot-telemetry-pills { display: none; }
          .hero-3d-stage { width: 280px; height: 280px; }
          .reactor-aura { width: 250px; height: 250px; }
          .avatar-frame { width: 196px; height: 196px; }
          .hero-hud-chip { display: none; }
          .hero-actions { flex-direction: column; width: 100%; }
          .hero-actions .btn { width: 100%; }
        }
      `}</style>
    </section>
  );
};
