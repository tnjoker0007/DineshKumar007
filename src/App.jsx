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
import { Jarvis3DCoreBg } from './components/Jarvis3DCoreBg';
import { JarvisVoiceHUD } from './components/JarvisVoiceHUD';
import { ImminentParallax3D } from './components/ImminentParallax3D';

const MainContent = () => {
  const { currentPage } = usePortfolio();

  return (
    <div className="app-layout">
      {/* Interactive Custom Glowing Cursor, Scroll Progress, 3D Tilt & Spotlight, Sticky Logo */}
      <CustomCursor />
      <ScrollProgressBar />
      <GlassCardSpotlight />
      <StickyLogo />
      <JarvisVoiceHUD />

      {/* Three.js Interactive 3D Holographic Arc Reactor & Particle Core */}
      <Jarvis3DCoreBg />

      {/* Imminent Multi-Depth 3D Cursor Illusion Parallax Layers */}
      <ImminentParallax3D />

      {/* Edwin Jarvis & Iron Man Rainmeter Live HUD Wallpaper */}
      <JarvisLiveWallpaperBg />

      {/* Rotating 3D Black Pearl Pirate Ship Background Element */}
      <BlackPearlShipBg />

      {/* Live Animated Multi-Language Code Streams Backdrop */}
      <LiveCodeRainBg />

      {/* Ambient JARVIS Digital Grid & Scanline Sweeps */}
      <div className="ambient-glass-bg" aria-hidden="true">
        <div className="glass-orb orb-1"></div>
        <div className="glass-orb orb-2"></div>
        <div className="glass-orb orb-3"></div>
        <div className="glass-orb orb-4"></div>
        <div className="glass-mesh-grid"></div>
      </div>
      <div className="jarvis-scanline-overlay" aria-hidden="true"></div>
      <div className="jarvis-scanner-beam" aria-hidden="true"></div>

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
