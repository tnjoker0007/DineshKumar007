import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const StickyLogo = () => {
  const { setCurrentPage } = usePortfolio();

  return (
    <div 
      className="sticky-logo-container"
      onClick={() => {
        setCurrentPage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      title="Return to Top / Home"
    >
      <img 
        src="/images/footer_logo.png" 
        alt="Dinesh Kumar Logo" 
        className="sticky-logo-img"
      />

      <style>{`
        .sticky-logo-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px 18px;
          border-radius: 14px;
          background: var(--bg-secondary);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1.5px solid var(--border-light);
          box-shadow: var(--glass-shadow), 0 0 22px var(--accent-soft);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .sticky-logo-container:hover {
          transform: translateY(-5px) scale(1.06);
          border-color: var(--accent-primary);
          box-shadow: var(--glass-shadow), 0 0 30px var(--accent-soft-border);
          background: var(--bg-card-hover);
        }
        .sticky-logo-img {
          height: 56px;
          width: auto;
          object-fit: contain;
          display: block;
        }
        @media (max-width: 640px) {
          .sticky-logo-container {
            bottom: 16px;
            right: 16px;
            padding: 8px 14px;
          }
          .sticky-logo-img {
            height: 44px;
          }
        }
      `}</style>
    </div>
  );
};
