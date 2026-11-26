import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Code2, MapPin, Send, CheckCircle2, Copy, Check, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = 'Name is required';
  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address';
  if (!data.message.trim()) errors.message = 'Message is required';
  else if (data.message.trim().length < 15) errors.message = 'Message must be at least 15 characters';
  return errors;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors((err) => ({ ...err, [name]: undefined }));
    if (status === 'error') setStatus('idle');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || `Portfolio Enquiry from ${form.name.trim()}`,
          message: form.message.trim(),
          from_name: 'Shivprasad Portfolio',
          replyto: form.email.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message');
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const mailtoFallback = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Portfolio Enquiry from ${form.name.trim() || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  const contactItems = [
    { icon: <Mail size={17} />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, canCopy: true },
    { icon: <Phone size={17} />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <Linkedin size={17} />, label: 'LinkedIn', value: 'linkedin.com/in/shivprasad-dongapure', href: personalInfo.socials.linkedin },
    { icon: <Github size={17} />, label: 'GitHub', value: 'github.com/Shivprasadpravindongapure', href: personalInfo.socials.github },
    { icon: <Code2 size={17} />, label: 'LeetCode', value: 'ShivprasadPravinDongapure', href: personalInfo.socials.leetcode },
    { icon: <MapPin size={17} />, label: 'Location', value: personalInfo.location, href: null },
  ];

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Open to software developer internships, full-time roles, and engineering collaborations. Send an enquiry directly to my inbox.
          </p>
        </div>

        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.25fr',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {/* Left: Contact Info Card */}
          <div
            className="card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.4rem' }}>
                Direct Contact
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Reach out via email, LinkedIn, or the enquiry form. I typically respond within 24 hours.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {contactItems.map((item) => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: 'var(--radius)',
                        background: 'var(--bg-alt)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent)',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.7rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          fontWeight: 600,
                        }}
                      >
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          style={{
                            fontSize: '0.875rem',
                            color: 'var(--text)',
                            textDecoration: 'none',
                            fontWeight: 500,
                            wordBreak: 'break-word',
                          }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ fontSize: '0.875rem', color: 'var(--text)', fontWeight: 500 }}>
                          {item.value}
                        </span>
                      )}
                    </div>
                    {item.canCopy && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        title="Copy email"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border)',
                          background: 'var(--surface)',
                          color: copied ? 'var(--success)' : 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          flexShrink: 0,
                        }}
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                padding: '0.875rem 1rem',
                background: 'var(--success-bg)',
                border: '1px solid var(--success-border)',
                borderRadius: 'var(--radius)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.625rem',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: 'var(--success)',
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', flexShrink: 0 }} />
              Available for SDE Internships &amp; Full-Time Roles
            </div>
          </div>

          {/* Right: Enquiry Form Card */}
          <div className="card" style={{ padding: '1.75rem' }}>
            {status === 'success' ? (
              <div style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                <CheckCircle2 size={40} color="var(--success)" style={{ margin: '0 auto 0.875rem' }} />
                <h3 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text)', marginBottom: '0.4rem' }}>
                  Enquiry Sent Successfully
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '360px', margin: '0 auto' }}>
                  Your message has been delivered to {personalInfo.email}. I will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', marginBottom: '1.25rem' }}>
                  Send an Enquiry
                </h3>

                <div
                  className="form-row"
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.375rem' }}
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="input"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p style={{ fontSize: '0.75rem', color: 'var(--error)', marginTop: '0.25rem' }}>{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.375rem' }}
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="input"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p style={{ fontSize: '0.75rem', color: 'var(--error)', marginTop: '0.25rem' }}>{errors.email}</p>
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label
                    htmlFor="contact-subject"
                    style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.375rem' }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Software developer role, internship, or project inquiry"
                    className="input"
                  />
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                  <label
                    htmlFor="contact-message"
                    style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.375rem' }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share details about the role, team, or project..."
                    className="input"
                    rows={5}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--error)', marginTop: '0.25rem' }}>{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <div
                    style={{
                      marginBottom: '1rem',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius)',
                      background: '#FEF2F2',
                      border: '1px solid #FECACA',
                      color: 'var(--error)',
                      fontSize: '0.8125rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <AlertCircle size={15} />
                      Could not send automatically.
                    </span>
                    <a
                      href={mailtoFallback}
                      style={{ fontWeight: 600, color: 'var(--accent)', textDecoration: 'underline' }}
                    >
                      Open in Email App →
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1.25rem',
                    opacity: status === 'loading' ? 0.75 : 1,
                    cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  }}
                >
                  <Send size={15} />
                  {status === 'loading' ? 'Sending Enquiry...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
