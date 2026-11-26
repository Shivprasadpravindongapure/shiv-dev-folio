import React from 'react';
import { Code2, Globe, Database, Cpu, BookOpen } from 'lucide-react';
import { skills } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code2 size={18} color="var(--accent)" />,
  'Web Development': <Globe size={18} color="var(--accent)" />,
  Databases: <Database size={18} color="var(--accent)" />,
  'AI & Tools': <Cpu size={18} color="var(--accent)" />,
  'Core CS': <BookOpen size={18} color="var(--accent)" />,
};

const alsoExperienced = [
  'Tailwind CSS',
  'TypeScript',
  'YOLOv8',
  'OpenCV',
  'Vercel',
  'Stream API',
  'Cloudinary',
  'Leaflet.js',
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section" aria-label="Technical Skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and tools I use to build and ship software.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {skills.map((group) => (
            <div
              key={group.category}
              className="card"
              style={{
                padding: '1.375rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {CATEGORY_ICONS[group.category] ?? <Code2 size={18} color="var(--accent)" />}
                </div>
                <h3
                  style={{
                    fontSize: '0.975rem',
                    fontWeight: 600,
                    color: 'var(--text)',
                  }}
                >
                  {group.category}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {group.items.map((item) => (
                  <span key={item.name} className="badge" style={{ fontSize: '0.8125rem', padding: '0.3rem 0.65rem' }}>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Supporting Libraries & Integrations */}
        <div
          style={{
            marginTop: '1.75rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginRight: '0.25rem',
            }}
          >
            Additional Libraries &amp; APIs:
          </span>
          {alsoExperienced.map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
