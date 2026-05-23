import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ──────────────────────────────────────────────────────────────────
const NAV_LINKS = ["About", "Experience", "Projects", "Skills", "Achievements", "Contact"];

const PROJECTS = [
  {
    id: "01",
    title: "LiftGo",
    subtitle: "Peer-to-Peer Ride Sharing Platform",
    stack: ["Go", "PostgreSQL", "PostGIS", "Next.js", "Ola Maps"],
    desc: "A production-deployed ride-sharing platform with geo-matching, real-time driver tracking via WebSocket, and a 7-state booking lifecycle.",
    bullets: [
      "Built partial-route ride sharing with dynamic fare splitting and smart search filtering already-booked segments",
      "Engineered WebSocket-based live driver tracking with Ola Maps and in-ride chat with idempotency guards",
      "Secured with JWT refresh tokens in HttpOnly cookies, Redis rate limiting, and push + email notifications",
      "Deployed on Render + Vercel + Neon PostgreSQL with a custom domain in production",
    ],
    live: "https://www.liftgo.tech/",
    github: [
      { label: "Backend", link: "https://github.com/PKR9759/LiftGo-api" },
      { label: "Frontend", link: "https://github.com/PKR9759/LiftGo-web" },
    ],
    color: "#F5A623",
  },
  {
    id: "02",
    title: "GyanSetu",
    subtitle: "Collaborative Group Study Platform",
    stack: ["MERN Stack", "VideoSDK", "Socket.IO", "Azure"],
    desc: "A group-based study platform where users join or create public/private groups for collaborative learning with real-time chat, material sharing, and live video sessions.",
    bullets: [
      "Real-time group study rooms via Socket.IO namespaces with live chat and Azure Blob-backed file sharing",
      "Integrated VideoSDK for live video sessions with room-based access control for collaborative learning",
      "RESTful Node.js/Express API with JWT auth, role-based group management, and MongoDB",
    ],
    live: null,
    github: "https://github.com/yugvithani/GyanSetu",
    color: "#00C9A7",
  },
  {
    id: "03",
    title: "WorkerBuddy",
    subtitle: "On-Demand Worker Marketplace",
    stack: ["Next.js", "Node.js", "MongoDB", "Tailwind", "JWT"],
    desc: "A dual-role marketplace connecting users with skilled workers — featuring service booking, dynamic dashboards, and full booking lifecycle management.",
    bullets: [
      "Dual-role marketplace (client + worker) with skill/pincode filtering and a 3-state booking lifecycle",
      "Dynamic dashboards for both roles with real-time status, payment state tracking, and review system",
      "JWT-based auth with role-based route protection and responsive Tailwind UI across all flows",
    ],
    live: "https://worker-buddy.vercel.app/",
    github: "https://github.com/PKR9759/WorkerBuddy",
    color: "#5B6EE8",
  },
  {
    id: "04",
    title: "GraphXplorer",
    subtitle: "Graph Algorithm Visualizer",
    stack: ["JavaScript", "SVG", "HTML/CSS"],
    desc: "Built during DU Hacks 2.0 — a web app that visually demonstrates graph algorithms like BFS and DFS through interactive SVG animations.",
    bullets: [
      "Pure JavaScript & SVG — zero dependencies, blazing fast",
      "Step-by-step BFS, DFS and pathfinding visualizations",
      "Won at DU Hacks 2.0 hackathon",
    ],
    live: "https://graph-xplorer-graph-visulization-tool.vercel.app/",
    github: "https://github.com/PKR9759/GraphXplorer-Graph-visulization-tool",
    color: "#E83E8C",
  },
];

const SKILLS = [
  {
    category: "Languages",
    icon: "⌨",
    items: ["JavaScript", "TypeScript", "Go", "Python", "Java", "C/C++", "SQL"],
  },
  {
    category: "Frontend",
    icon: "⬡",
    items: ["React.js", "Next.js", "AngularJS", "HTML/CSS", "Tailwind CSS", "WebRTC", "WebSockets", "TypeScript"],
  },
  {
    category: "Backend",
    icon: "◈",
    items: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO", "VideoSDK", "JWT"],
  },
  {
    category: "Databases",
    icon: "◧",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "PostGIS"],
  },
  {
    category: "CS Fundamentals",
    icon: "⚙",
    items: ["DSA", "OOP", "DBMS", "OS", "Computer Networks", "System Design"],
  },
  {
    category: "Tools & DevOps",
    icon: "◎",
    items: ["Git", "GitHub", "Docker", "Postman", "Azure", "Vercel", "Render"],
  },
  {
    category: "Key Skills",
    icon: "◇",
    items: ["Debugging", "Problem Solving", "Web Design", "Adaptability", "Time Management", "Team Collaboration"],
  },
];

