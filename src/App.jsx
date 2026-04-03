import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ──────────────────────────────────────────────────────────────────
const NAV_LINKS = ["About", "Projects", "Skills", "Achievements", "Contact"];

const PROJECTS = [
  {
    id: "01",
    title: "GyanSetu",
    subtitle: "Collaborative Group Study Platform",
    stack: ["MERN Stack", "VideoSDK", "Socket.IO", "Azure"],
    desc: "A group-based study platform where users join or create public/private groups for collaborative learning with real-time chat, material sharing, and live video sessions.",
    bullets: [
      "Real-time messaging via Socket.IO with live video-based study sessions using VideoSDK",
      "Azure Cloud for scalable file storage and sharing across groups",
      "Public/private group system with seamless role-based access",
    ],
    link: "#",
    color: "#00C9A7",
  },
  {
    id: "02",
    title: "WorkerBuddy",
    subtitle: "On-Demand Worker Marketplace",
    stack: ["Next.js", "Node.js", "MongoDB", "Tailwind", "JWT"],
    desc: "A dual-role marketplace connecting users with skilled workers — featuring service booking, dynamic dashboards, and full booking lifecycle management.",
    bullets: [
      "Dual-role system: users search, filter by skill/pincode, book & review workers",
      "Workers manage per-day availability slots, respond to bookings, view feedback",
      "Booking status tracking (pending → accepted → completed) with payment state management",
    ],
    link: "#",
    color: "#5B6EE8",
  },
  {
    id: "03",
    title: "LiftGo",
    subtitle: "Peer-to-Peer Ride Sharing Platform",
    stack: ["Go", "PostgreSQL", "PostGIS", "Next.js", "Ola Maps"],
    desc: "A production-deployed ride-sharing platform with geo-matching, real-time driver tracking via WebSocket, and a 7-state booking lifecycle.",
    bullets: [
      "Go backend with PostGIS geo-matching and WebSocket real-time driver tracking",
      "7-state booking lifecycle with time and location guards",
      "Deployed on Render + Vercel + Neon PostgreSQL with custom domain",
    ],
    link: "#",
    color: "#F5A623",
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
    link: "https://graphxplorer-demo.vercel.app",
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
    items: ["React.js", "Next.js", "AngularJS", "HTML/CSS", "Tailwind CSS", "WebRTC", "WebSockets"],
  },
  {
    category: "Backend",
    icon: "◈",
    items: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO", "VideoSDK"],
  },
  {
    category: "Databases",
    icon: "◧",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "PostGIS"],
  },
  {
    category: "Tools & DevOps",
    icon: "◎",
    items: ["Git", "GitHub", "Docker", "Postman", "Azure", "Vercel", "Render"],
  },
  {
    category: "Soft Skills",
    icon: "◇",
    items: ["Debugging", "Problem Solving", "Team Collaboration", "Adaptability", "Time Management"],
  },
];

const ACHIEVEMENTS = [
  {
    platform: "LeetCode",
    accent: "#FFA116",
    icon: "LC",
    stats: [
      { label: "Rating", value: "1716" },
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
  { num: "8.06", label: "CGPA" },
  { num: "1716", label: "LeetCode Rating" },
];

const EDUCATION = [
  { degree: "B.Tech — Computer Engineering", org: "Dharmsinh Desai University", detail: "CPI: 8.06 · Jul 2022 – May 2026", loc: "Nadiad, Gujarat" },
  { degree: "XII — Science (GSEB)", org: "Satuababa School of Science", detail: "90.15% · May 2022", loc: "Palitana, Gujarat" },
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
          B.Tech Computer Engineering student at <strong>Dharmsinh Desai University</strong> (GPA 8.06).
          Currently interning at Inventyv Software. Passionate about building products that are fast, elegant, and scalable.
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
        <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
          View Project <span style={{ fontSize: "16px" }}>↗</span>
        </a>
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
      <SectionLabel number="04" label="Competitive Programming" />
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
        <SectionLabel number="04b" label="Education" />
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

      {/* Experience */}
      <div style={{ marginTop: "4rem" }}>
        <SectionLabel number="04c" label="Experience" />
        <div className={`experience-card fade-up ${inView ? "visible" : ""}`} style={{ transitionDelay: "0.8s" }}>
          <div className="experience-inner">
            <div>
              <div className="experience-label">CURRENT ROLE</div>
              <div className="experience-title font-display">Software Developer Intern</div>
              <div className="experience-company">Inventyv Software Pvt Ltd · Ahmedabad, Gujarat</div>
            </div>
            <div className="experience-date">Dec 2025 — Present</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="contact" className="section" style={{ paddingBottom: "5rem" }}>
      <SectionLabel number="05" label="Get in Touch" />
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

      {/* Projects */}
      <section id="projects" className="section">
        <SectionLabel number="02" label="Work" />
        <h2 className="section-title font-display">
          Featured<br /><span className="outline-text">Projects</span>
        </h2>
        <div>
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </section>

      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </>
  );
}
