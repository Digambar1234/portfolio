import { useEffect, useMemo, useState } from 'react';
import { LoadingScreen, Navbar, ScrollProgress } from './components/portfolio/chrome';
import {
  AboutSection,
  CertificationsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  ExploringSection,
  Footer,
  GitHubStatsSection,
  HeroSection,
  ProjectsSection,
  ResumeSection,
  SkillsSection,
} from './components/portfolio/sections';
import { navItems, portfolioData } from './data/portfolio';

function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const sections = useMemo(() => navItems, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const midpoint = window.scrollY + window.innerHeight * 0.35;
      let current = 'hero';

      sections.forEach(({ id }) => {
        const node = document.getElementById(id);
        if (node && midpoint >= node.offsetTop) {
          current = id;
        }
      });

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <>
      <LoadingScreen visible={loading} name={portfolioData.name} />
      <ScrollProgress />
      <div className="relative min-h-screen overflow-x-hidden">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(122,162,255,0.16),transparent_32%),radial-gradient(circle_at_80%_15%,rgba(52,211,153,0.11),transparent_22%)]" />
        </div>
        <Navbar
          activeSection={activeSection}
          navItems={navItems}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          resumeHref={portfolioData.resumeHref}
        />
        <main>
          <HeroSection data={portfolioData} />
          <AboutSection paragraphs={portfolioData.about} highlights={portfolioData.highlights} />
          <SkillsSection data={portfolioData.skills} />
          <ExperienceSection data={portfolioData.experience} />
          <ProjectsSection data={portfolioData.projects} />
          <EducationSection data={portfolioData.education} />
          <CertificationsSection data={portfolioData.certifications} />
          <ExploringSection items={portfolioData.exploring} />
          <GitHubStatsSection data={portfolioData.githubStats} github={portfolioData.github} />
          <ResumeSection data={portfolioData} />
          <ContactSection data={portfolioData} />
        </main>
        <Footer data={portfolioData} navItems={navItems} />
      </div>
    </>
  );
}

export default App;