const ACHIEVEMENTS = [
  {
    platform: "LeetCode",
    accent: "#FFA116",
    icon: "LC",
    stats: [
      { label: "Rating", value: "1755" },
      { label: "Streak", value: "380+ days" },
      { label: "Solved", value: "550+" },
      { label: "Contests", value: "25+" },
    ],
    highlight: "Global Rank 607 in Weekly Contest 495",
    link: "https://leetcode.com",
  },
  {
    platform: "CodeChef",
    accent: "#5B4638",
    accentBright: "#C88B3A",
    icon: "CC",
    stats: [
      { label: "Stars", value: "3★" },
      { label: "Rating", value: "1605" },
      { label: "Solved", value: "200+" },
      { label: "Contests", value: "42+" },
    ],
    highlight: "Global Rank 66 in Contest Starters 138",
    link: "https://codechef.com",
  },
  {
    platform: "GeeksforGeeks",
    accent: "#2F8D46",
    icon: "GG",
    stats: [
      { label: "Streak", value: "236+ days" },
      { label: "Solved", value: "300+" },
    ],
    highlight: "Consistent daily problem-solving discipline",
    link: "https://geeksforgeeks.org",
  },
  {
    platform: "CodeCraft 1.0",
    accent: "#00C9A7",
    icon: "🏆",
    stats: [],
    highlight: "Winner — Hosted by CSI, DDU & Coding Ninjas",
    link: "#",
    isAward: true,
  },
];

const STATS = [
  { num: "550+", label: "Problems Solved" },
  { num: "4", label: "Full-Stack Projects" },
  { num: "8.0", label: "CPI" },
  { num: "1755", label: "LeetCode Rating" },
];

const EDUCATION = [
  { degree: "B.Tech — Computer Engineering (Graduate)", org: "Dharmsinh Desai University", detail: "CPI: 8.0 · Jul 2022 – May 2026", loc: "Nadiad, Gujarat" },
  { degree: "XII — Science (GSEB)", org: "Satuababa School of Science", detail: "94% · May 2022", loc: "Palitana, Gujarat" },
];

const EXPERIENCE = [
  {
    title: "Software Developer Intern",
    company: "Inventyv Software Pvt Ltd",
    location: "Ahmedabad, Gujarat",
    date: "Dec 2025 — May 2026",
    bullets: [
      "Researched and proposed MessagePack + Protocol Buffers for binary serialization in the Enterprise Interaction Platform, reducing message payload size and improving real-time communication efficiency",
      "Developed frontend components for the Enterprise Interaction Platform - a Teams-like collaboration tool with real-time chat (WebSockets) and video communication (WebRTC)",
      "Researched on Service Worker, Shared Worker, IndexedDB, and WASM to evaluate offline capabilities and performance optimizations for the platform",
    ],
  },
];

const CONTACTS = [
  { label: "Email", value: "kuldiprparmar9759@gmail.com", href: "mailto:kuldiprparmar9759@gmail.com" },
  { label: "LinkedIn", value: "kuldip-r-parmar", href: "https://www.linkedin.com/in/kuldip-r-parmar-6b9469247" },
  { label: "GitHub", value: "pkr9759", href: "https://github.com/pkr9759" },
  { label: "Phone", value: "+91 8200470402", href: "tel:+918200470402" },
];

// ─── HOOKS ─────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useTypewriter(text, speed = 60, start = true) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!start) return;
    setDisplayed("");
    let i = 0;
    const t = setInterval(() => {
      setDisplayed(text.slice(0, ++i));
      if (i >= text.length) clearInterval(t);
    }, speed);
    return () => clearInterval(t);
  }, [text, speed, start]);
  return displayed;
}

// ─── COMPONENTS ────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <span className="navbar-logo">kuldip.dev</span>

        <div className="navbar-links">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="navbar-link">{l}</a>
          ))}
          <a href="/kuldip_resume.pdf" target="_blank" rel="noreferrer" className="navbar-btn resume">Resume</a>
          <a href="https://www.linkedin.com/in/kuldip-r-parmar-6b9469247" target="_blank" rel="noreferrer" className="navbar-btn hire">Hire Me</a>
        </div>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} className="navbar-link" onClick={closeMenu}>{l}</a>
        ))}
        <a href="/kuldip_resume.pdf" target="_blank" rel="noreferrer" className="navbar-btn resume" onClick={closeMenu}>Resume</a>
        <a href="https://www.linkedin.com/in/kuldip-r-parmar-6b9469247" target="_blank" rel="noreferrer" className="navbar-btn hire" onClick={closeMenu}>Hire Me</a>
      </div>
    </>
  );
}

