import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, Users } from 'lucide-react';
import { experienceData, leadershipData } from '../data/portfolioData';
import Badge from '../components/Badge';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-left" style={{ maxWidth: '800px' }}>
          <div className="section-tag">Experience & Leadership</div>
          <h2 className="section-title">
            Practical experience in operations, market research, and data workflows.
          </h2>
          <p className="section-subtitle">
            Demonstrated ability to coordinate large-scale university placement operations, conduct sector-level market research, and evaluate technical engineering systems.
          </p>
        </div>

        {/* Experience Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginBottom: '3.5rem' }}>
          {experienceData.map((exp, idx) => (
            <div 
              key={exp.id}
              className="card experience-card"
              style={{
                padding: '2rem',
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1.25rem',
                borderLeft: idx === 0 ? '4px solid var(--primary)' : '1px solid var(--border-light)'
              }}
            >
              {/* Header Details */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {exp.role}
                    </h3>
                    <Badge variant={idx === 0 ? 'primary' : 'default'}>{exp.type}</Badge>
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--primary)' }}>
                    {exp.organization}
                  </div>
                </div>

                {/* Date & Location Pill - High Contrast */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-medium)',
                    padding: '0.35rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--text-main)'
                  }}
                >
                  <Calendar size={14} color="var(--primary)" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Bullets */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <CheckCircle2 size={17} color="var(--primary)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                    <p style={{ fontSize: '0.945rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tags */}
              {exp.tags && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '0.5rem' }}>
                  {exp.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      style={{ 
                        fontSize: '0.78rem', 
                        fontWeight: 600, 
                        color: 'var(--text-muted)',
                        backgroundColor: 'var(--bg-subtle)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Leadership & Campus Initiatives */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
            <Users size={22} color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Campus Leadership & Societies
            </h3>
          </div>

          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.25rem'
            }}
            className="grid-2"
          >
            {leadershipData.map((item, idx) => (
              <div 
                key={idx}
                className="card"
                style={{
                  padding: '1.5rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    {item.role} — <span style={{ color: 'var(--primary)' }}>{item.organization}</span>
                  </h4>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    {item.period}
                  </span>
                </div>
                <p style={{ fontSize: '0.915rem', color: 'var(--text-body)', lineHeight: 1.55 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
