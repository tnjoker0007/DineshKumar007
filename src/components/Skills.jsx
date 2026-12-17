import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { 
  Code, 
  Server, 
  Database, 
  Palette, 
  Wrench, 
  Sparkles,
  Shield,
  Users,
  Cpu,
  Layers
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Skills = () => {
  const { data } = usePortfolio();
  const skillList = Array.isArray(data?.skills) ? data.skills : [];
  const [activeCategory, setActiveCategory] = useState('All');

  // Dynamically extract unique categories present in the skills array
  const rawCategories = skillList.map(s => s.category).filter(Boolean);
  const uniqueCategories = Array.from(new Set(rawCategories));
  
  // Ensure 'Others' is present in category filter options
  let categories = ['All', ...uniqueCategories];
  if (!categories.some(c => c.toLowerCase() === 'others')) {
    categories.push('Others');
  }

  const filteredSkills = activeCategory === 'All' 
    ? skillList 
    : activeCategory === 'Others'
    ? skillList.filter(s => !s.category || s.category.trim().toLowerCase().includes('other'))
    : skillList.filter(s => s.category && s.category.trim().toLowerCase() === activeCategory.trim().toLowerCase());

  const getCategoryIcon = (cat) => {
    if (!cat) return Layers;
    const c = cat.toLowerCase();
    if (c.includes('program') || c.includes('code')) return Code;
    if (c.includes('front') || c.includes('web') || c.includes('dev')) return Server;
    if (c.includes('back')) return Database;
    if (c.includes('security') || c.includes('tech')) return Shield;
    if (c.includes('db') || c.includes('data') || c.includes('cloud')) return Database;
    if (c.includes('manage') || c.includes('lead')) return Users;
    if (c.includes('creative') || c.includes('design') || c.includes('ui')) return Palette;
    if (c.includes('hardware') || c.includes('ev')) return Cpu;
    if (c.includes('other')) return Layers;
    return Wrench;
  };

  return (
    <section className="skills-section" id="skills-section">
      <div className="container">
        <ScrollReveal animation="slide-up">
          <div className="section-header">
            <span className="os-module-tag">SYS.02 // TECHNICAL CAPABILITIES MODULE</span>
            <div className="badge badge-glow">
              <Sparkles size={14} />
              <span>Technical Proficiency</span>
            </div>
            <h2 className="section-title">Skills & Technologies</h2>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cat-tab-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <ScrollReveal key={index} delay={(index % 3) * 90} animation="pop-up">
                <div className="glass-card skill-card animate-fade">
                  <div className="skill-info">
                    <div className="skill-title-group">
                      <div className="skill-icon">
                        <Icon size={20} />
                      </div>
                      <div className="skill-text-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-cat-tag">{skill.category || 'Others'}</span>
                      </div>
                    </div>
                    <span className="skill-node-dot" aria-hidden="true"></span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-section {
          padding: 5.5rem 0;
          position: relative;
        }
        .category-tabs {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.55rem;
          margin-bottom: 2.6rem;
        }
        .cat-tab-btn {
          padding: 0.55rem 1.25rem;
          border-radius: var(--radius-full);
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .cat-tab-btn:hover {
          color: var(--pop-cyan);
          border-color: var(--pop-cyan);
          box-shadow: 0 0 16px -4px rgba(0, 240, 255, 0.4);
          transform: translateY(-2px);
        }
        .cat-tab-btn.active {
          background: var(--text-main);
          color: var(--bg-primary);
          border-color: transparent;
        }
        .cat-tab-btn.active:hover {
          background: var(--pop-btn-gradient);
          color: #ffffff;
          box-shadow: 0 6px 20px -4px rgba(0, 240, 255, 0.48), 0 0 12px -4px rgba(236, 72, 153, 0.35);
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }
        .skill-card {
          padding: 1.25rem 1.4rem;
          display: flex;
          align-items: center;
          height: 100%;
        }
        .skill-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.8rem;
          width: 100%;
        }
        .skill-title-group {
          display: flex;
          align-items: center;
          gap: 0.95rem;
        }
        .skill-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-light);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }
        .skill-card:hover .skill-icon {
          background: rgba(0, 240, 255, 0.14);
          border-color: var(--pop-cyan);
          color: var(--pop-cyan);
          box-shadow: 0 0 18px -4px rgba(0, 240, 255, 0.45);
        }
        .skill-name {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1rem;
          display: block;
          color: var(--text-main);
        }
        .skill-cat-tag {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          color: var(--text-muted);
          display: block;
          margin-top: 0.15rem;
        }
        .skill-node-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-primary);
          box-shadow: 0 0 10px var(--accent-primary);
          flex-shrink: 0;
          transition: background var(--transition-fast), box-shadow var(--transition-fast);
        }
        .skill-card:hover .skill-node-dot {
          background: var(--pop-emerald);
          box-shadow: 0 0 14px var(--pop-emerald);
        }
      `}</style>
    </section>
  );
};
