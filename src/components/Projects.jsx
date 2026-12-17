import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Briefcase, ExternalLink, Github, X, ArrowUpRight, Layers, Lock } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Projects = () => {
  const { data, selectedProject, setSelectedProject } = usePortfolio();
  const projectList = Array.isArray(data?.projects) ? data.projects : [];
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & Web Apps', 'Web App', 'Mobile App', 'Hardware & EV', 'UI/UX Design'];

  const filteredProjects = activeCategory === 'All'
    ? projectList
    : projectList.filter(p => p && p.category && (
        p.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
        activeCategory.toLowerCase().includes(p.category.toLowerCase())
      ));

  // Helper to ensure tags are always an array even if stored as comma-separated string
  const ensureTagsArray = (tags) => {
    if (Array.isArray(tags)) return tags;
    if (typeof tags === 'string' && tags.trim().length > 0) {
      return tags.split(',').map(s => s.trim()).filter(Boolean);
    }
    return [];
  };

  // Helper to verify if a valid external link was explicitly provided in Admin CMS
  const isValidUrl = (url) => {
    if (!url) return false;
    const u = url.trim().toLowerCase();
    return u.length > 0 && u !== '#' && u !== 'none' && !u.includes('example.com') && !u.includes('github.com/example');
  };

  return (
    <section className="projects-section" id="projects-section">
      <div className="container">
        <ScrollReveal animation="slide-up">
          <div className="section-header">
            <span className="os-module-tag">SYS.03 // PROJECT DATABASE</span>
            <div className="badge badge-glow">
              <Briefcase size={14} />
              <span>Featured Portfolio</span>
            </div>
            <h2 className="section-title">Selected Works & Case Studies</h2>
          </div>
        </ScrollReveal>

        {/* Category Filters */}
        <div className="project-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Showcase Grid */}
        <div className="projects-showcase-grid">
          {filteredProjects.map((project, idx) => {
            const hasLive = isValidUrl(project.liveUrl);
            const hasGithub = isValidUrl(project.githubUrl);
            const tags = ensureTagsArray(project.tags);
            const isLeadCard = activeCategory === 'All' && idx === 0;

            return (
              <ScrollReveal
                key={project.id}
                delay={(idx % 3) * 100}
                animation="pop-up"
                className={isLeadCard ? 'lead-project-span' : ''}
              >
                <div 
                  className={`glass-card project-card ${isLeadCard ? 'project-card-lead' : ''}`}
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Image Preview */}
                  <div className="project-image-box">
                    <img src={project.image} alt={project.title} className="project-img" loading="lazy" />
                    <div className="project-vignette" aria-hidden="true"></div>
                    <div className="project-overlay">
                      <span className="btn-view-details">
                        <span>View Case Details</span>
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    {project.featured && (
                      <span className="badge-featured">Featured</span>
                    )}
                    <span className="project-index-pill">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="project-body">
                    <div className="project-meta-top">
                      <span className="project-category">
                        <Layers size={12} />
                        <span>{project.category}</span>
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.shortDesc}</p>

                    {/* Tech Tags */}
                    <div className="project-tags">
                      {tags.slice(0, isLeadCard ? 6 : 4).map((tag, tIdx) => (
                        <span key={tIdx} className="tag-item">{tag}</span>
                      ))}
                      {tags.length > (isLeadCard ? 6 : 4) && (
                        <span className="tag-item tag-more">+{tags.length - (isLeadCard ? 6 : 4)}</span>
                      )}
                    </div>

                    {/* External Links or Private Repo Badge */}
                    {(hasLive || hasGithub) && (
                      <div className="project-actions" onClick={(e) => e.stopPropagation()}>
                        {hasLive && (
                          <a 
                            href={project.liveUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="link-icon-btn"
                            title="Live Demo"
                          >
                            <ExternalLink size={15} />
                            <span className="link-btn-label">Live</span>
                          </a>
                        )}
                        {hasGithub && !project.isPrivateRepo && (
                          <a 
                            href={project.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="link-icon-btn"
                            title="Source Code"
                          >
                            <Github size={15} />
                            <span className="link-btn-label">GitHub</span>
                          </a>
                        )}
                        {project.isPrivateRepo && (
                          <span className="private-repo-badge" title="Confidential Enterprise Repository">
                            <Lock size={14} />
                            <span>Private Repo</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>
              <X size={20} />
            </button>

            <div className="modal-img-wrap">
              <img src={selectedProject.image} alt={selectedProject.title} className="modal-img" />
              <div className="modal-img-fade" aria-hidden="true"></div>
            </div>

            <div className="modal-body">
              <span className="badge badge-glow">{selectedProject.category}</span>
              <h3 className="modal-title">{selectedProject.title}</h3>
              <p className="modal-desc">{selectedProject.longDesc || selectedProject.shortDesc}</p>

              <div className="modal-tags">
                <h4 className="tags-heading">Technologies Used:</h4>
                <div className="tags-flex">
                  {ensureTagsArray(selectedProject.tags).map((tag, idx) => (
                    <span key={idx} className="modal-tag">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Modal External Action Buttons */}
              {(isValidUrl(selectedProject.liveUrl) || isValidUrl(selectedProject.githubUrl) || selectedProject.isPrivateRepo) && (
                <div className="modal-actions">
                  {isValidUrl(selectedProject.liveUrl) && (
                    <a 
                      href={selectedProject.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={16} />
                      <span>Visit Live Site</span>
                    </a>
                  )}
                  {isValidUrl(selectedProject.githubUrl) && !selectedProject.isPrivateRepo && (
                    <a 
                      href={selectedProject.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={16} />
                      <span>View Repository</span>
                    </a>
                  )}
                  {selectedProject.isPrivateRepo && (
                    <span className="private-repo-badge modal-private-badge">
                      <Lock size={15} />
                      <span>Private Enterprise Repository (Confidential)</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .projects-section {
          padding: 5.5rem 0;
          position: relative;
        }
        .project-filters {
          display: flex;
          justify-content: center;
          gap: 0.55rem;
          flex-wrap: wrap;
          margin-bottom: 2.8rem;
        }
        .filter-btn {
          padding: 0.58rem 1.25rem;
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
        .filter-btn:hover {
          color: var(--pop-cyan);
          border-color: var(--pop-cyan);
          box-shadow: 0 0 18px -4px rgba(0, 240, 255, 0.45);
          transform: translateY(-2px);
        }
        .filter-btn.active {
          background: var(--text-main);
          color: var(--bg-primary);
          border-color: transparent;
        }
        .filter-btn.active:hover {
          background: var(--pop-btn-gradient);
          color: #ffffff;
          box-shadow: 0 6px 22px -4px rgba(0, 240, 255, 0.5), 0 0 14px -4px rgba(236, 72, 153, 0.4);
        }
        .projects-showcase-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.85rem;
        }
        .lead-project-span {
          grid-column: span 2;
        }
        .project-card {
          cursor: pointer;
          overflow: hidden;
          padding: 0;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .project-card-lead {
          display: grid;
          grid-template-columns: 1.12fr 1fr;
        }
        .project-card-lead .project-image-box {
          height: 100%;
          min-height: 310px;
        }
        .project-image-box {
          position: relative;
          width: 100%;
          height: 225px;
          overflow: hidden;
          background: #06080f;
        }
        .project-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease;
        }
        .project-card:hover .project-img {
          transform: scale(1.07);
          filter: contrast(1.08) saturate(1.1);
        }
        .project-vignette {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(4, 5, 8, 0.1) 0%, rgba(4, 5, 8, 0.82) 100%);
          pointer-events: none;
        }
        .project-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(0, 180, 255, 0.18), rgba(4, 5, 8, 0.72));
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity var(--transition-fast);
        }
        .project-card:hover .project-overlay {
          opacity: 1;
        }
        .btn-view-details {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.3rem;
          border-radius: var(--radius-full);
          background: rgba(10, 14, 24, 0.82);
          backdrop-filter: blur(12px);
          border: 1px solid var(--accent-soft-border);
          color: #ffffff;
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 700;
          box-shadow: 0 0 24px rgba(0, 180, 255, 0.4);
        }
        .badge-featured {
          position: absolute;
          top: 1rem;
          left: 1rem;
          padding: 0.28rem 0.78rem;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.92);
          color: #050505;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          z-index: 3;
          transition: all var(--transition-fast);
        }
        .project-card:hover .badge-featured {
          background: var(--pop-btn-gradient);
          color: #ffffff;
          box-shadow: 0 4px 18px rgba(0, 240, 255, 0.55);
        }
        .project-index-pill {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
          background: rgba(4, 5, 8, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: rgba(248, 250, 252, 0.82);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          z-index: 3;
        }
        .project-body {
          padding: 1.55rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          position: relative;
          z-index: 2;
        }
        .project-meta-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }
        .project-category {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          transition: color var(--transition-fast);
        }
        .project-card:hover .project-category {
          color: var(--pop-cyan);
        }
        .project-title {
          font-size: 1.24rem;
          margin-bottom: 0.6rem;
          line-height: 1.3;
        }
        .project-card-lead .project-title {
          font-size: 1.48rem;
        }
        .project-desc {
          color: var(--text-muted);
          font-size: 0.89rem;
          line-height: 1.58;
          margin-bottom: 1.25rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.42rem;
          margin-top: auto;
          margin-bottom: 1.1rem;
        }
        .tag-item {
          padding: 0.24rem 0.62rem;
          border-radius: 6px;
          background: var(--bg-input);
          border: 1px solid var(--border-light);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
        }
        .tag-more {
          color: var(--accent-primary);
          border-color: var(--accent-soft-border);
        }
        .project-actions {
          display: flex;
          gap: 0.65rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-light);
        }
        .link-icon-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.42rem 0.85rem;
          border-radius: var(--radius-md);
          background: var(--bg-input);
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 600;
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .link-icon-btn:hover {
          color: var(--pop-cyan);
          border-color: var(--pop-cyan);
          background: rgba(0, 240, 255, 0.12);
          box-shadow: 0 0 18px -4px rgba(0, 240, 255, 0.45);
          transform: translateY(-2px);
        }
        .private-repo-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          padding: 0.42rem 0.85rem;
          border-radius: var(--radius-md);
          background: rgba(251, 191, 36, 0.08);
          border: 1px solid rgba(251, 191, 36, 0.32);
          color: var(--accent-amber);
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 600;
        }
        .modal-private-badge {
          padding: 0.54rem 1.05rem;
          font-size: 0.82rem;
        }

        .modal-img-wrap {
          position: relative;
          width: 100%;
          border-radius: var(--radius-md);
          overflow: hidden;
          margin-bottom: 1.4rem;
        }
        .modal-img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          display: block;
        }
        .modal-img-fade {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(9, 12, 20, 0.75) 100%);
          pointer-events: none;
        }
        .modal-title {
          font-size: 1.55rem;
          margin-top: 0.75rem;
        }
        .modal-desc {
          color: var(--text-muted);
          line-height: 1.65;
          margin: 1rem 0;
        }
        .modal-tags {
          margin: 1.5rem 0;
        }
        .tags-heading {
          font-size: 0.82rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: var(--text-dim);
          margin-bottom: 0.65rem;
        }
        .tags-flex {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .modal-tag {
          padding: 0.32rem 0.78rem;
          border-radius: var(--radius-sm);
          background: var(--bg-input);
          color: var(--accent-primary);
          border: 1px solid var(--accent-soft-border);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 600;
        }
        .modal-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
          flex-wrap: wrap;
        }

        @media (max-width: 1100px) {
          .projects-showcase-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .lead-project-span {
            grid-column: span 2;
          }
        }
        @media (max-width: 768px) {
          .projects-showcase-grid {
            grid-template-columns: 1fr;
          }
          .lead-project-span {
            grid-column: span 1;
          }
          .project-card-lead {
            grid-template-columns: 1fr;
          }
          .project-card-lead .project-image-box {
            min-height: 220px;
          }
        }
      `}</style>
    </section>
  );
};