function HeroSection() {
  const typed = useTypewriter("Software Developer", 70, true);
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 200); }, []);

  const d = (delay) => ({ transitionDelay: `${delay}s` });

  return (
    <section id="about" className="hero">
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />
      <div className="hero-grid" />

      <div className="hero-inner">
        {/* Eyebrow */}
        <div className={`hero-eyebrow fade-up ${show ? "visible" : ""}`} style={d(0.1)}>
          <div className="hero-eyebrow-line" />
          <span className="hero-eyebrow-text">Available for opportunities</span>
          <div className="hero-eyebrow-dot" />
        </div>

        {/* Name */}
        <h1 className={`hero-name font-display fade-up ${show ? "visible" : ""}`} style={d(0.2)}>
          Kuldip<br />
          <span className="hero-name-outline">Parmar</span>
        </h1>

        {/* Typewriter role */}
        <div className={`hero-typewriter fade-up ${show ? "visible" : ""}`} style={d(0.5)}>
          {typed}<span className="hero-cursor">_</span>
        </div>

        {/* Bio */}
        <p className={`hero-bio fade-up ${show ? "visible" : ""}`} style={d(0.6)}>
          B.Tech Computer Engineering Graduate from <strong>Dharmsinh Desai University</strong> (CPI 8.0).
          Recently completed internship at Inventyv Software. Currently <strong>open to work</strong> and passionate about building products that are fast, elegant, and scalable.
        </p>

        {/* CTAs */}
        <div className={`hero-ctas fade-up ${show ? "visible" : ""}`} style={d(0.75)}>
          <a href="#projects" className="cta-btn primary">View Projects →</a>
          <a href="/kuldip_resume.pdf" target="_blank" rel="noreferrer" className="cta-btn secondary">Resume 📄</a>
          <a href="https://github.com/pkr9759" target="_blank" rel="noreferrer" className="cta-btn secondary">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/kuldip-r-parmar-6b9469247" target="_blank" rel="noreferrer" className="cta-btn secondary">LinkedIn ↗</a>
        </div>

        {/* Quick stats */}
        <div className={`hero-stats fade-up ${show ? "visible" : ""}`} style={d(1)}>
          {STATS.map((s, i) => (
            <div key={i} className="hero-stat">
              <div className="hero-stat-num font-display">{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ number, label }) {
  return (
    <div className="section-label">
      <span className="section-label-num">{number}</span>
      <div className="section-label-line" />
      <span className="section-label-text">{label}</span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`project-card fade-up ${inView ? "visible" : ""}`}
      style={{
        "--accent": project.color,
        "--accent-55": project.color + "55",
        transitionDelay: `${index * 0.1}s`,
      }}
    >
      {/* Left — info */}
      <div className="project-card-left">
        <div className="project-header">
          <span className="project-id font-mono">{project.id}</span>
          <h3 className="project-title font-display">{project.title}</h3>
        </div>
        <p className="project-subtitle" style={{ color: project.color }}>{project.subtitle}</p>
        <p className="project-desc">{project.desc}</p>
        <div className="project-stack">
          {project.stack.map(t => (
            <span key={t} className="project-tag">{t}</span>
          ))}
        </div>
      </div>

      {/* Right — bullets + link */}
      <div className="project-card-right">
        <ul className="project-bullets">
          {project.bullets.map((b, i) => (
            <li key={i} className="project-bullet">
              <div className="project-bullet-dot" style={{ background: project.color }} />
              <span className="project-bullet-text">{b}</span>
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="project-link" style={{ marginTop: 0 }}>
              Live Demo <span style={{ fontSize: "16px" }}>↗</span>
            </a>
          )}
          {project.github && (
            Array.isArray(project.github) ? (
              project.github.map((g, idx) => (
                <a key={idx} href={g.link} target="_blank" rel="noreferrer" className="project-link" style={{ marginTop: 0 }}>
                  {g.label} <span style={{ fontSize: "16px" }}>↗</span>
                </a>
              ))
            ) : (
              <a href={project.github} target="_blank" rel="noreferrer" className="project-link" style={{ marginTop: 0 }}>
                GitHub <span style={{ fontSize: "16px" }}>↗</span>
              </a>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function SkillsSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="skills" className="section">
      <SectionLabel number="03" label="Tech Stack" />
      <h2 className="section-title font-display">
        Skills &<br /><span className="outline-text">Technologies</span>
      </h2>
      <div ref={ref} className="skills-grid">
        {SKILLS.map((group, i) => (
          <div
            key={group.category}
            className={`skill-group fade-up ${inView ? "visible" : ""}`}
            style={{ transitionDelay: `${i * 0.07}s` }}
          >
            <div className="skill-header">
              <span className="skill-icon">{group.icon}</span>
              <span className="skill-category">{group.category}</span>
            </div>
            <div className="skill-items">
              {group.items.map(item => (
                <span key={item} className="skill-item">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AchievementCard({ achievement: a, index, inView }) {
  const accent = a.accentBright || a.accent;
  return (
    <div
      className={`achievement-card fade-up ${inView ? "visible" : ""}`}
      style={{
        "--accent": accent,
        "--accent-40": accent + "40",
        "--accent-06": accent + "0F",
        transitionDelay: `${index * 0.1}s`,
      }}
    >
      <div>
        <div
          className="achievement-icon"
          style={{
            background: `${accent}20`,
            fontSize: a.isAward ? "20px" : "11px",
            color: accent,
          }}
        >
          {a.icon}
        </div>
        <div className="achievement-platform font-display">{a.platform}</div>
      </div>
      {a.stats.length > 0 && (
        <div
          className="achievement-stats"
          style={{ gridTemplateColumns: `repeat(${a.stats.length}, 1fr)` }}
        >
          {a.stats.map(s => (
            <div key={s.label}>
              <div className="achievement-stat-value font-display" style={{ color: accent }}>{s.value}</div>
              <div className="achievement-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}
      <div className="achievement-highlight">↳ {a.highlight}</div>
    </div>
  );
}

function AchievementsSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="achievements" className="section">
      <SectionLabel number="05" label="Competitive Programming" />
      <h2 className="section-title font-display">
        Achievements &<br /><span className="outline-text">Rankings</span>
      </h2>

      <div ref={ref} className="achievements-grid">
        {ACHIEVEMENTS.map((a, i) => (
          <AchievementCard key={a.platform} achievement={a} index={i} inView={inView} />
        ))}
      </div>

      {/* Education */}
      <div style={{ marginTop: "5rem" }}>
        <SectionLabel number="05b" label="Education" />
        <div className="education-grid">
          {EDUCATION.map((e, i) => (
            <div
              key={i}
              className={`education-card fade-up ${inView ? "visible" : ""}`}
              style={{ transitionDelay: `${0.5 + i * 0.1}s` }}
            >
              <div className="education-loc">{e.loc}</div>
              <div className="education-degree font-display">{e.degree}</div>
              <div className="education-org">{e.org}</div>
              <div className="education-detail">{e.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="experience" className="section">
      <SectionLabel number="02" label="Experience" />
      <h2 className="section-title font-display">
        Work<br /><span className="outline-text">Experience</span>
      </h2>
      <div ref={ref}>
        {EXPERIENCE.map((exp, i) => (
          <div key={i} className={`experience-card fade-up ${inView ? "visible" : ""}`} style={{ transitionDelay: `${0.1 * i}s`, marginBottom: "2rem" }}>
            <div className="experience-inner">
              <div style={{ width: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <div className="experience-label">COMPLETED INTERNSHIP</div>
                    <div className="experience-title font-display">{exp.title}</div>
                    <div className="experience-company">{exp.company} · {exp.location}</div>
                  </div>
                  <div className="experience-date">{exp.date}</div>
                </div>
                
                <ul className="project-bullets" style={{ marginTop: "1.5rem", padding: 0 }}>
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="project-bullet" style={{ marginBottom: "0.5rem" }}>
                        <div className="project-bullet-dot" style={{ background: "#00C9A7" }} />
                        <span className="project-bullet-text" style={{ fontSize: "0.95rem", opacity: 0.85 }}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="contact" className="section" style={{ paddingBottom: "5rem" }}>
      <SectionLabel number="06" label="Get in Touch" />
      <div ref={ref} className={`fade-up ${inView ? "visible" : ""}`}>
        <h2 className="contact-title font-display">
          Let&apos;s build<br />
          <span className="outline-text">something</span><br />
          <span className="contact-accent">great.</span>
        </h2>

        <div className="contact-links">
          {CONTACTS.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card-label">{c.label}</div>
              <div className="contact-card-value">{c.value}</div>
            </a>
          ))}
        </div>

        <div className="footer">
          <span className="footer-text">© 2025 Kuldip Parmar · Built with React</span>
          <span className="footer-location">Ahmedabad, India 🇮🇳</span>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Navbar />

      <div style={{ maxWidth: "1100px", margin: "0 auto", paddingTop: "64px" }}>
        <HeroSection />
      </div>

      <ExperienceSection />

      {/* Projects */}
      <section id="projects" className="section">
        <SectionLabel number="03" label="Work" />
        <h2 className="section-title font-display">
          Featured<br /><span className="outline-text">Projects</span>
        </h2>
        <div>
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>

        <div style={{ marginTop: "4rem", textAlign: "center" }}>
          <a
            href="https://github.com/PKR9759"
            target="_blank"
            rel="noreferrer"
            className="cta-btn secondary"
            style={{ textTransform: "none", fontSize: "14px", padding: "12px 24px" }}
          >
            Explore more projects on GitHub ↗
          </a>
        </div>
      </section>

      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </>
  );
}
