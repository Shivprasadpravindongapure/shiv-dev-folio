import React from 'react';
import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import githubData from '../data/github.json';
import { personalInfo } from '../data/portfolio';

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#D97706',
  Python: '#2563EB',
  HTML: '#EA580C',
  CSS: '#7C3AED',
  Shell: '#059669',
};

export default function GitHubSection() {
  return (
    <section id="github" className="section-alt" aria-label="GitHub Activity">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">GitHub Activity</h2>
          <p className="section-subtitle">
            Consistent shipping, code reviews, and open-source repositories on GitHub.
          </p>
        </div>

        <div
          className="github-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '1.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Language Breakdown & Profile Stats */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.975rem', fontWeight: 700, color: 'var(--text)', marginBottom: '1.25rem' }}>
              Language Breakdown
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {githubData.languages.slice(0, 5).map((lang) => (
                <div key={lang.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: LANG_COLORS[lang.name] ?? 'var(--accent)',
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>
                        {lang.name}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {lang.percentage}%
                    </span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${lang.percentage}%`,
                        height: '100%',
                        background: LANG_COLORS[lang.name] ?? 'var(--accent)',
                        borderRadius: 'var(--radius-full)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border)',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                textAlign: 'center',
              }}
            >
              {[
                { label: 'Public Repos', value: githubData.profile.public_repos },
                { label: 'Followers', value: githubData.profile.followers },
                { label: 'Following', value: githubData.profile.following },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: '1.375rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Recent Repositories */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {githubData.topRepos.slice(0, 5).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-interactive"
                style={{
                  padding: '1rem 1.25rem',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Github size={15} />
                    {repo.name}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Star size={13} />
                      {repo.stargazers_count}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <GitFork size={13} />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>

                {repo.description && (
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.4rem' }}>
                    {repo.description.length > 90 ? repo.description.slice(0, 90) + '...' : repo.description}
                  </p>
                )}

                {repo.language && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: LANG_COLORS[repo.language] ?? 'var(--accent)',
                        display: 'inline-block',
                      }}
                    />
                    {repo.language}
                  </div>
                )}
              </a>
            ))}

            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem' }}
            >
              View All Repositories on GitHub
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .github-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
