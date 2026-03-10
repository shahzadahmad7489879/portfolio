
import Image from "next/image";
import Link from "next/link";

const skillGroups = [
  {
    title: "Frontend Core",
    skills: ["React", "Next.js", "TypeScript", "JavaScript (ESNext)"],
  },
  {
    title: "Styling + UI",
    skills: ["Tailwind CSS", "CSS Architecture", "Design Systems", "Framer Motion"],
  },
  {
    title: "Quality + Delivery",
    skills: ["Accessibility (WCAG)", "Performance Audits", "Jest + RTL", "CI/CD"],
  },
];

const projects = [
  {
    title: "CommerceFlow Dashboard",
    description:
      "A modular analytics dashboard for e-commerce teams with custom data visualizations, role-based views, and real-time KPI tracking.",
    impact: "Increased reporting speed by 42% and reduced support questions by 28%.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
  },
  {
    title: "EduPath Learning Platform",
    description:
      "A multi-tenant learning experience with course progress, search, and interactive lesson blocks optimized for mobile-first users.",
    impact: "Improved mobile completion rate by 33% with an accessibility score of 98.",
    stack: ["React", "Redux Toolkit", "Node API", "Playwright"],
  },
  {
    title: "Pulse Design System",
    description:
      "A reusable component library with strict tokens, theming, and documentation that aligned design and engineering workflows.",
    impact: "Cut feature delivery time by 30% across three product teams.",
    stack: ["Storybook", "TypeScript", "CSS Variables", "Figma Tokens"],
  },
];

