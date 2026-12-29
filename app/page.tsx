"use client";

import { useState } from "react";
import InteractiveModel from "@/components/InteractiveModel";

const disciplines = [
  { number: "01", title: "Visual storytelling", detail: "Videography · Editing · Direction" },
  { number: "02", title: "Brand & graphic design", detail: "Identity · Campaigns · Art direction" },
  { number: "03", title: "Creative development", detail: "Web experiences · Digital products" },
  { number: "04", title: "3D & product visuals", detail: "Product visualisation · 3D exploration" },
  { number: "05", title: "Marketing & communication", detail: "Brand communication · Content strategy" },
  { number: "06", title: "Art & experimentation", detail: "Personal work · Illustration · Ideas" },
];

const projects = [
  {
    id: "swift",
    index: "01",
    category: "Digital experience",
    title: "Swift Supply",
    description: "A B2B branding studio concept exploring how businesses can preview and order custom-branded merchandise.",
    status: "Product concept · In development",
    className: "project-art project-art--swift",
    tags: ["Product design", "Web application", "3D preview"],
  },
  {
    id: "polihali",
    index: "02",
    category: "Film & storytelling",
    title: "Stories in motion",
    description: "Documentary and communication work exploring place, infrastructure and the people connected to it.",
    status: "Video work · Selected project",
    className: "project-art project-art--film",
    tags: ["Video production", "Editing", "Communication"],
  },
  {
    id: "identity",
    index: "03",
    category: "Brand identity",
    title: "Identity studies",
    description: "A selection of visual identity explorations, logo systems and promotional design.",
    status: "Graphic design · Selected studies",
    className: "project-art project-art--identity",
    tags: ["Visual identity", "Graphic design", "Art direction"],
  },
];

const filters = ["All work", "Digital", "Film", "Identity"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");

  const visibleProjects = projects.filter((project) => {
    if (activeFilter === "All work") return true;
    if (activeFilter === "Digital") return project.id === "swift";
    if (activeFilter === "Film") return project.id === "polihali";
    return project.id === "identity";
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Thabo Raliile home">
          TR<span className="wordmark-dot">.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grain" />
        <div className="hero-visual"><InteractiveModel /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> INDEPENDENT CREATIVE · MASERU, LESOTHO</p>
          <h1>Ideas made<br /><em>visible.</em></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I&apos;m Thabo Raliile — a multidisciplinary creative working across design, film and digital experiences.</p>
            <a className="circle-link" href="#work" aria-label="Explore selected work"><span>↓</span></a>
          </div>
        </div>
        <div className="hero-side-note">DESIGNING WHAT&apos;S NEXT <span>—</span> 2026</div>
        <div className="hero-index">01 / 06</div>
      </section>

      <div className="ticker" aria-label="Creative disciplines">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span className="ticker-group" key={index}>
              DESIGN <b>✳</b> STORYTELLING <b>✳</b> DIGITAL CRAFT <b>✳</b> VISUAL CULTURE <b>✳</b> IDEAS IN MOTION <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A FEW THINGS I&apos;VE BEEN MAKING</p>
            <h2>Selected <em>work.</em></h2>
          </div>
          <p className="section-aside">A growing collection of projects, experiments and visual ideas.</p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? "filter-chip filter-chip--active" : "filter-chip"}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className={project.className}>
                <span className="art-index">{project.index} / 03</span>
                {project.id === "swift" && <div className="swift-art"><span>SWIFT</span><strong>SUPPLY</strong><i>BRAND YOUR BUSINESS.</i></div>}
                {project.id === "polihali" && <div className="film-art"><span>FIELD NOTES / LESOTHO</span><strong>LAND.<br />PEOPLE.<br /><em>PROGRESS.</em></strong><small>A FILM STUDY</small></div>}
                {project.id === "identity" && <div className="identity-art"><span>FORM / FUNCTION</span><strong>MAKE<br /><i>YOUR</i><br />MARK.</strong><small>IDENTITY EXPLORATIONS</small></div>}
                <span className="art-category">{project.category}</span>
              </div>
              <div className="project-meta">
                <div className="project-title-row"><span className="project-number">{project.index}</span><h3>{project.title}</h3><span className="project-arrow">↗</span></div>
                <p>{project.description}</p>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <span className="project-status">{project.status}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="work-note">Project visuals above are typographic placeholders for the first build. They are not final project artwork. Original imagery and verified case-study details will replace them as the portfolio is curated.</p>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-label"><span className="status-dot" /> A LITTLE ABOUT HOW I WORK</div>
        <div className="manifesto-content">
          <h2>Curiosity is the<br />starting point.<br /><em>Making is the method.</em></h2>
          <div className="manifesto-detail">
            <p>I move between creative disciplines to turn ideas into clear, thoughtful experiences. Sometimes that means shaping a brand. Sometimes it means telling a story through film, building a digital tool or exploring a form in 3D.</p>
            <p>I care about the thinking behind the work as much as the final thing people see, use and remember.</p>
            <a className="text-link" href="#contact">A little more about me <span>↗</span></a>
          </div>
        </div>
        <div className="manifesto-ghost">THABO</div>
      </section>

      <section className="section capabilities-section" id="capabilities">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT I BRING TO THE TABLE</p>
            <h2>Different tools.<br /><em>One perspective.</em></h2>
          </div>
          <p className="section-aside">A flexible creative skill set for ambitious ideas and meaningful work.</p>
        </div>
        <div className="discipline-list">
          {disciplines.map((item) => (
            <div className="discipline-row" key={item.number}>
              <span className="discipline-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="discipline-plus">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline"><span>HAVE A PROJECT IN MIND?</span><span>OPEN TO OPPORTUNITIES · 2026</span></div>
        <h2>Let&apos;s make<br /><em>something matter.</em></h2>
        <a className="contact-email" href="mailto:thaborethabile@gmail.com">thaborethabile@gmail.com <span>↗</span></a>
        <div className="contact-bottom">
          <p>Available for full-time opportunities, collaborations and selected freelance projects.</p>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home">TR<span className="wordmark-dot">.</span></a>
        <span>© 2026 THABO RALIILE</span>
        <span>MADE WITH INTENTION IN LESOTHO</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
