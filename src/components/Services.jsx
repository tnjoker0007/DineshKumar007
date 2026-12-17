import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Services = () => {
  const { data, setCurrentPage } = usePortfolio();
  const { services } = data;

  return (
    <section className="services-section" id="services-section">
      <div className="container">
        <ScrollReveal animation="slide-up">
          <div className="section-header">
            <span className="os-module-tag">SYS.05 // SERVICE PROTOCOLS MODULE</span>
            <div className="badge badge-glow">
              <Layers size={14} />
              <span>Services & Packages</span>
            </div>
            <h2 className="section-title">Solutions Tailored for Growth</h2>
          </div>
        </ScrollReveal>

        <div className="services-grid grid-3">
          {services.map((srv, idx) => (
            <ScrollReveal key={srv.id} delay={idx * 120} animation="pop-up">
              <div className="glass-card service-card">
                <div className="service-header">
                  <div className="service-top-bar">
                    <span className="price-tag">From {srv.startingPrice}</span>
                    <span className="service-num">0{idx + 1}</span>
                  </div>
                  <h3 className="service-title">{srv.title}</h3>
                  <p className="service-desc">{srv.description}</p>
                </div>

                <div className="deliverables-box">
                  <span className="deliv-title">Included Deliverables:</span>
                  <ul className="deliv-list">
                    {srv.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="deliv-item">
                        <CheckCircle2 size={16} className="deliv-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => setCurrentPage('hire')}
                  style={{ marginTop: 'auto' }}
                >
                  <span>Book Service</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .services-section {
          padding: 5.5rem 0;
          position: relative;
        }
        .services-grid {
          gap: 1.85rem;
        }
        .service-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          height: 100%;
        }
        .service-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.45rem;
        }
        .price-tag {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 0.25rem 0.68rem;
          border-radius: var(--radius-full);
          background: var(--accent-soft);
          border: 1px solid var(--accent-soft-border);
        }
        .service-num {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--accent-primary);
        }
        .service-card:hover .price-tag {
          color: var(--pop-cyan);
          border-color: var(--pop-cyan);
          background: rgba(0, 240, 255, 0.12);
        }
        .service-card:hover .service-num {
          color: var(--pop-pink);
        }
        .service-card:hover .deliv-icon {
          color: var(--pop-emerald);
        }
        .service-title {
          font-size: 1.35rem;
          font-weight: 700;
          margin: 0.45rem 0 0.55rem;
        }
        .service-desc {
          color: var(--text-muted);
          font-size: 0.92rem;
          line-height: 1.62;
        }
        .deliverables-box {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-light);
        }
        .deliv-title {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 700;
          color: var(--text-main);
        }
        .deliv-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }
        .deliv-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.88rem;
          color: var(--text-muted);
        }
        .deliv-icon {
          color: var(--accent-primary);
          margin-top: 2px;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
};
