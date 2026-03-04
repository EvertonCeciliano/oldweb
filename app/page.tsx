"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

/* ── PROJECTS ── */
const projects = [
  {
    title: "Weather App",
    brand: "Weather App",
    desc: "Modern and responsive web application for weather forecasting, inspired by Apple Weather. Application with city search, animated conditions and a sleek glass interface.",
    tags: ["REACT", "API", "CSS"],
    emoji: "🌤️",
    num: "01",
  },
  {
    title: "Furniro - Furniture E-commerce",
    brand: "Furniro",
    desc: "Modern and intuitive e-commerce for furniture and decoration, developed with React, TypeScript and Vite. Complete project with product catalog, cart and checkout.",
    tags: ["REACT", "TYPESCRIPT", "VITE"],
    emoji: "🪑",
    num: "02",
  },
  {
    title: "ceci. - Techwear E-commerce",
    brand: "ceci.",
    desc: "Fictional full stack techwear clothing project, focused on modern design and e-commerce functionality. Case study with Next.js, API routes and database.",
    tags: ["E-COMMERCE", "FULL STACK", "TECHWEAR"],
    emoji: "👕",
    num: "03",
  },
  {
    title: "Ana Julia Studio - Booking Website",
    brand: "Ana Julia Studio",
    desc: "Modern and responsive website for beauty services booking with administrative panel. Freelance project with booking system, calendar integration and admin dashboard.",
    tags: ["FREELANCE", "NEXT.JS", "BOOKING"],
    emoji: "💅",
    num: "04",
  },
  {
    title: "Natura Brasil",
    brand: "Natura",
    desc: "Real e-commerce project for Natura built with Next.js, TypeScript and Tailwind CSS. Project focused on accessibility, SEO optimization and clean code.",
    tags: ["NEXT.JS", "TYPESCRIPT", "TAILWIND"],
    emoji: "🌿",
    num: "05",
  },
];

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript / JavaScript", level: 92 },
  { name: "CSS / Tailwind", level: 88 },
  { name: "Node.js", level: 75 },
  { name: "Firebase / AWS", level: 70 },
  { name: "Figma / UI Design", level: 80 },
  { name: "Git / GitHub", level: 90 },
];

const services = [
  {
    icon: "🛒",
    title: "E-commerce with Next.js",
    desc: "Catalog, cart, checkout, integrations (Stripe/CMS/ERP) and admin panel.",
    tags: ["CATALOG", "CHECKOUT", "STRIPE", "ADMIN"],
  },
  {
    icon: "📊",
    title: "Portals & Dashboards",
    desc: "CRUDs, charts, RBAC, REST/GraphQL integrations, caching with React Query.",
    tags: ["CRUD", "RBAC", "REACT QUERY", "GRAPHQL"],
  },
  {
    icon: "⚡",
    title: "Performance, SEO & Accessibility",
    desc: "Core Web Vitals, bundle/image optimization, semantics and keyboard navigation.",
    tags: ["CORE WEB VITALS", "A11Y", "SEO", "LIGHTHOUSE"],
  },
];



