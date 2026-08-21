import React, { useState } from 'react';
import { ExternalLink, Github, ArrowRight, BarChart2, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import Badge from '../components/Badge';
import ProjectModal from '../components/ProjectModal';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'risk-ml', label: 'Risk & Machine Learning' },
    { id: 'analytics', label: 'Data & Analytics' },
    { id: 'healthcare-data', label: 'Healthcare & Data' },
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-left" style={{ maxWidth: '820px' }}>
          <div className="section-tag">Projects</div>
          <h2 className="section-title">
            Projects
          </h2>
          <p className="section-subtitle">
            Real projects built with Python, SQL, Power BI, Scikit-learn, and React. Every project links directly to verified GitHub source code and working deployments.
          </p>
        </div>

        {/* Filter Tabs */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            flexWrap: 'wrap',
            marginBottom: '2.5rem'
          }}
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  backgroundColor: isActive ? 'var(--primary)' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : 'var(--text-body)',
                  border: isActive ? '1px solid var(--primary)' : '1px solid var(--border-medium)',
                  boxShadow: isActive ? '0 2px 4px rgba(29, 78, 216, 0.2)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2rem'
          }}
          className="projects-container"
        >
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="card card-interactive"
              style={{
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                backgroundColor: '#FFFFFF',
                border: project.featured ? '1.5px solid var(--primary-border)' : '1px solid var(--border-light)'
              }}
            >
              {/* Header Strip */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <Badge variant="primary">{project.domain}</Badge>
                  {project.featured && <Badge variant="teal">Featured Project</Badge>}
                </div>
                {project.links?.live && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-teal)' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-teal)' }} />
                    Live Deployed Application
                  </div>
                )}
              </div>

              {/* Title & Summary */}
              <div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  {project.title}
                </h3>
                {project.subtitle && (
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                    {project.subtitle}
                  </div>
                )}
                <p style={{ fontSize: '0.965rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                  {project.summary}
                </p>
              </div>

              {/* Key Metrics Strip */}
              {project.keyMetrics && (
                <div 
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '0.75rem',
                    backgroundColor: 'var(--bg-subtle)',
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  {project.keyMetrics.map((metric, mIdx) => (
                    <div key={mIdx}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        {metric.label}
                      </div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.15rem' }}>
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Badges & Actions */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-light)'
                }}
              >
                {/* Tech Stack */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.techStack.map((tech, tIdx) => (
                    <span 
                      key={tIdx}
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-body)',
                        padding: '0.25rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn btn-secondary btn-sm"
                    style={{ fontWeight: 600 }}
                  >
                    View Details
                  </button>

                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                      title="View GitHub Repository"
                    >
                      <Github size={15} />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                      title="Open Live Deployment"
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </div>
    </section>
  );
}
