import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Github } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { personalInfo, navLinks } from '../data/portfolio';

const sectionIds = ['about', 'skills', 'experience', 'projects', 'github', 'education', 'contact'];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMobileOpen(false);
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          background: scrolled ? 'rgba(255, 255, 255, 0.88)' : 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
          boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
          transition: 'background-color var(--transition), box-shadow var(--transition)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '66px',
            gap: '1rem',
          }}
        >
          {/* Left: Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.675rem',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9px',
                background: 'linear-gradient(135deg, var(--accent) 0%, #6366F1 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.8125rem',
                letterSpacing: '-0.02em',
                boxShadow: '0 2px 6px rgba(79, 70, 229, 0.25)',
              }}
            >
              {personalInfo.initials}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: 'var(--text)',
                  letterSpacing: '-0.02em',
                }}
              >
                {personalInfo.shortName} Dongapure
              </span>
              <span
                className="brand-subtitle"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.01em',
                }}
              >
                Software Developer
              </span>
            </div>
          </a>

          {/* Center: Segmented Pill Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.15rem',
              padding: '0.25rem',
              background: 'var(--bg-alt)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-full)',
            }}
          >
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`nav-pill-btn ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: GitHub + Resume + Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="nav-icon-btn"
              title="GitHub"
            >
              <Github size={16} />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download="Shivprasad_Dongapure.pdf"
              className="btn btn-primary btn-sm resume-btn"
              style={{ borderRadius: 'var(--radius-full)', padding: '0.45rem 1rem' }}
            >
              <Download size={14} />
              Resume
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                cursor: 'pointer',
                color: 'var(--text)',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Subtle Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            bottom: '-1px',
            height: '2px',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent), #6366F1)',
            transition: 'width 0.1s linear',
            pointerEvents: 'none',
          }}
        />

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div
            className="mobile-drawer"
            style={{
              background: 'var(--surface)',
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
              padding: '0.875rem 1.25rem 1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    background: isActive ? 'var(--accent-soft)' : 'transparent',
                    border: 'none',
                    color: isActive ? 'var(--accent)' : 'var(--text)',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius)',
                    fontSize: '0.9375rem',
                    fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  {link.label}
                </button>
              );
            })}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.625rem' }}>
              <a
                href={personalInfo.resumeUrl}
                download="Shivprasad_Dongapure.pdf"
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <style>{`
        .nav-pill-btn {
          background: transparent;
          border: none;
          border-radius: var(--radius-full);
          color: var(--text-secondary);
          padding: 0.375rem 0.8rem;
          font-size: 0.825rem;
          font-weight: 500;
          cursor: pointer;
          font-family: var(--font-sans);
          transition: color var(--transition), background-color var(--transition), box-shadow var(--transition);
          white-space: nowrap;
        }
        .nav-pill-btn:hover {
          color: var(--text);
          background: rgba(255, 255, 255, 0.65);
        }
        .nav-pill-btn.is-active {
          background: var(--surface);
          color: var(--accent);
          font-weight: 600;
          box-shadow: var(--shadow-sm);
        }
        .nav-icon-btn {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: color var(--transition), border-color var(--transition), background-color var(--transition);
        }
        .nav-icon-btn:hover {
          color: var(--text);
          border-color: var(--border-hover);
          background: var(--bg-alt);
        }
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .resume-btn { display: none !important; }
          .nav-icon-btn { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
        @media (max-width: 420px) {
          .brand-subtitle { display: none; }
        }
      `}</style>
    </>
  );
}
