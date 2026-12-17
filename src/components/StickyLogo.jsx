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
          border-radius: 9999px;
          background: rgba(8, 11, 18, 0.86);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1.5px solid var(--accent-soft-border);
          box-shadow: 0 14px 35px rgba(0, 0, 0, 0.65), 0 0 24px rgba(0, 180, 255, 0.32), 0 0 16px rgba(255, 46, 76, 0.18);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .sticky-logo-container:hover {
          transform: translateY(-5px) scale(1.07);
          border-color: var(--accent-red);
          box-shadow: 0 18px 45px rgba(0, 180, 255, 0.45), 0 0 28px rgba(255, 46, 76, 0.35);
          background: rgba(12, 16, 26, 0.96);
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
