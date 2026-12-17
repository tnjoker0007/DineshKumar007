import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { 
  Sparkles, 
  Home, 
  Briefcase, 
  Award, 
  Send, 
  Settings, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Layers,
  Download
} from 'lucide-react';

export const Navbar = () => {
  const { currentPage, setCurrentPage, theme, toggleTheme, data } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Briefcase, sectionId: 'projects-section' },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'services', label: 'Services', icon: Layers, sectionId: 'services-section' },
    { id: 'hire', label: 'Hire Me', icon: Send, isSpecial: true },
    { id: 'admin', label: 'Admin CMS', icon: Settings }
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (currentPage !== 'home') return;

      const projectsEl = document.getElementById('projects-section');
      const servicesEl = document.getElementById('services-section');
      const y = window.scrollY + 220;

      if (servicesEl && y >= servicesEl.offsetTop) {
        setActiveSection('services');
      } else if (projectsEl && y >= projectsEl.offsetTop) {
        setActiveSection('projects');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleNavClick = (item) => {
    if (item.id === 'home' || item.id === 'certificates' || item.id === 'hire' || item.id === 'admin') {
      setCurrentPage(item.id);
      setActiveSection(item.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.sectionId) {
      setActiveSection(item.id);
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setTimeout(() => {
          const el = document.getElementById(item.sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.getElementById(item.sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <div 
          className="brand-logo" 
          onClick={() => { setCurrentPage('home'); setActiveSection('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <div className="logo-badge">
            <span className="logo-ring-spin" aria-hidden="true"></span>
            <Sparkles size={17} className="logo-sparkle" />
          </div>
          <span className="logo-text">
            {data.personalInfo.name.split(' ')[0]}<span className="text-gradient">.dev</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === 'home'
              ? activeSection === item.id
              : currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`nav-link ${isActive ? 'active' : ''} ${item.isSpecial ? 'nav-btn-hire' : ''}`}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="navbar-controls">
          <a 
            href="/Dinesh_Kumar_E_Resume.pdf"
            download="Dinesh_Kumar_E_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm nav-resume-btn"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>

          <button 
            className="btn-theme-toggle" 
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={17} className="theme-icon-sun" /> : <Moon size={17} className="theme-icon-moon" />}
          </button>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-card">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === 'home'
              ? activeSection === item.id
              : currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`mobile-nav-link ${isActive ? 'active' : ''} ${item.isSpecial ? 'mobile-btn-hire' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        .navbar-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(5, 7, 12, 0.55);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          transition: all var(--transition-normal);
        }
        [data-theme="light"] .navbar-header {
          background: rgba(244, 247, 251, 0.78);
          border-bottom-color: var(--border-light);
        }
        .navbar-header.is-scrolled {
          background: rgba(6, 6, 6, 0.9);
          border-bottom-color: var(--border-light);
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.65);
        }
        [data-theme="light"] .navbar-header.is-scrolled {
          background: rgba(255, 255, 255, 0.94);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
        }
        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }
        .logo-badge {
          position: relative;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-main);
          transition: all var(--transition-fast);
        }
        .brand-logo:hover .logo-badge {
          background: rgba(0, 240, 255, 0.14);
          border-color: var(--pop-cyan);
          color: var(--pop-cyan);
          box-shadow: 0 0 22px rgba(0, 240, 255, 0.5);
        }
        .logo-ring-spin {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1.5px dashed rgba(255, 255, 255, 0.45);
          animation: orbitSpin 12s linear infinite;
          transition: border-color var(--transition-fast);
        }
        .brand-logo:hover .logo-ring-spin {
          border-color: var(--pop-cyan);
        }
        .logo-sparkle {
          animation: float 3s ease-in-out infinite;
        }
        .logo-text {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 700;
          letter-spacing: -0.03em;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.32rem;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-light);
        }
        .nav-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.95rem;
          border-radius: var(--radius-full);
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-display);
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .nav-link:hover {
          color: var(--pop-cyan);
          background: rgba(0, 240, 255, 0.1);
          box-shadow: inset 0 0 0 1px rgba(0, 240, 255, 0.38);
        }
        .nav-link.active {
          color: var(--text-main);
          background: rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
        }
        .nav-link.active:hover {
          color: var(--pop-cyan);
          background: rgba(0, 240, 255, 0.12);
          box-shadow: inset 0 0 0 1px var(--pop-cyan);
        }
        .nav-btn-hire {
          background: var(--text-main);
          color: var(--bg-primary) !important;
          padding: 0.5rem 1.15rem;
        }
        .nav-btn-hire:hover {
          background: var(--pop-btn-gradient);
          color: #ffffff !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 240, 255, 0.55), 0 0 18px rgba(236, 72, 153, 0.35);
        }
        .navbar-controls {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .nav-resume-btn {
          border-radius: var(--radius-full);
        }
        .btn-theme-toggle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .btn-theme-toggle:hover {
          border-color: var(--pop-cyan);
          color: var(--pop-cyan);
          box-shadow: 0 0 18px rgba(0, 240, 255, 0.4);
          transform: rotate(15deg);
        }
        .mobile-menu-btn {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-main);
          cursor: pointer;
        }
        .mobile-drawer {
          position: absolute;
          top: 82px;
          left: 1rem;
          right: 1rem;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          box-shadow: 0 20px 45px rgba(0,0,0,0.65);
        }
        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          padding: 0.85rem 1rem;
          border-radius: var(--radius-md);
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
        }
        .mobile-nav-link.active {
          background: var(--accent-soft);
          color: var(--accent-primary);
        }
        .mobile-btn-hire {
          background: var(--gradient-btn);
          color: #ffffff;
          justify-content: center;
        }
        @media (max-width: 960px) {
          .desktop-nav { display: none; }
          .mobile-menu-btn { display: flex; }
        }
      `}</style>
    </header>
  );
};
