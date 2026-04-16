import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Compass,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Container, Reveal, SectionHeading } from './shared';

export function HeroSection({ data }) {
  return (
    <section id="hero" className="relative overflow-hidden pt-12">
      <Container className="pb-16 pt-10 sm:pb-20 lg:pb-28 lg:pt-20">
        <div className="portfolio-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative z-10">
            <Reveal className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">
              {data.availability}
            </Reveal>

            <Reveal delay={0.05} className="mt-6">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Software Developer Portfolio</p>
              <h1 className="mt-4 max-w-5xl font-semibold tracking-[-0.08em] text-white text-6xl sm:text-7xl lg:text-[6.3rem] xl:text-[7.25rem]">
                {data.name}
              </h1>
            </Reveal>

            <Reveal delay={0.1} className="mt-5 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
              {data.headline}
            </Reveal>

            <Reveal delay={0.14} className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {data.intro}
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex flex-wrap gap-3">
              {data.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </Reveal>

            <Reveal delay={0.22} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/6 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
              >
                Contact Me
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={data.resumeHref}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/6"
              >
                Download Resume
                <Download className="h-4 w-4" />
              </a>
            </Reveal>

            <Reveal delay={0.26} className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 transition hover:border-white/20 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 transition hover:border-white/20 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="relative z-10">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card overflow-hidden rounded-[2rem] p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_34%,rgba(111,177,255,0.14))]" />
              <div className="relative">
                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Profile Snapshot</p>
                  <p className="mt-3 text-xl font-semibold text-white">
                    {data.title} <span className="text-slate-400">- {data.subtitle}</span>
                  </p>
                </div>

                <div className="mt-5 grid gap-4">
                  {data.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/6 px-5 py-4">
                      <p className="text-3xl font-semibold tracking-[-0.05em] text-white">{metric.value}</p>
                      <p className="mt-2 text-sm text-slate-300">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-[1.6rem] border border-sky-300/12 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Developer Direction</p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Strong focus on full stack development, backend systems, AI/ML applications, and business-aware software execution.
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function AboutSection({ paragraphs, highlights }) {
  return (
    <section id="about" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="A serious early-career software profile shaped by discipline, curiosity, and real project execution."
          description="Written to feel recruiter-friendly, clear, and professional rather than generic."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="glass-card rounded-[2rem] p-8 sm:p-10">
            <div className="space-y-5 text-base leading-8 text-slate-300">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <div className="grid gap-5">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="glass-card rounded-[1.7rem] p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-sky-200">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SkillsSection({ data }) {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical capability presented in a premium, scan-friendly format."
          description="Organized for quick recruiter review while still showing breadth across software, backend, and machine learning."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.map(({ title, items, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.05} className="glass-card rounded-[1.8rem] p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-sky-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {items.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ExperienceSection({ data }) {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Professional Training"
          title="Experience that highlights growth, structure, and readiness for professional engineering work."
          description="Focused on real development trajectory, not inflated claims."
        />
        <div className="mt-14 grid gap-6">
          {data.map(({ company, role, period, description, points, icon: Icon }, index) => (
            <Reveal key={`${company}-${role}`} delay={index * 0.06} className="glass-card rounded-[2rem] p-7 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.34fr_0.66fr]">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-sm uppercase tracking-[0.26em] text-slate-400">{company}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">{role}</h3>
                  <span className="mt-4 inline-flex rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300">
                    {period}
                  </span>
                </div>
                <div>
                  <p className="text-base leading-8 text-slate-300">{description}</p>
                  <div className="mt-6 grid gap-3">
                    {points.map((point) => (
                      <div key={point} className="rounded-2xl border border-white/8 bg-black/20 px-5 py-4 text-sm leading-7 text-slate-200">
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProjectsSection({ data }) {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Project work that demonstrates initiative, technical range, and product-oriented execution."
          description="Designed to help recruiters quickly understand what you build, how you think, and where your strengths already show."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {data.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05} className="glass-card group relative overflow-hidden rounded-[2rem] p-6 sm:p-7">
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accent}`} />
              <div className="absolute -right-20 top-10 h-44 w-44 rounded-full bg-white/8 blur-3xl transition duration-500 group-hover:scale-110" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      {project.status}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">{project.title}</h3>
                  </div>
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-white transition hover:border-white/20"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-black/20 text-slate-500">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-sm text-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-8 pt-2">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-sky-200"
                    >
                      View on GitHub
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-slate-400">More details coming soon.</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function EducationSection({ data }) {
  return (
    <section id="education" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic grounding aligned with long-term software engineering growth."
          description="Kept concise, clear, and professional."
        />
        <Reveal className="glass-card mt-14 rounded-[2rem] p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.2fr_0.8fr]">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/8 text-white">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{data.period}</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">{data.institution}</h3>
              <p className="mt-3 text-lg text-slate-200">{data.degree}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function CertificationsSection({ data }) {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Certifications"
          title="Proof of consistent learning across machine learning, deep learning, and data-related foundations."
          description="Presented with restraint so the page stays premium and uncluttered."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.map((item, index) => (
            <Reveal key={item} delay={index * 0.04} className="glass-card rounded-[1.6rem] p-5">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-sky-200">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <p className="text-sm leading-7 text-slate-200">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ExploringSection({ items }) {
  return (
    <section id="exploring" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Currently Exploring"
          title="Where my growth is actively compounding right now."
          description="A simple but polished section that gives clear direction to your current learning and product interests."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {items.map((item, index) => (
            <Reveal key={item} delay={index * 0.04} className="glass-card rounded-[1.6rem] p-5">
              <Compass className="h-5 w-5 text-sky-200" />
              <p className="mt-4 text-sm leading-7 text-slate-200">{item}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function GitHubStatsSection({ data, github }) {
  return (
    <section id="github-stats" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="GitHub Stats Placeholder"
          title="A clean placeholder for future live GitHub cards, contribution metrics, or API-driven portfolio signals."
          description="Right now this section is intentionally curated and ready for enhancement later."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {data.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05} className="glass-card rounded-[1.8rem] p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
              <p className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-white">{item.value}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.note}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
          >
            <Github className="h-4 w-4" />
            View GitHub Profile
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

export function ResumeSection({ data }) {
  return (
    <section id="resume" className="py-20 sm:py-24">
      <Container>
        <Reveal className="glass-card overflow-hidden rounded-[2.2rem] p-8 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Resume</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
                Built to support recruiters, applications, internships, freelance conversations, and client outreach.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Place your PDF at <span className="font-semibold text-white">public/resume/Digambar-Shukla-Resume.pdf</span> to activate the resume download button immediately.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <a href={data.resumeHref} download className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a href={data.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/8">
                <Github className="h-4 w-4" />
                View GitHub
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/8">
                <Linkedin className="h-4 w-4" />
                View LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function ContactSection({ data }) {
  const items = [
    { label: 'Email', value: data.email, href: `mailto:${data.email}`, icon: Mail },
    { label: 'Phone', value: data.phone, href: 'tel:+918470838677', icon: Phone },
    { label: 'GitHub', value: 'github.com/Digambar1234', href: data.github, icon: Github },
    { label: 'LinkedIn', value: 'linkedin.com/in/digambar-shukla-692679255', href: data.linkedin, icon: Linkedin },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something valuable together."
          description="Open to software roles, internships, freelance collaborations, and meaningful product conversations."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="glass-card rounded-[2rem] p-7 sm:p-8">
            <p className="max-w-xl text-base leading-8 text-slate-300">
              If you are hiring, collaborating, or exploring a project that values thoughtful engineering and strong growth mindset, I would be glad to connect.
            </p>
            <div className="mt-8 grid gap-4">
              {items.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center gap-4 rounded-[1.3rem] border border-white/10 bg-black/20 px-5 py-4 transition hover:border-white/20 hover:bg-black/30"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-sky-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                    <p className="mt-1 text-sm text-slate-100">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="glass-card rounded-[2rem] p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Contact Form UI</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">Professional inquiry form</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-white">
                <Send className="h-5 w-5" />
              </div>
            </div>
            <form
              className="mt-8 grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = `mailto:${data.email}`;
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="contact-input" type="text" placeholder="Your name" />
                <input className="contact-input" type="email" placeholder="Your email" />
              </div>
              <input className="contact-input" type="text" placeholder="Subject" />
              <textarea className="contact-input min-h-36 resize-y" placeholder="Tell me about the role, project, or collaboration..." />
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                Send Message
                <Send className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Footer({ data, navItems }) {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xl font-semibold tracking-[-0.04em] text-white">{data.name}</p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
            Premium personal portfolio focused on software engineering growth, backend systems, product thinking, and applied AI projects.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-500">Copyright 2026 Digambar Shukla. All rights reserved.</p>
        </div>
        <div className="flex flex-col gap-5 lg:items-end">
          <div className="flex flex-wrap gap-3">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-sm text-slate-400 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href={data.github} target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-slate-200 transition hover:border-white/20 hover:text-white">
              <Github className="h-4 w-4" />
            </a>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-slate-200 transition hover:border-white/20 hover:text-white">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={`mailto:${data.email}`} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-slate-200 transition hover:border-white/20 hover:text-white">
              <Mail className="h-4 w-4" />
            </a>
            <a href="#hero" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white text-slate-950 transition hover:-translate-y-0.5">
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