export default function Home() {
  const [currentProject, setCurrentProject] = useState(0);
  const [visitors, setVisitors] = useState<string>("......");
  const active = projects[currentProject];

  useEffect(() => {
    fetch("/api/visitors")
      .then((r) => r.json())
      .then((data) => {
        const padded = String(data.count).padStart(6, "0");
        setVisitors(padded);
      })
      .catch(() => setVisitors("??????"));
  }, []);

  const next = () => setCurrentProject((p) => (p + 1) % projects.length);
  const prev = () => setCurrentProject((p) => (p - 1 + projects.length) % projects.length);

  return (
    <>
      {/* ===== TOP MARQUEE ===== */}
      <div className="marquee-bar">
        <span>
          ★ WELCOME TO EVERTON CECILIANO&apos;s HOMEPAGE ★ &nbsp;&nbsp;&nbsp;
          FRONT-END DEVELOPER &amp; WEB CRAFTSMAN &nbsp;&nbsp;&nbsp;
          ★ BEST VIEWED IN INTERNET EXPLORER 6.0 AT 800x600 RESOLUTION ★
          &nbsp;&nbsp;&nbsp; REACT · NEXT.JS · TYPESCRIPT · TAILWIND ★
          &nbsp;&nbsp;&nbsp; BOTUCATU, SP, BRASIL · EST. 2022 ★
          &nbsp;&nbsp;&nbsp; CLICK HERE TO SIGN MY GUESTBOOK!! ★
          &nbsp;&nbsp;&nbsp; ↓ SCROLL DOWN FOR MORE ↓ &nbsp;&nbsp;&nbsp;
        </span>
      </div>

      {/* ===== NAVBAR ===== */}
      <nav className="retro-nav">
        <div className="retro-nav-inner">
          <a href="#home" className="retro-nav-logo" aria-label="Home">
            [CECI.DEV]
          </a>
          <ul className="retro-nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="visitor-counter">
            VISITORS: {visitors}
          </div>
        </div>
      </nav>

      <div className="page-wrapper">

        {/* ===== HEADER BANNER ===== */}
        <header id="home" className="site-header">
          <div>
            <span className="spinning-star">✦</span>
            <span className="spinning-star" style={{ animationDelay: "0.5s" }}>★</span>
            <span className="spinning-star" style={{ animationDelay: "1s" }}>✦</span>
          </div>
          <h1 className="site-title">
            EVERTON CECILIANO
          </h1>
          <p className="site-subtitle">
            ★ FRONT-END DEVELOPER &amp; WEB ENGINEER ★
          </p>
          {/* GIF ROW no header */}
          <div className="gif-row" style={{ marginTop: "12px" }}>
            <span className="gif-item">
              <span className="gif-globe"><span className="gif-globe-circle" /></span>
              <span className="gif-label">www</span>
            </span>
            <span className="spinning-star" style={{ fontSize: "1.5rem" }}>✦</span>
            <span className="gif-item">
              <span className="gif-cd" />
              <span className="gif-label">mp3</span>
            </span>
            <span className="spinning-star" style={{ fontSize: "1.5rem" }}>★</span>
            <span className="gif-item">
              <span className="gif-worker">
                <span className="gif-worker-body">👷</span>
                <span className="gif-worker-shadow" />
              </span>
              <span className="gif-label">wip</span>
            </span>
            <span className="spinning-star" style={{ fontSize: "1.5rem" }}>✦</span>
            <span className="gif-item">
              <span className="gif-heart">♥</span>
              <span className="gif-label">love</span>
            </span>
          </div>
        </header>

        {/* GIF divider — gatos dançando no topo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", padding: "8px 0", background: "#000", borderTop: "2px solid #00ffff", borderBottom: "2px solid #ff00ff", overflowX: "auto" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cat-dance.gif" alt="cat dancing" style={{ height: "60px", imageRendering: "pixelated" }} />
          <span style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "#ffff00", letterSpacing: "3px", whiteSpace: "nowrap" }}>★ WELCOME TO MY PAGE ★</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/doge.gif" alt="doge" style={{ height: "60px", imageRendering: "pixelated" }} />
          <span style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "#00ffff", letterSpacing: "3px", whiteSpace: "nowrap" }}>FRONT-END DEV</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cat-dance.gif" alt="cat dancing" style={{ height: "60px", imageRendering: "pixelated", transform: "scaleX(-1)" }} />
        </div>

        <div className="retro-hr" />

        {/* ===== HERO / ABOUT ME ===== */}
        <section className="retro-section retro-window">
          <div className="win95">
            <div className="win95-title">
              <span>📄 index.html - Notepad</span>
              <div className="win95-buttons">
                <span className="win95-title-btn">_</span>
                <span className="win95-title-btn">□</span>
                <span className="win95-title-btn">✕</span>
              </div>
            </div>
            <div className="win95-body" style={{ background: "#000", color: "#c0c0c0" }}>
              <table className="hero-table">
                <tbody>
                  <tr>
                    <td className="hero-left retro-valign">
                      <p className="hero-role">
                        <span className="blink">&gt;</span> HEY, I&apos;M EVERTONN
                      </p>
                      <h2 className="hero-name">
                        FRONT-END<br />DEVELOPER
                      </h2>
                      <p className="hero-desc">
                        My mission is to turn complex ideas into simple, beautiful digital solutions.
                        Based in Botucatu, SP, Brazil. Available for freelance work.
                      </p>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
                        <a href="#services" className="btn-retro">[ MY SERVICES ]</a>
                        <a href="#portfolio" className="btn-retro">[ PORTFOLIO ↗ ]</a>
                      </div>
                      <div className="hero-stats">
                        <span className="stat-retro">⏱ 2+ YEARS EXP</span>
                        <span className="stat-retro">✓ 100% SATISFACTION</span>
                        <span className="stat-retro">☁ AWS CERTIFIED</span>
                      </div>
                      <div style={{ marginTop: "10px" }}>
                        <p className="typewriter">building the web since 2022_</p>
                      </div>
                    </td>
                    <td className="hero-right retro-valign">
                      <div className="hero-photo-frame">
                        <Image
                          src="/profile.png"
                          alt="Everton Ceciliano"
                          width={160}
                          height={160}
                          priority
                          style={{ display: "block", width: 160, height: 160, objectFit: "cover" }}
                        />
                      </div>
                      <div style={{ marginTop: "12px", textAlign: "center" }}>
                        <div style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: "0.9rem",
                          color: "#00ff00",
                          border: "1px solid #00ff00",
                          background: "#000",
                          padding: "4px 10px",
                          letterSpacing: "2px"
                        }}>
                          ● STATUS: ONLINE
                        </div>
                        <div style={{
                          marginTop: "6px",
                          fontFamily: "'VT323', monospace",
                          fontSize: "0.8rem",
                          color: "#808080",
                          letterSpacing: "1px"
                        }}>
                          LAST UPDATED: 2025
                        </div>
                        {/* GIF gato no teclado */}
                        <div style={{ marginTop: "10px" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/cat-keyboard.gif" alt="cat typing" style={{ width: "100%", maxWidth: "160px", border: "2px solid #00ffff", display: "block", margin: "0 auto" }} />
                          <span style={{ fontFamily: "'VT323', monospace", fontSize: "0.75rem", color: "#555", display: "block", textAlign: "center", letterSpacing: "1px", marginTop: "2px" }}>me coding rn</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="win95-statusbar">
              <span className="win95-statusbar-item">Ready</span>
              <span className="win95-statusbar-item">Local Intranet</span>
              <span className="win95-statusbar-item">evertonceciliano.htm</span>
            </div>
          </div>
        </section>

        {/* ===== UNDER CONSTRUCTION ===== */}
        <div className="under-construction">
          ⚠ THIS SECTION IS ALWAYS UNDER CONSTRUCTION ⚠
        </div>

        {/* rainbow hr */}
        <div className="retro-hr" style={{ margin: "12px 0" }} />

        {/* ===== PORTFOLIO ===== */}
        <section id="portfolio" className="retro-section">
          <div className="retro-window">
            <div className="win95">
              <div className="win95-title">
                <span>📁 My Projects - File Manager</span>
                <div className="win95-buttons">
                  <span className="win95-title-btn">_</span>
                  <span className="win95-title-btn">□</span>
                  <span className="win95-title-btn">✕</span>
                </div>
              </div>
              <div className="win95-body" style={{ background: "#000" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "8px" }}>
                  <tbody>
                    <tr>
                      <td style={{ textAlign: "center", paddingBottom: "8px" }}>
                        <span className="rainbow" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.7rem", letterSpacing: "2px" }}>
                          ★ FEATURED PROJECTS ★
                        </span>
                        {/* GIF NEW badge */}
                        <span style={{ marginLeft: "12px", verticalAlign: "middle" }}>
                          <span className="gif-new">
                            <span className="gif-new-star" />
                            <span className="gif-new-text">NEW!</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Project display */}
                <div className="portfolio-project">
                  <div className="project-title-bar">
                    <span className="project-icon">{active.emoji}</span>
                    <span>[{active.num}] {active.title.toUpperCase()}</span>
                    <span style={{ marginLeft: "auto", fontSize: "0.85rem", color: "#c0c0c0" }}>
                      {active.brand}
                    </span>
                  </div>
                  <div className="project-body">
                    <p className="project-desc">{active.desc}</p>
                    <div className="project-tags">
                      {active.tags.map((t) => (
                        <span key={t} className="project-tag">[{t}]</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Nav + Thumbnails */}
                <div className="project-nav">
                  <button className="btn-retro" onClick={prev}>◄ PREV</button>
                  <span style={{ fontFamily: "'VT323', monospace", color: "#c0c0c0", letterSpacing: "1px" }}>
                    {currentProject + 1} of {projects.length}
                  </span>
                  <button className="btn-retro" onClick={next}>NEXT ►</button>
                </div>

                {/* File table */}
                <table style={{ width: "100%", marginTop: "12px", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{ border: "1px solid #333", padding: "3px 6px", background: "#000080", color: "#00ffff", fontFamily: "'VT323', monospace", fontSize: "0.9rem", textAlign: "left" }}>Name</th>
                      <th style={{ border: "1px solid #333", padding: "3px 6px", background: "#000080", color: "#00ffff", fontFamily: "'VT323', monospace", fontSize: "0.9rem", textAlign: "left" }}>Type</th>
                      <th style={{ border: "1px solid #333", padding: "3px 6px", background: "#000080", color: "#00ffff", fontFamily: "'VT323', monospace", fontSize: "0.9rem", textAlign: "left" }}>Tags</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p, i) => (
                      <tr
                        key={i}
                        style={{ cursor: "pointer", background: i === currentProject ? "#003366" : "transparent" }}
                        onClick={() => setCurrentProject(i)}
                      >
                        <td style={{ border: "1px solid #333", padding: "3px 6px", fontFamily: "'VT323', monospace", fontSize: "0.9rem", color: i === currentProject ? "#ffff00" : "#00ffff" }}>
                          {p.emoji} {p.title}
                        </td>
                        <td style={{ border: "1px solid #333", padding: "3px 6px", fontFamily: "'VT323', monospace", fontSize: "0.85rem", color: "#c0c0c0" }}>
                          Web Project
                        </td>
                        <td style={{ border: "1px solid #333", padding: "3px 6px", fontFamily: "'VT323', monospace", fontSize: "0.85rem", color: "#00ff00" }}>
                          {p.tags.join(" · ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="win95-statusbar">
                <span className="win95-statusbar-item">{projects.length} object(s)</span>
                <span className="win95-statusbar-item">selected: {active.title}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="retro-hr" style={{ margin: "12px 0" }} />

        {/* GIF divider — gato no computador */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", padding: "6px", background: "#000", borderBottom: "2px solid #ffff00" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cat-computer.gif" alt="cat at computer" style={{ height: "55px" }} />
          <span style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: "#ffff00", letterSpacing: "2px" }}>★ MY PROJECTS ★</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cat-yes.gif" alt="cat yes" style={{ height: "55px", transform: "scaleX(-1)" }} />
        </div>

        {/* ===== ABOUT ===== */}
        <section id="about" className="retro-section">
          <div className="retro-window">
            <div className="win95">
              <div className="win95-title">
                <span>👨‍💻 About Me - README.txt</span>
                <div className="win95-buttons">
                  <span className="win95-title-btn">_</span>
                  <span className="win95-title-btn">□</span>
                  <span className="win95-title-btn">✕</span>
                </div>
              </div>
              <div className="win95-body" style={{ background: "#000" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <tbody>
                    <tr style={{ verticalAlign: "top" }}>
                      <td style={{ width: "60%", padding: "8px" }}>
                        <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: "#ffff00", letterSpacing: "2px", marginBottom: "8px" }}>
                          ★ GET TO KNOW ME ★
                        </p>
                        <ul className="about-list">
                          <li>
                            I&apos;m <strong style={{ color: "#00ffff" }}>Everton Ceciliano</strong>, a Front-end Engineer from{" "}
                            <strong style={{ color: "#00ffff" }}>Botucatu (SP), Brazil</strong>.
                          </li>
                          <li>
                            At <strong style={{ color: "#00ff00" }}>Compass UOL</strong> I trained and joined the team working on{" "}
                            <strong style={{ color: "#00ff00" }}>Natura Brasil</strong> online store.
                          </li>
                          <li>
                            Currently working as Front-end Engineer at <strong style={{ color: "#ff00ff" }}>Breis Tech</strong>, focusing on
                            performance, i18n, reusable components and team collaboration.
                          </li>
                          <li>
                            <strong style={{ color: "#ffff00" }}>AWS Cloud Practitioner (CLF-C02)</strong> certified.
                          </li>
                          <li>
                            Studying Systems Analysis and Development at <strong style={{ color: "#00ffff" }}>FATEC-Botucatu</strong>.
                          </li>
                          <li>
                            Stack: React, Next.js, TypeScript, Tailwind, React Query, Firebase, AWS.
                          </li>
                          <li>
                            Hobbies: ⚽ football, 🎵 music, ☕ coffee.
                          </li>
                        </ul>
                        <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <a href="#contact" className="btn-retro">[ CONTACT ME ]</a>
                          <a href="https://www.linkedin.com/in/evertonceciliano" target="_blank" rel="noopener noreferrer" className="btn-retro">
                            [ LINKEDIN ↗ ]
                          </a>
                        </div>
                      </td>
                      <td style={{ width: "40%", padding: "8px", verticalAlign: "top" }}>
                        <p style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "#ffff00", marginBottom: "6px", letterSpacing: "2px" }}>
                          ─── SKILL LEVELS ───
                        </p>
                        <table className="skills-table" style={{ width: "100%", marginBottom: "8px" }}>
                          <thead>
                            <tr>
                              <th>Skill</th>
                              <th>Level</th>
                              <th>Bar</th>
                            </tr>
                          </thead>
                          <tbody>
                            {skills.map((s) => (
                              <tr key={s.name}>
                                <td style={{ whiteSpace: "nowrap" }}>{s.name}</td>
                                <td style={{ textAlign: "center", color: "#ffff00" }}>{s.level}%</td>
                                <td>
                                  <div className="skill-bar-bg">
                                    <div
                                      className="skill-bar-fill"
                                      style={{ width: `${s.level}%` }}
                                    />
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div className="guestbook-note">
                          📖 Sign my guestbook!<br />
                          Tell me what you think of my page :)
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="win95-statusbar">
                <span className="win95-statusbar-item">about.txt</span>
                <span className="win95-statusbar-item">47 lines</span>
              </div>
            </div>
          </div>
        </section>

        <div className="retro-hr" style={{ margin: "12px 0" }} />

        {/* ===== SERVICES ===== */}
        <section id="services" className="retro-section">
          <div className="retro-window">
            <div className="win95">
              <div className="win95-title">
                <span>🚀 Services - What I Do</span>
                <div className="win95-buttons">
                  <span className="win95-title-btn">_</span>
                  <span className="win95-title-btn">□</span>
                  <span className="win95-title-btn">✕</span>
                </div>
              </div>
              <div className="win95-body" style={{ background: "#000" }}>
                <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: "#ffff00", letterSpacing: "2px", marginBottom: "12px", textAlign: "center" }}>
                  ═══ FRONTEND SOLUTIONS THAT DELIVER REAL RESULTS ═══
                </p>
                <p style={{ fontFamily: "'Courier Prime', monospace", fontSize: "0.82rem", color: "#c0c0c0", lineHeight: "1.5", marginBottom: "12px", textAlign: "center" }}>
                  I build digital experiences with React/Next.js and TypeScript,<br />
                  API-integrated and production-ready.
                </p>
                <ul className="services-list">
                  {services.map((s, i) => (
                    <li key={i} className="service-item">
                      <div className="service-item-title">
                        {s.icon} {s.title}
                      </div>
                      <div className="service-item-desc">{s.desc}</div>
                      <div className="service-tags">
                        {s.tags.map((t) => (
                          <span key={t} className="service-tag">[{t}]</span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="retro-hr" style={{ margin: "12px 0" }} />

        {/* ===== CONTACT ===== */}
        <section id="contact" className="retro-section">
          <div className="retro-window">
            <div className="win95">
              <div className="win95-title">
                <span>✉ Contact - Send a Message</span>
                <div className="win95-buttons">
                  <span className="win95-title-btn">_</span>
                  <span className="win95-title-btn">□</span>
                  <span className="win95-title-btn">✕</span>
                </div>
              </div>
              <div className="win95-body" style={{ background: "#000" }}>
                <div className="contact-box">
                  {/* GIF row acima do título */}
                  <div className="gif-row" style={{ marginBottom: "12px" }}>
                    <span className="gif-item">
                      <span className="gif-email" />
                      <span className="gif-label">email me!</span>
                    </span>
                    <span className="gif-arrow">▼</span>
                    <span className="gif-item">
                      <span className="gif-heart">♥</span>
                      <span className="gif-label">hire me!</span>
                    </span>
                    <span className="gif-arrow">▼</span>
                    <span className="gif-item">
                      <span className="gif-globe"><span className="gif-globe-circle" /></span>
                      <span className="gif-label">online</span>
                    </span>
                  </div>
                  <h2 className="contact-title blink">
                    LET&apos;S MAKE MAGIC HAPPEN!! ✨
                  </h2>
                  <p className="contact-desc">
                    From initial concept to final product, I strive for excellence in every project.<br />
                    Let&apos;s make something great together!
                    Hit me up and let&apos;s kick off your project now!!
                  </p>
                  <div>
                    <a
                      href="mailto:evertoncecilianosouza@gmail.com"
                      className="btn-retro-cyan btn-retro"
                      style={{ fontSize: "1.1rem", padding: "8px 24px", letterSpacing: "2px" }}
                    >
                      ✉ SEND EMAIL →
                    </a>
                  </div>
                  <div className="social-bar">
                    <a
                      href="https://www.linkedin.com/in/evertonceciliano"
                      target="_blank" rel="noopener noreferrer"
                      className="social-retro"
                    >
                      🔗 LinkedIn
                    </a>
                    <a
                      href="https://github.com/EvertonCeciliano"
                      target="_blank" rel="noopener noreferrer"
                      className="social-retro"
                    >
                      🐙 GitHub
                    </a>
                    <a
                      href="https://www.instagram.com/everton.ceciliano"
                      target="_blank" rel="noopener noreferrer"
                      className="social-retro"
                    >
                      📸 Instagram
                    </a>
                  </div>
                  <div style={{ marginTop: "16px", fontFamily: "'VT323', monospace", fontSize: "0.9rem", color: "#555", letterSpacing: "1px" }}>
                    [ evertoncecilianosouza@gmail.com ]
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="retro-footer">
          <div className="retro-hr" style={{ marginBottom: "12px" }} />
          {/* GIF row no footer */}
          <div className="gif-row" style={{ marginBottom: "10px" }}>
            <span className="gif-cd" />
            <span className="gif-heart">♥</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/cat-party.gif" alt="cat party" style={{ height: "50px" }} />
            <span className="gif-heart">♥</span>
            <span className="gif-globe"><span className="gif-globe-circle" /></span>
          </div>
          <p className="footer-text">
            <span className="blink">★</span>{" "}
            Proudly designed and coded by{" "}
            <a href="#about">Everton Ceciliano</a>
            {" "}<span className="blink">★</span>
          </p>
          <p className="footer-text" style={{ color: "#555", fontSize: "0.85rem", marginTop: "4px" }}>
            © 2024 All Rights Reserved · Botucatu, SP, Brazil
          </p>
          <div className="footer-badges">
            <span className="footer-badge">REACT ✓</span>
            <span className="footer-badge">NEXT.JS ✓</span>
            <span className="footer-badge">TYPESCRIPT ✓</span>
            <span className="footer-badge">AWS CERTIFIED ✓</span>
            <span className="footer-badge">NO COOKIES 🍪</span>
            <span className="footer-badge">HAND CODED ⌨</span>
            <span className="footer-badge">IE 6.0+ ✓</span>
          </div>
          <p className="footer-text" style={{ marginTop: "8px", fontSize: "0.8rem", color: "#444" }}>
            Best viewed at 800×600 resolution in Internet Explorer 6.0
          </p>
        </footer>

      </div>{/* end page-wrapper */}

      {/* Bottom marquee */}
      <div className="marquee-bar" style={{ borderColor: "#ff00ff" }}>
        <span style={{ color: "#ff00ff", animationDuration: "20s" }}>
          ✦ CLICK HERE TO DOWNLOAD WINAMP ✦ &nbsp;&nbsp;
          FREE MP3 DOWNLOADS ✦ &nbsp;&nbsp;
          YOU ARE VISITOR NUMBER 001337 ✦ &nbsp;&nbsp;
          THIS PAGE IS UNDER CONSTRUCTION ✦ &nbsp;&nbsp;
          SIGN MY GUESTBOOK ✦ &nbsp;&nbsp;
          POWERED BY GEOCITIES 2.0 ✦ &nbsp;&nbsp;
          ADD ME TO YOUR FAVORITES ✦ &nbsp;&nbsp;
          BEST SITE AWARD 1999 ✦ &nbsp;&nbsp;
        </span>
      </div>
    </>
  );
}
