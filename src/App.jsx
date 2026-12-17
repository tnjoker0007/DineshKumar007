import React from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CertificatesPage } from './pages/CertificatesPage';
import { HiringPage } from './pages/HiringPage';
import { AdminPage } from './pages/AdminPage';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LiveCodeRainBg } from './components/LiveCodeRainBg';
import { GlassCardSpotlight } from './components/GlassCardSpotlight';
import { StickyLogo } from './components/StickyLogo';
import { BlackPearlShipBg } from './components/BlackPearlShipBg';
import { JarvisLiveWallpaperBg } from './components/JarvisLiveWallpaperBg';

const MainContent = () => {
  const { currentPage } = usePortfolio();

  return (
    <div className="app-layout">
      {/* Interactive Custom Glowing Cursor, Scroll Progress, Spotlight & Sticky Logo */}
      <CustomCursor />
      <ScrollProgressBar />
      <GlassCardSpotlight />
      <StickyLogo />

      {/* Edwin Jarvis & Iron Man Rainmeter Live HUD Wallpaper (40% Opacity) */}
      <JarvisLiveWallpaperBg />

      {/* Rotating 3D Black Pearl Pirate Ship Background Element */}
      <BlackPearlShipBg />

      {/* Live Animated Multi-Language Code Streams Backdrop (40% Opacity) */}
      <LiveCodeRainBg />

      {/* Animated Ambient Glass Background Orbs & Mesh */}
      <div className="ambient-glass-bg">
        <div className="glass-orb orb-1"></div>
        <div className="glass-orb orb-2"></div>
        <div className="glass-orb orb-3"></div>
        <div className="glass-orb orb-4"></div>
        <div className="glass-mesh-grid"></div>
      </div>

      <Navbar />

      <main className="main-content page-transition-stage" key={currentPage}>
        {currentPage === 'home' && (
          <>
            <Hero />
            <div className="section-divider" aria-hidden="true"></div>
            <About />
            <div className="section-divider" aria-hidden="true"></div>
            <Skills />
            <div className="section-divider" aria-hidden="true"></div>
            <Projects />
            <div className="section-divider" aria-hidden="true"></div>
            <Experience />
            <div className="section-divider" aria-hidden="true"></div>
            <Services />
            <div className="section-divider" aria-hidden="true"></div>
            <Testimonials />
          </>
        )}

        {currentPage === 'certificates' && <CertificatesPage />}

        {currentPage === 'hire' && <HiringPage />}

        {currentPage === 'admin' && <AdminPage />}
      </main>

      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <PortfolioProvider>
      <MainContent />
    </PortfolioProvider>
  );
}
