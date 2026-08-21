import React from 'react';
import { BookOpen, GraduationCap, Award, CheckCircle2, TrendingUp, Lightbulb, Compass } from 'lucide-react';
import { aboutContent, educationData, personalInfo } from '../data/portfolioData';
import Badge from '../components/Badge';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-left" style={{ maxWidth: '800px' }}>
          <div className="section-tag">About Me & Background</div>
          <h2 className="section-title">
            Engineering problem-solver translating quantitative models into business value.
          </h2>
          <p className="section-subtitle">
            Grounded in rigorous analytical engineering at NSUT Delhi, with practical experience spanning market research, operations, machine learning workflows, and data visualization.
          </p>
        </div>

        {/* Narrative & Pillars Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.5rem',
            marginBottom: '4rem'
          }}
          className="about-grid"
        >
          {/* Left: Professional Story */}
          <div 
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem 2.25rem',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Professional Story
            </h3>
            {aboutContent.paragraphs.map((p, idx) => (
              <p key={idx} style={{ fontSize: '0.985rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
                {p}
              </p>
            ))}
          </div>

          {/* Right: Core Analytical Strengths / Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {aboutContent.pillars.map((pillar, idx) => {
              const icons = [
                <TrendingUp size={20} color="var(--primary)" key="1" />,
                <Compass size={20} color="var(--accent-teal)" key="2" />,
                <Lightbulb size={20} color="var(--accent-amber)" key="3" />
              ];
              return (
                <div 
                  key={idx}
                  className="card"
                  style={{
                    padding: '1.35rem 1.65rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div 
                      style={{
                        padding: '0.45rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {icons[idx]}
                    </div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {pillar.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: '0.915rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education Timeline / Cards */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.5rem' }}>
            <GraduationCap size={22} color="var(--primary)" />
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Academic Background
            </h3>
          </div>

          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.5rem'
            }}
            className="education-grid"
          >
            {educationData.map((edu, idx) => {
              const isPrimary = idx === 0;
              return (
                <div 
                  key={idx}
                  className="card"
                  style={{
                    padding: '1.75rem 2rem',
                    border: isPrimary ? '1.5px solid var(--primary-border)' : '1px solid var(--border-light)',
                    backgroundColor: isPrimary ? '#FFFFFF' : 'var(--bg-surface)',
                    position: 'relative',
                    boxShadow: isPrimary ? 'var(--shadow-md)' : 'var(--shadow-sm)'
                  }}
                >
                  {isPrimary && (
                    <div 
                      style={{ 
                        position: 'absolute', 
                        top: '1.25rem', 
                        right: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                    >
                      <img 
                        src={personalInfo.universityLogo} 
                        alt="NSUT Logo" 
                        style={{ height: '36px', width: 'auto', objectFit: 'contain', borderRadius: '4px' }}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                      <Badge variant="primary">Current Degree</Badge>
                    </div>
                  )}

                  <div style={{ maxWidth: isPrimary ? '75%' : '100%' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.35rem' }}>
                      {edu.period}
                    </div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                      {edu.degree}
                    </h4>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-body)', marginBottom: '0.75rem' }}>
                      {edu.institution} · <span style={{ color: 'var(--accent-teal)', fontWeight: 700 }}>{edu.score}</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                      {edu.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 1.35fr 1fr !important;
          }
          .education-grid {
            grid-template-columns: 1.5fr 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
