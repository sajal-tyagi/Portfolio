import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, TrendingUp, AlertTriangle, Layers, Target } from 'lucide-react';
import Badge from './Badge';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { title, subtitle, domain, techStack, links, deepDive, keyMetrics } = project;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        overflowY: 'auto'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-xl)',
          width: '100%',
          maxWidth: '840px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
          border: '1px solid var(--border-light)',
          animation: 'fadeIn 0.2s ease-out'
        }}
      >
        {/* Modal Header */}
        <div 
          style={{
            padding: '1.75rem 2rem',
            borderBottom: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF',
            position: 'sticky',
            top: 0,
            zIndex: 10
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <Badge variant="primary">{domain}</Badge>
              {project.featured && <Badge variant="teal">Featured Project</Badge>}
            </div>
            <h2 id="modal-title" style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {title}
            </h2>
            {subtitle && (
              <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button 
            onClick={onClose}
            aria-label="Close modal"
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-muted)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.15s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-muted)';
              e.currentTarget.style.color = 'var(--text-main)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
              e.currentTarget.style.color = 'var(--text-muted)';
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div 
          style={{
            padding: '2rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}
        >
          {/* Key Metrics Strip */}
          {keyMetrics && (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '0.85rem'
              }}
            >
              {keyMetrics.map((m, idx) => (
                <div 
                  key={idx}
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem 1rem'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-hover)', marginTop: '0.2rem' }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Problem Statement */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
              <Target size={18} color="var(--primary)" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                Problem & Business Context
              </h3>
            </div>
            <div style={{ 
              backgroundColor: 'var(--primary-light)', 
              borderLeft: '4px solid var(--primary)', 
              padding: '1rem 1.25rem', 
              borderRadius: '0 var(--radius-md) var(--radius-md) 0',
              fontSize: '0.9375rem',
              color: 'var(--text-body)',
              lineHeight: 1.65
            }}>
              {deepDive?.problem}
            </div>
          </div>

          {/* Dataset & Scope */}
          {deepDive?.datasetAndScope && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Layers size={18} color="var(--accent-teal)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  Dataset & Analytical Scope
                </h3>
              </div>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                {deepDive.datasetAndScope}
              </p>
            </div>
          )}

          {/* Methodology */}
          {deepDive?.methodology && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                Analytical & Technical Methodology
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {deepDive.methodology.map((step, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div 
                      style={{
                        minWidth: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-medium)',
                        color: 'var(--text-body)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: '0.15rem'
                      }}
                    >
                      {idx + 1}
                    </div>
                    <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Findings */}
          {deepDive?.keyFindings && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <TrendingUp size={18} color="var(--accent-teal)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  Key Findings & Analytical Results
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {deepDive.keyFindings.map((finding, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: '0.75rem',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.85rem 1rem'
                    }}
                  >
                    <CheckCircle2 size={18} color="var(--accent-teal)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                    <p style={{ fontSize: '0.925rem', color: 'var(--text-main)', lineHeight: 1.55 }}>
                      {finding}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Business Recommendations */}
          {deepDive?.businessRecommendations && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                Business & Commercial Recommendations
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {deepDive.businessRecommendations.map((rec, idx) => (
                  <div 
                    key={idx}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--accent-amber-light)',
                      border: '1px solid var(--accent-amber-border)',
                      fontSize: '0.925rem',
                      color: 'var(--text-main)',
                      lineHeight: 1.55
                    }}
                  >
                    <strong>Recommendation {idx + 1}:</strong> {rec}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
              Technologies & Frameworks
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {techStack.map((tech, idx) => (
                <Badge key={idx} variant="default">{tech}</Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div 
          style={{
            padding: '1.25rem 2rem',
            borderTop: '1px solid var(--border-light)',
            backgroundColor: 'var(--bg-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '1rem',
            flexWrap: 'wrap'
          }}
        >
          {links?.github && (
            <a 
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Github size={16} />
              View GitHub Repository
            </a>
          )}
          {links?.live && (
            <a 
              href={links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <ExternalLink size={16} />
              Open Live Application
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
