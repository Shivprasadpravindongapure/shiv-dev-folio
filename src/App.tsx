import React, { lazy, Suspense } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';

const GitHubSection = lazy(() => import('./components/GitHubSection'));

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      <Navigation />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <Suspense
          fallback={
            <section className="section" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading GitHub activity...
            </section>
          }
        >
          <GitHubSection />
        </Suspense>
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
