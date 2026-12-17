import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Experience = () => {
  const { data } = usePortfolio();
  const { experience } = data;

  return (
    <section className="experience-section" id="experience-section">
      <div className="container">
        <ScrollReveal animation="slide-up">
          <div className="section-header">
            <span className="os-module-tag">SYS.04 // EXPERIENCE ARCHIVE</span>
            <div className="badge badge-glow">
              <Briefcase size={14} />
              <span>Career Path</span>
            </div>
            <h2 className="section-title">Work Experience & Timeline</h2>
          </div>
        </ScrollReveal>

        <div className="timeline-container">
          {experience.map((item, idx) => (
            <ScrollReveal key={item.id || idx} delay={idx * 150} animation={idx % 2 === 0 ? "slide-left" : "slide-right"}>
              <div className="timeline-item">
                <div className="timeline-dot"></div>

                <div className="glass-card timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-role">{item.role}</span>
                    <span className="timeline-company">@ {item.company}</span>
                  </div>

                  <div className="timeline-submeta">
                    <div className="submeta-badge">
                      <Calendar size={13} />
                      <span>{item.period}</span>
                    </div>
                    <div className="submeta-badge">
                      <MapPin size={13} />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <p className="timeline-desc">{item.description}</p>

                  {item.achievements && item.achievements.length > 0 && (
                    <div className="achievements-box">
                      <h4 className="achieve-title">Key Highlights:</h4>
                      <ul className="achieve-list">
                        {item.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="achieve-item">
                            <CheckCircle2 size={15} className="achieve-icon" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .experience-section {
          padding: 5.5rem 0;
          position: relative;
        }
        .timeline-container {
          position: relative;
          max-width: 880px;
          margin: 3rem auto 0;
          padding-left: 2.2rem;
        }
        .timeline-container::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: linear-gradient(180deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          box-shadow: 0 0 14px rgba(0, 240, 255, 0.45);
        }
        .timeline-item {
          position: relative;
          margin-bottom: 2.4rem;
        }
        .timeline-item:last-child {
          margin-bottom: 0;
        }
        .timeline-dot {
          position: absolute;
          left: -2.62rem;
          top: 26px;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 3px solid var(--accent-primary);
          box-shadow: 0 0 16px var(--accent-primary);
        }
        .timeline-item:nth-child(even) .timeline-dot {
          border-color: var(--accent-secondary);
          box-shadow: 0 0 16px var(--accent-secondary);
        }
        .timeline-card {
          padding: 1.9rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .timeline-meta {
          display: flex;
          align-items: baseline;
          gap: 0.65rem;
          flex-wrap: wrap;
        }
        .timeline-role {
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 700;
        }
        .timeline-company {
          font-family: var(--font-mono);
          font-size: 0.96rem;
          font-weight: 700;
          color: var(--accent-primary);
        }
        .timeline-card:hover .timeline-company {
          color: var(--pop-cyan);
        }
        .timeline-card:hover .achieve-icon {
          color: var(--pop-emerald);
        }
        .timeline-submeta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }
        .submeta-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.28rem 0.7rem;
          border-radius: var(--radius-full);
          background: var(--bg-input);
          border: 1px solid var(--border-light);
          font-family: var(--font-mono);
          font-size: 0.76rem;
          color: var(--text-muted);
        }
        .timeline-desc {
          color: var(--text-muted);
          line-height: 1.65;
          font-size: 0.95rem;
        }
        .achievements-box {
          margin-top: 0.45rem;
          padding-top: 0.9rem;
          border-top: 1px solid var(--border-light);
        }
        .achieve-title {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-main);
          margin-bottom: 0.55rem;
        }
        .achieve-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.48rem;
        }
        .achieve-item {
          display: flex;
          align-items: flex-start;
          gap: 0.55rem;
          font-size: 0.88rem;
          color: var(--text-muted);
        }
        .achieve-icon {
          color: var(--accent-primary);
          margin-top: 2px;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
};
