import React, { useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Instagram, Twitter, Linkedin, Github, ArrowDown, Download, Send, Cpu, Terminal, Sparkles } from 'lucide-react';

export const Hero = () => {
  const { data, setCurrentPage } = usePortfolio();
  const { personalInfo } = data;
  const stageRef = useRef(null);

  const handleStageMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--hx', `${(nx * 14).toFixed(2)}px`);
    el.style.setProperty('--hy', `${(ny * 14).toFixed(2)}px`);
    el.style.setProperty('--hrx', `${(-ny * 8).toFixed(2)}deg`);
    el.style.setProperty('--hry', `${(nx * 8).toFixed(2)}deg`);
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
      {/* Cinematic Eclipse & Dual-Spectrum Atmospheric Glows */}
      <div className="hero-glow-1" aria-hidden="true"></div>
      <div className="hero-glow-2" aria-hidden="true"></div>

      <div className="container hero-grid">
        {/* Left Column: Bold Futuristic Introduction */}
        <div className="hero-content animate-slide-left">
          <div className="hero-top-meta">
            <div className="badge badge-emerald animate-glow">
              <span className="dot-pulse"></span>
              {personalInfo.statusBadge}
            </div>
            <span className="hero-kicker">
              <Terminal size={13} />
              <span>PORTFOLIO // SYSTEM ARCHITECT</span>
            </span>
          </div>

          <div className="hero-text">
            <span className="hero-greeting">HI, I AM</span>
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
            <span>SCROLL TO EXPLORE</span>
          </button>
        </div>

        {/* Right Column: Interactive 3D Eclipse Holo-Stage */}
        <div className="hero-visual animate-slide-right">
          <div className="hero-3d-stage">
            {/* Ambient Eclipse Sphere & Dual Rings */}
            <div className="eclipse-corona" aria-hidden="true"></div>
            <div className="eclipse-ring eclipse-ring-outer" aria-hidden="true"></div>
            <div className="eclipse-ring eclipse-ring-inner" aria-hidden="true"></div>

            {/* Floating 3D HUD Telemetry Chips */}
            <div className="hero-hud-chip chip-top-left" aria-hidden="true">
              <Cpu size={14} className="hud-chip-icon-blue" />
              <span>AI • FULL-STACK • EV</span>
            </div>
            <div className="hero-hud-chip chip-top-right" aria-hidden="true">
              <Sparkles size={14} className="hud-chip-icon-red" />
              <span>{personalInfo.location}</span>
            </div>

            <div className="avatar-frame">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="avatar-img"
              />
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

      <style>{`
        .hero-section {
          position: relative;
          padding: 4.5rem 0 5rem;
          overflow: hidden;
          min-height: calc(100vh - 76px);
          display: flex;
          align-items: center;
          --hx: 0px;
          --hy: 0px;
          --hrx: 0deg;
          --hry: 0deg;
        }
        .hero-glow-1 {
          position: absolute;
          top: -180px;
          left: -160px;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(0, 180, 255, 0.22) 0%, transparent 70%);
          filter: blur(50px);
          pointer-events: none;
          z-index: 0;
        }
        .hero-glow-2 {
          position: absolute;
          bottom: -200px;
          right: -120px;
          width: 650px;
          height: 650px;
          background: radial-gradient(circle, rgba(255, 46, 76, 0.2) 0%, transparent 70%);
          filter: blur(60px);
          pointer-events: none;
          z-index: 0;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 3.5rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.25rem;
        }
        .hero-top-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.85rem;
        }
        .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--accent-primary);
          padding: 0.36rem 0.78rem;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-light);
          background: rgba(10, 14, 24, 0.65);
        }
        [data-theme="light"] .hero-kicker {
          background: rgba(255, 255, 255, 0.8);
        }
        .hero-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.75rem;
        }
        .hero-greeting {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.32em;
          color: var(--text-dim);
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.65rem, 5.2vw, 4.35rem);
          font-weight: 700;
          line-height: 1.02;
          margin: 0;
          letter-spacing: -0.04em;
          color: var(--text-main);
          text-shadow: 0 10px 40px rgba(0, 180, 255, 0.15);
        }
        .hero-title-subtitle {
          font-family: var(--font-display);
          font-size: clamp(1.45rem, 2.5vw, 2.1rem);
          font-weight: 700;
          line-height: 1.2;
          margin: 0.15rem 0 0.3rem;
          letter-spacing: -0.02em;
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-tagline {
          font-size: 1.08rem;
          font-weight: 600;
          color: var(--text-main);
          opacity: 0.92;
          max-width: 560px;
        }
        .hero-bio {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.72;
          max-width: 560px;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1.15rem;
          flex-wrap: wrap;
        }
        .hero-actions .btn {
          padding: 0.92rem 2rem;
          font-size: 0.96rem;
        }
        .hero-scroll-cue {
          margin-top: 1.4rem;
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
          color: var(--accent-primary);
        }
        .scroll-cue-line {
          width: 28px;
          height: 1px;
          background: currentColor;
        }
        .scroll-cue-arrow {
          animation: float 2.2s ease-in-out infinite;
        }

        /* Interactive 3D Eclipse Holo-Stage */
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
        .eclipse-corona {
          position: absolute;
          width: 390px;
          height: 390px;
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 35%,
            rgba(0, 180, 255, 0.42) 0%,
            rgba(37, 99, 235, 0.18) 38%,
            rgba(255, 46, 76, 0.32) 72%,
            transparent 78%
          );
          filter: blur(26px);
          transform: translate3d(calc(var(--hx) * -0.5), calc(var(--hy) * -0.5), -30px);
          transition: transform 0.25s ease-out;
          pointer-events: none;
        }
        .eclipse-ring {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .eclipse-ring-outer {
          width: 416px;
          height: 416px;
          border: 1px dashed rgba(0, 180, 255, 0.42);
          border-top-color: rgba(255, 46, 76, 0.65);
          animation: orbitSpin 26s linear infinite;
        }
        .eclipse-ring-inner {
          width: 368px;
          height: 368px;
          border: 1.5px solid rgba(255, 46, 76, 0.32);
          border-bottom-color: rgba(0, 180, 255, 0.72);
          border-left-color: transparent;
          animation: orbitSpinReverse 18s linear infinite;
        }
        .avatar-frame {
          position: relative;
          width: 325px;
          height: 325px;
          border-radius: 50%;
          padding: 9px;
          background: linear-gradient(145deg, rgba(0, 180, 255, 0.55), rgba(10, 14, 24, 0.9) 48%, rgba(255, 46, 76, 0.55));
          box-shadow:
            0 25px 60px rgba(0, 0, 0, 0.75),
            0 0 45px rgba(0, 180, 255, 0.28),
            0 0 45px rgba(255, 46, 76, 0.22);
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate3d(calc(var(--hx) * 0.4), calc(var(--hy) * 0.4), 24px);
          transition: transform 0.25s ease-out;
        }
        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          filter: contrast(1.06) saturate(1.06);
          background-color: var(--bg-secondary);
        }
        .hero-hud-chip {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.48rem 0.85rem;
          border-radius: var(--radius-full);
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--glass-border);
          box-shadow: var(--glass-shadow);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--text-main);
          z-index: 6;
          white-space: nowrap;
        }
        .chip-top-left {
          top: 26px;
          left: -12px;
          transform: translate3d(calc(var(--hx) * 0.75), calc(var(--hy) * 0.75), 40px);
          border-color: var(--accent-soft-border);
        }
        .chip-top-right {
          top: 66px;
          right: -18px;
          transform: translate3d(calc(var(--hx) * -0.65), calc(var(--hy) * 0.65), 45px);
          border-color: var(--accent-red-border);
        }
        .hud-chip-icon-blue { color: var(--accent-primary); }
        .hud-chip-icon-red { color: var(--accent-red); }

        .social-icons {
          position: absolute;
          bottom: 8px;
          left: 50%;
          transform: translate3d(calc(-50% + var(--hx) * 0.45), calc(var(--hy) * 0.45), 42px);
          display: flex;
          gap: 0.7rem;
          padding: 0.45rem 0.85rem;
          border-radius: var(--radius-full);
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--glass-border);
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
          background: var(--gradient-btn);
          border-color: transparent;
          color: #ffffff;
          transform: translateY(-3px);
          box-shadow: 0 6px 18px rgba(0, 180, 255, 0.45);
        }

        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }
          .hero-content, .hero-text, .hero-top-meta {
            align-items: center;
            justify-content: center;
          }
          .hero-actions, .hero-scroll-cue {
            justify-content: center;
          }
          .hero-3d-stage {
            width: 340px;
            height: 340px;
          }
          .eclipse-corona { width: 310px; height: 310px; }
          .eclipse-ring-outer { width: 330px; height: 330px; }
          .eclipse-ring-inner { width: 292px; height: 292px; }
          .avatar-frame { width: 256px; height: 256px; }
          .chip-top-left { top: 8px; left: -4px; }
          .chip-top-right { top: 44px; right: -4px; }
        }
        @media (max-width: 640px) {
          .hero-section {
            padding: 3rem 0 4rem;
            min-height: auto;
          }
          .hero-3d-stage {
            width: 285px;
            height: 285px;
          }
          .eclipse-corona { width: 260px; height: 260px; }
          .eclipse-ring-outer { width: 278px; height: 278px; }
          .eclipse-ring-inner { width: 244px; height: 244px; }
          .avatar-frame { width: 215px; height: 215px; }
          .hero-hud-chip { display: none; }
          .hero-actions {
            flex-direction: column;
            width: 100%;
          }
          .hero-actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
