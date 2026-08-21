import React from 'react';
import { ArrowDown, FileText, Sparkles, Database, BarChart3, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Badge from '../components/Badge';

export default function Hero() {
  return (
    <section 
      id="home"
      style={{
        paddingTop: '3.5rem',
        paddingBottom: '5rem',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Left Column: Content & Positioning */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            {/* Status Pill */}
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'var(--primary-light)',
                border: '1px solid var(--primary-border)',
                padding: '0.4rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--primary)',
                marginBottom: '1.25rem'
              }}
            >
              <span 
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  display: 'inline-block',
                  boxShadow: '0 0 0 2px rgba(16, 185, 129, 0.2)'
                }} 
              />
              <span>{personalInfo.badge}</span>
            </div>

            {/* Headline */}
            <h1 
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--text-main)',
                letterSpacing: '-0.03em',
                marginBottom: '0.85rem'
              }}
            >
              {personalInfo.name}
            </h1>

            <div 
              style={{
                fontSize: 'clamp(1.2rem, 2.8vw, 1.55rem)',
                fontWeight: 700,
                color: 'var(--primary)',
                fontFamily: 'var(--font-heading)',
                marginBottom: '1.25rem',
                letterSpacing: '-0.01em'
              }}
            >
              {personalInfo.role}
            </div>

            {/* Concise Value Statement */}
            <p 
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-body)',
                lineHeight: 1.65,
                maxWidth: '620px',
                marginBottom: '2rem'
              }}
            >
              {personalInfo.shortBio}
            </p>

            {/* Call to Actions */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '2.75rem'
              }}
            >
              <a 
                href="#projects" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-primary btn-lg"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <span>View Projects</span>
                <ArrowDown size={18} />
              </a>

              <a 
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <FileText size={18} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Quick Highlight Stats / Trust Indicators */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
                gap: '1rem',
                width: '100%',
                maxWidth: '620px',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-light)'
              }}
            >
              {personalInfo.stats.map((stat, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {stat.label}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Professional Portrait & Quick Fact Card */}
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            <div 
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '360px'
              }}
            >
              {/* Photo Frame */}
              <div 
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-medium)',
                  boxShadow: 'var(--shadow-lg)',
                  backgroundColor: '#FFFFFF',
                  aspectRatio: '4/5'
                }}
              >
                <img 
                  src={personalInfo.profileImage} 
                  alt="Sajal Tyagi - Professional Photograph"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top'
                  }}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80';
                  }}
                />
              </div>

              {/* Floating Analytical Badge */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '-1.25rem',
                  left: '1rem',
                  right: '1rem',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.85rem 1.15rem',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem'
                }}
              >
                <div 
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--primary-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    flexShrink: 0
                  }}
                >
                  <BarChart3 size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Target Roles
                  </div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Business & Data Analytics · Product · Strategy
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.25fr 0.85fr !important;
            gap: 4rem !important;
          }
        }
      `}</style>
    </section>
  );
}
