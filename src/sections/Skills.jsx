import React from 'react';
import { Award, Database, Cpu, TrendingUp, Code2, CheckCircle, ShieldCheck, ExternalLink, FileText } from 'lucide-react';
import { skillsData, certificationsData } from '../data/portfolioData';
import Badge from '../components/Badge';

export default function Skills() {
  const categories = [
    { key: 'analyticsAndBI', icon: <Database size={20} color="var(--primary)" /> },
    { key: 'machineLearningAndData', icon: <Cpu size={20} color="var(--accent-teal)" /> },
    { key: 'businessAndStrategy', icon: <TrendingUp size={20} color="var(--accent-amber)" /> },
    { key: 'programmingAndTools', icon: <Code2 size={20} color="var(--primary)" /> },
  ];

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-left" style={{ maxWidth: '800px' }}>
          <div className="section-tag">Capabilities & Credentials</div>
          <h2 className="section-title">
            Structured skill architecture grounded in real-world application.
          </h2>
          <p className="section-subtitle">
            Categorized technical and business capabilities verified through projects, internships, and enterprise-grade certifications.
          </p>
        </div>

        {/* Skill Clusters Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1.75rem',
            marginBottom: '4rem'
          }}
          className="grid-2"
        >
          {categories.map(({ key, icon }) => {
            const cluster = skillsData[key];
            if (!cluster) return null;

            return (
              <div 
                key={key}
                className="card"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  backgroundColor: '#FFFFFF'
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div 
                    style={{
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {cluster.categoryName}
                    </h3>
                  </div>
                </div>

                <p style={{ fontSize: '0.885rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {cluster.description}
                </p>

                {/* Skill Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '0.5rem' }}>
                  {cluster.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      style={{
                        fontSize: '0.825rem',
                        fontWeight: 600,
                        color: 'var(--text-body)',
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-medium)',
                        padding: '0.35rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <CheckCircle size={13} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications & Recognitions Section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.5rem' }}>
            <Award size={22} color="var(--primary)" />
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Verified Certifications & Honors
            </h3>
          </div>

          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.25rem'
            }}
            className="grid-3"
          >
            {certificationsData.map((cert, idx) => (
              <div 
                key={idx}
                className="card"
                style={{
                  padding: '1.5rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <Badge variant="primary">{cert.issuer}</Badge>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {cert.year}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.025rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                    {cert.title}
                  </h4>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                    {cert.highlight}
                  </p>

                  {cert.credentialId && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      <strong>ID:</strong> {cert.credentialId}
                    </div>
                  )}

                  {cert.documents && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.5rem' }}>
                      {cert.documents.map((doc, dIdx) => (
                        <a
                          key={dIdx}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: 'var(--primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <FileText size={13} />
                          <span>{doc.label}</span>
                          <ExternalLink size={11} style={{ opacity: 0.7 }} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 600, color: 'var(--accent-teal)' }}>
                    <ShieldCheck size={14} />
                    <span>{cert.badgeType}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {cert.fileUrl && (
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <span>View Certificate</span>
                        <ExternalLink size={12} />
                      </a>
                    )}

                    {cert.badgeUrl && (
                      <a
                        href={cert.badgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <span>View Badge</span>
                        <ExternalLink size={12} />
                      </a>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--accent-teal)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <span>Verify</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