const experience = [
  {
    period: "2024 - Present",
    role: "Senior Frontend Developer",
    company: "Digital Product Studio",
    summary:
      "Leading frontend architecture for client platforms, mentoring junior developers, and partnering with UX to ship scalable interfaces.",
  },
  {
    period: "2021 - 2024",
    role: "Frontend Developer",
    company: "SaaS Growth Company",
    summary:
      "Built and maintained user-facing features with a strong focus on performance, accessibility, and reusable component patterns.",
  },
  {
    period: "2019 - 2021",
    role: "UI Developer",
    company: "Creative Agency",
    summary:
      "Converted high-fidelity design systems into production-ready apps and collaborated closely with designers to improve UX consistency.",
  },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <main className="portfolio-app">
      <div className="background-mesh" />
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:px-10">
        <header className="fade-up rounded-full border border-[color:var(--line)] bg-[color:var(--panel)] px-6 py-3 backdrop-blur-sm">
          <nav className="flex items-center justify-between">
            <Link href="#top" className="font-heading text-lg font-bold tracking-tight text-[color:var(--text)]">
              Shahzad Ahmad
            </Link>
            <div className="hidden items-center gap-6 text-sm font-semibold text-[color:var(--muted)] md:flex">
              <Link href="#about" className="transition hover:text-[color:var(--text)]">
                About
              </Link>
              <Link href="#projects" className="transition hover:text-[color:var(--text)]">
                Projects
              </Link>
              <Link href="#experience" className="transition hover:text-[color:var(--text)]">
                Experience
              </Link>
              <Link href="#contact" className="transition hover:text-[color:var(--text)]">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        <section id="top" className="grid gap-10 pb-20 pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <p className="fade-up w-fit rounded-full border border-[color:var(--line)] bg-[color:var(--panel)] px-4 py-2 text-sm font-semibold text-[color:var(--accent)]">
              Frontend Developer
            </p>
            <div className="space-y-4">
              <h1 className="fade-up font-heading text-4xl font-bold leading-tight text-[color:var(--text)] md:text-6xl">
                Building high-quality web experiences that feel fast, clear, and human.
              </h1>
              <p className="fade-up max-w-2xl text-lg leading-relaxed text-[color:var(--muted)]">
                I specialize in React and Next.js, turning complex product requirements into intuitive interfaces with
                strong performance, accessibility, and clean component architecture.
              </p>
            </div>
            <div className="fade-up flex flex-wrap gap-4">
              <Link href="#projects" className="btn-primary">
                View Projects
              </Link>
              <Link href="#contact" className="btn-secondary">
                Book a Call
              </Link>
            </div>
            <div className="fade-up grid gap-4 sm:grid-cols-3">
              <article className="stat-card">
                <p className="font-heading text-3xl font-bold text-[color:var(--text)]">5+</p>
                <p className="text-sm text-[color:var(--muted)]">Years Frontend Experience</p>
              </article>
              <article className="stat-card">
                <p className="font-heading text-3xl font-bold text-[color:var(--text)]">40+</p>
                <p className="text-sm text-[color:var(--muted)]">Production Features Shipped</p>
              </article>
              <article className="stat-card">
                <p className="font-heading text-3xl font-bold text-[color:var(--text)]">95+</p>
                <p className="text-sm text-[color:var(--muted)]">Typical Lighthouse Score</p>
              </article>
            </div>
          </div>

          <aside className="fade-up rounded-3xl border border-[color:var(--line)] bg-[color:var(--panel)] p-5 shadow-[0_24px_70px_rgba(16,24,40,0.08)]">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/myimage.jpg"
                alt="Portrait of Shahzad Ahmad"
                width={640}
                height={640}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            <div className="mt-5 space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">
                Current Focus
              </p>
              <ul className="space-y-2 text-[color:var(--text)]">
                <li>Design system architecture</li>
                <li>Performance-first frontend delivery</li>
                <li>Accessible UI engineering</li>
              </ul>
            </div>
          </aside>
        </section>

        <section id="about" className="section-card">
          <h2 className="section-title">About Me</h2>
          <div className="grid gap-6 text-[color:var(--muted)] lg:grid-cols-2">
            <p>
              I am a frontend developer who enjoys transforming product ideas into polished web experiences. My work
              balances visual quality, performance, and maintainable code so teams can move quickly without sacrificing
              user experience.
            </p>
            <p>
              I collaborate closely with designers, product managers, and backend engineers to ship reliable interfaces
              that scale. I care deeply about accessibility, clean abstractions, and the details that make software
              feel professional.
            </p>
          </div>
        </section>

        <section className="section-card">
          <h2 className="section-title">Skills</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article key={group.title} className="rounded-2xl border border-[color:var(--line)] bg-white/80 p-5">
                <h3 className="font-heading text-xl font-semibold text-[color:var(--text)]">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-1 text-sm text-[color:var(--text)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-card">
          <h2 className="section-title">Featured Projects</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3 className="font-heading text-2xl font-semibold text-[color:var(--text)]">{project.title}</h3>
                <p className="mt-3 text-[color:var(--muted)]">{project.description}</p>
                <p className="mt-4 text-sm font-semibold text-[color:var(--accent-2)]">{project.impact}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[color:var(--line)] bg-[color:var(--bg-soft)] px-3 py-1 font-medium text-[color:var(--text)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-card">
          <h2 className="section-title">Experience</h2>
          <div className="space-y-5">
            {experience.map((item) => (
              <article key={item.role} className="timeline-item">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">
                  {item.period}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-[color:var(--text)]">
                  {item.role} · {item.company}
                </h3>
                <p className="mt-2 text-[color:var(--muted)]">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-card">
          <h2 className="section-title">Let&apos;s Build Something Great</h2>
          <p className="max-w-2xl text-[color:var(--muted)]">
            I am available for freelance and full-time frontend opportunities. If you want a developer who can deliver
            elegant interfaces with production quality, let&apos;s connect.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="mailto:hello@shahzadahmad.dev" className="btn-primary">
              hello@shahzadahmad.dev
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              LinkedIn
            </Link>
          </div>
        </section>

        <footer className="py-12 text-sm text-[color:var(--muted)]">
          <p>{year} Shahzad Ahmad. Crafted with React, Next.js, and Tailwind CSS.</p>
        </footer>
      </div>
    </main>
  );
}
