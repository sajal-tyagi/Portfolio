import React from 'react';
import { ArrowUp, Mail, Github, Linkedin, FileText, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer 
      style={{ 
        backgroundColor: '#FFFFFF', 
        borderTop: '1px solid var(--border-light)',
        padding: '4.5rem 0 2.5rem 0'
      }}
    >
      <div className="container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '3rem',
            paddingBottom: '3.5rem',
            borderBottom: '1px solid var(--border-light)'
          }}
        >
          {/* Column 1: Identity */}
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              SAJAL TYAGI
            </div>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Fourth-year ECAM student at Netaji Subhas University of Technology (NSUT). Exploring business problem solving through data analytics, machine learning, and structured product thinking.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <MapPin size={15} color="var(--primary)" />
              <span>Delhi, India · Open to Relocation</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Quick Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <a href="#about" onClick={(e) => scrollToSection(e, 'about')} style={{ fontSize: '0.925rem', color: 'var(--text-body)' }}>About & Background</a>
              <a href="#experience" onClick={(e) => scrollToSection(e, 'experience')} style={{ fontSize: '0.925rem', color: 'var(--text-body)' }}>Experience & Leadership</a>
              <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} style={{ fontSize: '0.925rem', color: 'var(--text-body)' }}>Projects</a>
              <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} style={{ fontSize: '0.925rem', color: 'var(--text-body)' }}>Skills & Certifications</a>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} style={{ fontSize: '0.925rem', color: 'var(--text-body)' }}>Contact & Outreach</a>
            </div>
          </div>

          {/* Column 3: Direct Connect */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Verified Channels
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a 
                href={`mailto:${personalInfo.email}`} 
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.925rem', color: 'var(--text-body)' }}
              >
                <Mail size={16} color="var(--primary)" />
                {personalInfo.email}
              </a>
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.925rem', color: 'var(--text-body)' }}
              >
                <Linkedin size={16} color="#0A66C2" />
                LinkedIn Profile
              </a>
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.925rem', color: 'var(--text-body)' }}
              >
                <Github size={16} color="var(--text-main)" />
                GitHub Repositories
              </a>
              <a 
                href={personalInfo.resumePath} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.925rem', color: 'var(--primary)', fontWeight: 600 }}
              >
                <FileText size={16} />
                Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          style={{ 
            paddingTop: '2rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Sajal Tyagi. Built with React & Vite. All facts verified against active repositories and academic records.
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <ArrowUp size={14} />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
