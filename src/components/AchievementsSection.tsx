import React from 'react';
import { Trophy, Award } from 'lucide-react';
import { achievements, certifications } from '../data/portfolio';

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section" aria-label="Achievements and Certifications">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Achievements &amp; Certifications</h2>
          <p className="section-subtitle">
            Hackathon awards, competitive programming milestones, and verified certifications.
          </p>
        </div>

        {/* Achievement Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          {achievements.map((a) => (
            <div key={a.id} className="card" style={{ padding: '1.375rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)',
                  }}
                >
                  <Trophy size={18} />
                </div>
                <span className="badge badge-accent" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  {a.stat}
                </span>
              </div>

              <h3 style={{ fontSize: '0.975rem', fontWeight: 700, color: 'var(--text)' }}>
                {a.title}
              </h3>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {a.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3
            style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--text-muted)',
              marginBottom: '1rem',
            }}
          >
            Certifications
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem' }}>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="card"
                style={{
                  padding: '1.125rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'var(--bg-alt)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)',
                    flexShrink: 0,
                  }}
                >
                  <Award size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)', marginBottom: '0.2rem' }}>
                    {cert.name}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>{cert.issuer}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--accent)' }}>{cert.date}</span>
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
