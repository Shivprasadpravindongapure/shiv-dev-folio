import React from 'react';
import { ArrowRight, Download, Github, Linkedin, MapPin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      style={{
        background: 'var(--bg)',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        padding: '3.5rem 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.25fr 0.75fr',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* Left: Introduction & CTAs */}
          <div>
            {/* Availability Indicator */}
            <div style={{ marginBottom: '1.25rem' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.3rem 0.75rem',
                  background: 'var(--success-bg)',
                  border: '1px solid var(--success-border)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: 'var(--success)',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'var(--success)',
                    display: 'inline-block',
                  }}
                />
                Open to Software Developer Opportunities
              </span>
            </div>

            {/* Heading */}
            <h1
              style={{
                fontSize: 'clamp(1.875rem, 3.6vw, 2.75rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.18,
                color: 'var(--text)',
                marginBottom: '0.75rem',
              }}
            >
              Hi, I'm Shivprasad Dongapure.
            </h1>

            <p
              style={{
                fontSize: '1.125rem',
                fontWeight: 600,
                color: 'var(--accent)',
                marginBottom: '1rem',
              }}
            >
              Computer Engineering Student | Software Developer
            </p>

            {/* Concise Bio */}
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                maxWidth: '560px',
                marginBottom: '1.75rem',
              }}
            >
              I build full-stack applications, backend systems, REST APIs, and AI-powered applications using JavaScript, Python, React, Node.js, and databases.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                flexWrap: 'wrap',
                marginBottom: '1.75rem',
              }}
            >
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-primary"
              >
                View Projects
                <ArrowRight size={16} />
              </button>

              <a
                href={personalInfo.resumeUrl}
                download="Shivprasad_Dongapure.pdf"
                className="btn btn-outline"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* Social Links & Location */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                flexWrap: 'wrap',
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
              }}
            >
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                <Github size={16} />
                GitHub
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                <Linkedin size={16} />
                LinkedIn
              </a>

              <a
                href={personalInfo.socials.email}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}
              >
                <Mail size={16} />
                Email
              </a>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: 'var(--text-muted)',
                }}
              >
                <MapPin size={15} />
                {personalInfo.location}
              </span>
            </div>
          </div>

          {/* Right: Clean Profile Photograph */}
          <div
            className="hero-photo-col"
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '260px',
                height: '300px',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-md)',
                background: 'var(--bg-alt)',
              }}
            >
              <img
                src={personalInfo.avatar}
                alt="Shivprasad Pravin Dongapure"
                width={260}
                height={300}
                loading="eager"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .hero-photo-col {
            order: -1;
            justify-content: flex-start !important;
          }
          .hero-photo-col > div {
            width: 140px !important;
            height: 160px !important;
          }
        }
      `}</style>
    </section>
  );
}
