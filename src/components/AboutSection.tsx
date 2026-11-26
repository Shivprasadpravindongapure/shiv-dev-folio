import React from 'react';
import { personalInfo } from '../data/portfolio';

const highlights = [
  'Full-Stack MERN & TypeScript',
  'REST APIs & JWT Authentication',
  'Python, FastAPI & Computer Vision (YOLOv8)',
  'MySQL & MongoDB Schema Design',
  '200+ LeetCode DSA Problems',
  'NPTEL Elite+Gold (ML & DL)',
];

export default function AboutSection() {
  return (
    <section id="about" className="section-alt" aria-label="About Me">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Computer Engineering student focused on building reliable web applications, backend services, and practical AI integrations.
          </p>
        </div>

        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Biography & Core Focus */}
          <div>
            {personalInfo.about.split('\n\n').map((para, i) => (
              <p
                key={i}
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  marginBottom: '1rem',
                  fontSize: '0.95rem',
                }}
              >
                {para}
              </p>
            ))}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
              {highlights.map((item) => (
                <span key={item} className="badge badge-accent">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Key Metrics */}
          <div
            className="about-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
            }}
          >
            {personalInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="card"
                style={{ padding: '1.25rem' }}
              >
                <div
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: 'var(--text)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {stat.value}
                  {stat.suffix}
                </div>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                    marginTop: '0.25rem',
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 400px) {
          .about-stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
