import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { User, GraduationCap, Heart, Zap, ShieldCheck, Mail, Send } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const About = () => {
  const { data, setCurrentPage } = usePortfolio();
  const { personalInfo, education } = data;

  const coreValues = [
    { icon: Zap, title: "Peak Performance", desc: "Crafting optimized, responsive apps with fast page loads and seamless animations." },
    { icon: Heart, title: "User-Centric Design", desc: "Prioritizing human intuition, accessibility (WCAG), and clean visual hierarchy." },
    { icon: ShieldCheck, title: "Clean Architecture", desc: "Building scalable, maintainable modular codebases with strict design patterns." }
  ];

  return (
    <section className="about-section" id="about-section">
      <div className="container">
        <ScrollReveal animation="slide-up">
          <div className="section-header">
            <span className="os-module-tag">SYS.01 // PERSONAL PROFILE MODULE</span>
            <div className="badge badge-glow">
              <User size={14} />
              <span>About Me</span>
            </div>
            <h2 className="section-title">Driven by Innovation, Defined by Quality</h2>
          </div>
        </ScrollReveal>

        <div className="about-grid">
          {/* Left: Detailed Story */}
          <ScrollReveal animation="slide-left">
            <div className="glass-card about-card">
              <div className="about-card-topline">
                <span className="about-mono-tag">PROFILE // OVERVIEW</span>
                <span className="about-status-dot"></span>
              </div>
              <h3 className="about-heading">Engineering & Design Journey</h3>
              <p className="about-text">
                I am a Senior Software Engineer and UI/UX Designer dedicated to building seamless digital software. Over the past 6+ years, I've collaborated with fast-growing startups and global enterprises to take complex product visions from initial whiteboard wireframes to production cloud environments.
              </p>
              <p className="about-text">
                My philosophy centers around combining engineering precision with intuitive design. Whether crafting responsive frontend user interfaces, building backend APIs, or mapping out cloud infrastructure, I aim to create solutions that solve real-world problems.
              </p>

              {/* Location & Quick Contact Info */}
              <div className="info-chips">
                <div className="info-chip">
                  <span className="chip-label">Based in:</span>
                  <span className="chip-value">{personalInfo.location}</span>
                </div>
                <div className="info-chip">
                  <span className="chip-label">Email:</span>
                  <span className="chip-value">dineshelumalai2006@gmail.com</span>
                </div>
              </div>

              <div className="about-actions" style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <a 
                  href="mailto:dineshelumalai2006@gmail.com?subject=Inquiry from Dinesh's Portfolio"
                  className="btn btn-primary btn-sm"
                >
                  <Mail size={16} />
                  <span>Get In Touch (Direct Email)</span>
                </a>
                <button 
                  onClick={() => setCurrentPage('hire')}
                  className="btn btn-secondary btn-sm"
                >
                  <Send size={16} />
                  <span>Hire Me Form</span>
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Core Values & Education */}
          <div className="about-secondary-col">
            <div className="values-list">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <ScrollReveal key={idx} delay={idx * 130} animation="slide-right">
                    <div className="glass-card value-item">
                      <div className="value-icon-box">
                        <Icon size={20} />
                      </div>
                      <div className="value-copy">
                        <div className="value-title-row">
                          <h4 className="value-title">{val.title}</h4>
                          <span className="value-index">0{idx + 1}</span>
                        </div>
                        <p className="value-desc">{val.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {education && education.length > 0 && (
              <ScrollReveal delay={280} animation="pop-up">
                <div className="glass-card edu-card">
                  <div className="edu-header">
                    <div className="edu-icon-box">
                      <GraduationCap size={21} className="edu-icon" />
                    </div>
                    <div>
                      <h4 className="edu-degree">{education[0].degree}</h4>
                      <span className="edu-school">{education[0].institution} ({education[0].period})</span>
                    </div>
                  </div>
                  <p className="edu-details">{education[0].details}</p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          padding: 5.5rem 0;
          position: relative;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 2rem;
          align-items: stretch;
        }
        .about-card {
          padding: 2.3rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          height: 100%;
        }
        .about-card-topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-light);
        }
        .about-mono-tag {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--accent-primary);
        }
        .about-card:hover .about-mono-tag {
          color: var(--pop-cyan);
        }
        .about-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--text-main);
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
          transition: all var(--transition-fast);
        }
        .about-card:hover .about-status-dot {
          background: var(--pop-cyan);
          box-shadow: 0 0 14px var(--pop-cyan);
        }
        .about-heading {
          font-size: 1.55rem;
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .about-card:hover .about-heading {
          background: var(--pop-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .about-text {
          color: var(--text-muted);
          line-height: 1.72;
          font-size: 0.96rem;
        }
        .info-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem;
          margin-top: auto;
          padding-top: 1.1rem;
          border-top: 1px solid var(--border-light);
        }
        .info-chip {
          display: flex;
          gap: 0.45rem;
          font-size: 0.86rem;
        }
        .chip-label {
          color: var(--text-dim);
          font-family: var(--font-mono);
          font-weight: 600;
        }
        .chip-value {
          color: var(--text-main);
          font-weight: 500;
        }
        .about-actions {
          margin-top: 0.4rem;
        }
        .about-secondary-col {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .values-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .value-item {
          padding: 1.25rem 1.35rem;
          display: flex;
          align-items: center;
          gap: 1.15rem;
        }
        .value-icon-box {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: var(--accent-soft);
          color: var(--accent-primary);
          border: 1px solid var(--accent-soft-border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .value-copy {
          flex: 1;
        }
        .value-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.25rem;
        }
        .value-title {
          font-size: 1.05rem;
          font-weight: 700;
        }
        .value-index {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--accent-primary);
        }
        .value-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.45;
        }
        .value-item:hover .value-icon-box {
          background: rgba(0, 240, 255, 0.14);
          border-color: var(--pop-cyan);
          color: var(--pop-cyan);
          box-shadow: 0 0 18px -4px rgba(0, 240, 255, 0.5);
        }
        .value-item:hover .value-index {
          color: var(--pop-cyan);
        }
        .edu-card:hover .edu-icon-box {
          background: rgba(0, 240, 255, 0.14);
          border-color: var(--pop-cyan);
        }
        .edu-card:hover .edu-icon {
          color: var(--pop-cyan);
        }
        .edu-card {
          padding: 1.45rem;
          border-left: 3px solid var(--accent-primary);
        }
        .edu-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.65rem;
        }
        .edu-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: var(--accent-soft);
          border: 1px solid var(--accent-soft-border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .edu-icon {
          color: var(--accent-primary);
        }
        .edu-degree {
          font-size: 1.02rem;
          font-weight: 700;
        }
        .edu-school {
          font-size: 0.82rem;
          color: var(--text-muted);
        }
        .edu-details {
          font-size: 0.86rem;
          color: var(--text-muted);
          line-height: 1.55;
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
