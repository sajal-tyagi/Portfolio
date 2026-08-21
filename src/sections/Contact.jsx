import React, { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Copy, Check, FileText, ArrowUpRight, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div 
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-xl)',
            padding: '3.5rem 2.5rem',
            boxShadow: 'var(--shadow-md)'
          }}
          className="contact-card"
        >
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '3rem',
              alignItems: 'center'
            }}
            className="contact-grid"
          >
            {/* Left Column: Heading & Value Proposition */}
            <div>
              <div className="section-tag" style={{ marginBottom: '1rem' }}>
                Let's Connect
              </div>
              <h2 
                style={{ 
                  fontSize: 'clamp(1.85rem, 3.5vw, 2.35rem)', 
                  fontWeight: 800, 
                  color: 'var(--text-main)', 
                  letterSpacing: '-0.02em',
                  marginBottom: '1rem' 
                }}
              >
                Let's discuss how data and analysis can solve business problems and create useful insights.
              </h2>
              <p 
                style={{ 
                  fontSize: '1.025rem', 
                  color: 'var(--text-body)', 
                  lineHeight: 1.65, 
                  marginBottom: '2rem' 
                }}
              >
                I am actively targeting roles in <strong>Business Analyst</strong>, <strong>Data Analyst</strong>, <strong>Product Management</strong>, <strong>Business Analytics</strong>, <strong>Risk & Strategy</strong>, and <strong>Consulting</strong>. Whether you have an open opportunity, a project collaboration, or want to connect, feel free to reach out.
              </p>

              {/* Direct Quick Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <a 
                  href={`mailto:${personalInfo.email}`} 
                  className="btn btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Send size={16} />
                  <span>Send an Email</span>
                </a>

                <a 
                  href={personalInfo.resumePath} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <FileText size={16} />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Channels Strip */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Email Box with Copy */}
              <div 
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      Direct Email
                    </div>
                    <a 
                      href={`mailto:${personalInfo.email}`} 
                      style={{ fontSize: '0.985rem', fontWeight: 700, color: 'var(--text-main)' }}
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={14} color="var(--accent-teal)" />
                      <span style={{ color: 'var(--accent-teal)', fontWeight: 700 }}>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Box */}
              <a 
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  transition: 'border-color 0.15s ease, background-color 0.15s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-medium)';
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: '#EBF4FF',
                      color: '#0A66C2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      LinkedIn Network
                    </div>
                    <div style={{ fontSize: '0.985rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      Connect on LinkedIn
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} color="var(--text-muted)" />
              </a>

              {/* GitHub Box */}
              <a 
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  transition: 'border-color 0.15s ease, background-color 0.15s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-medium)';
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: '#F1F5F9',
                      color: 'var(--text-main)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Github size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      Code & Repositories
                    </div>
                    <div style={{ fontSize: '0.985rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      github.com/sajal-tyagi
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} color="var(--text-muted)" />
              </a>

              {/* Location Badge */}
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.75rem 1.25rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  backgroundColor: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <MapPin size={16} color="var(--primary)" />
                <span><strong>Based in Delhi, India</strong> · Open to on-site, hybrid, and remote roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1.25fr 1fr !important;
            gap: 4rem !important;
          }
          .contact-card {
            padding: 4.5rem 3.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
