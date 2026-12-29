"use client";

import { useState } from "react";
import InteractiveModel from "@/components/InteractiveModel";

const disciplines = [
  { number: "01", title: "Photography", detail: "People · Places · Products · Events" },
  { number: "02", title: "Videography & film", detail: "Interviews · Documentaries · Promotional stories" },
  { number: "03", title: "Editing & post-production", detail: "Visual sequencing · Sound · Finishing" },
  { number: "04", title: "Graphic & brand design", detail: "Visual identity · Layout · Campaign materials" },
  { number: "05", title: "Marketing communication", detail: "Content planning · Clear messaging · Brand consistency" },
  { number: "06", title: "Digital experiences", detail: "Web design · Interactive ideas · 3D exploration" },
];

const projects = [
  {
    id: "swift",
    index: "01",
    category: "Brand & digital experience",
    title: "Swift Supply",
    description: "A live B2B branding studio where businesses can preview custom merchandise, personalise a ceramic mug in 3D, and request bulk quotes. The experience brings product customisation and brand presentation together.",
    status: "Live website · Product experience in development",
    className: "project-art project-art--swift",
    tags: ["Brand thinking", "Digital experience", "Product visualisation"],
  },
  {
    id: "swift-marketplace",
    index: "02",
    category: "E-commerce · Web application",
    title: "Swift Marketplace",
    description: "A Lesotho-focused online marketplace concept bringing independent sellers, product discovery and shopping into one digital experience.",
    status: "Development website · Open live preview",
    className: "project-art project-art--web",
    previewUrl: "https://swift-dev-3d3ae.web.app/",
    previewTitle: "Swift Marketplace development homepage",
    tags: ["Web application", "E-commerce", "Digital product"],
  },
  {
    id: "wix-portfolio",
    index: "03",
    category: "Personal website · Brand experience",
    title: "Thabo Raliile — Creative & Brand Portfolio",
    description: "An earlier personal portfolio presenting brand identity work, promotional design and creative projects.",
    status: "Published website · Earlier portfolio",
    className: "project-art project-art--web",
    previewUrl: "https://thaborethabile.wixsite.com/website",
    previewTitle: "Thabo Raliile Wix portfolio homepage",
    tags: ["Website design", "Personal branding", "Portfolio"],
  },
  {
    id: "polihali",
    index: "04",
    category: "Documentary film · Infrastructure in Lesotho",
    title: "The Light That Mends the Canyon",
    description: "A film created for Sinohydro, where I currently work, showcasing the company's contribution to Lesotho through the Metolong Dam, Polihali Dam and the A2 Main South 1 road connecting Maseru and Mafeteng.",
    status: "Latest work · Video feature",
    className: "project-art project-art--film",
    videoUrl: "/videos/Adobe%20Express%20-%20Adobe%20Express%20-%20The%20Light%20That%20Mends%20the%20Canyon-English%20version%20(1).mp4",
    tags: ["Videography", "Documentary storytelling", "Sinohydro", "Lesotho"],
  },
  {
    id: "maluti",
    index: "05",
    category: "Promotional film · Agriculture & trade",
    title: "Maluti Wool & Mohair",
    description: "A promotional film celebrating the people and trade behind Lesotho’s wool and mohair industry. Based in Masianokeng, Maseru, Maluti Wool & Mohair Centre connects local farmers with the wool and mohair market, helping bring their natural fibres into the wider trading chain. The story centres the farmers, their work and the value of an industry rooted in Lesotho’s highlands.",
    status: "Promotional film · Maluti Wool & Mohair Centre",
    className: "project-art project-art--film",
    videoUrl: "/videos/Adobe%20Express%20-%20MW%26MH%20full%20video%20render%202.mp4",
    tags: ["Promotional video", "Agriculture", "Wool & mohair", "Lesotho"],
  },
  {
    id: "identity",
    index: "03",
    category: "Graphic & visual identity",
    title: "Identity studies",
    description: "A collection in progress exploring visual identity, typography and promotional design through selected creative studies.",
    status: "Selected studies · Media to be added",
    className: "project-art project-art--identity",
    tags: ["Graphic design", "Typography", "Visual systems"],
  },
];

const filters = ["All work", "Brand & digital", "Film", "Design"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");

  const visibleProjects = projects.filter((project) => {
    if (activeFilter === "All work") return true;
    if (activeFilter === "Brand & digital") return ["swift", "swift-marketplace", "wix-portfolio"].includes(project.id);
    if (activeFilter === "Film") return ["polihali", "maluti"].includes(project.id);
    return project.id === "identity";
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark brand-logo" href="#home" onClick={closeMenu} aria-label="Thabo Raliile home">
          <img src="/images/Designs-by-T-H-A-B-O-gif.gif" alt="Designs by T-H-A-B-O" />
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
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>Approach</a>
          <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grain" />
        <div className="hero-visual"><InteractiveModel /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> CREATIVE PORTFOLIO · MASERU, LESOTHO</p>
          <h1>Ideas made<br /><em>visible.</em></h1>
          <div className="hero-bottom">
            <div className="hero-intro-wrap">
              <p className="hero-intro">I’m Thabo Raliile. I create visual content and digital experiences that help people understand, connect with and remember ideas.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore my work <span>↓</span></a>
                <a className="button button-quiet" href="#contact">Let’s talk <span>↗</span></a>
              </div>
            </div>
            <a className="circle-link" href="#work" aria-label="Explore selected work"><span>↓</span></a>
          </div>
        </div>
        <div className="hero-side-note">STORY · DESIGN · COMMUNICATION <span>—</span> 2026</div>
        <div className="hero-index">01 / 06</div>
      </section>

      <div className="ticker" aria-label="Creative disciplines">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span className="ticker-group" key={index}>
              PHOTOGRAPHY <b>✳</b> FILM <b>✳</b> DESIGN <b>✳</b> STORYTELLING <b>✳</b> COMMUNICATION <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED PROJECTS & CREATIVE EXPLORATIONS</p>
            <h2>Work that tells<br /><em>a story.</em></h2>
          </div>
          <p className="section-aside">A developing portfolio across visual storytelling, brand communication and digital creativity.</p>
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
                <span className="art-index">{project.index} / {project.id === "swift" || project.id === "swift-marketplace" || project.id === "wix-portfolio" ? "05" : "03"}</span>
                {project.id === "swift" && (
                  <div className="swift-live-preview">
                    <iframe src="https://swift-supply.vercel.app/" title="Live preview of the Swift Supply homepage" loading="lazy" tabIndex={-1} aria-hidden="true" />
                    <a className="swift-preview-link" href="https://swift-supply.vercel.app/" target="_blank" rel="noreferrer">VIEW LIVE WEBSITE <span>↗</span></a>
                  </div>
                )}
                {project.previewUrl && (
                  <div className="swift-live-preview">
                    <iframe src={project.previewUrl} title={project.previewTitle} loading="lazy" tabIndex={-1} aria-hidden="true" />
                    <a className="swift-preview-link" href={project.previewUrl} target="_blank" rel="noreferrer">OPEN WEBSITE <span>↗</span></a>
                  </div>
                )}
                {(project.id === "polihali" || project.id === "maluti") && project.videoUrl && (
                  <div className="film-video-wrap">
                    <video controls playsInline preload="metadata" aria-label={project.title}>
                      <source src={project.videoUrl} type="video/mp4" />
                      Your browser does not support HTML video.
                    </video>
                    <span className="film-video-label">{project.id === "maluti" ? "MALUTI WOOL & MOHAIR · LESOTHO" : "SINOHYDRO · LESOTHO"}</span>
                  </div>
                )}
                {project.id === "identity" && <div className="identity-art"><span>FORM / FUNCTION</span><strong>MAKE<br /><i>YOUR</i><br />MARK.</strong><small>IDENTITY EXPLORATIONS</small></div>}
                <span className="art-category">{project.category}</span>
              </div>
              <div className="project-meta">
                <div className="project-title-row"><span className="project-number">{project.index}</span><h3>{project.title}</h3><span className="project-arrow">↗</span></div>
                <p>{project.description}</p>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <span className="project-status">{project.status}</span>
                {project.id === "swift" && <a className="project-live-link" href="https://swift-supply.vercel.app/" target="_blank" rel="noreferrer">Visit Swift Supply <span>↗</span></a>}
              </div>
            </article>
          ))}
        </div>
        <p className="work-note">This is the portfolio structure. Project artwork, photography, video and detailed case studies will be added in the next content-curation stage. Concept work and work in progress will be clearly identified.</p>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-label"><span className="status-dot" /> THE THINKING BEHIND THE WORK</div>
        <div className="manifesto-content">
          <h2>Creative work<br />is more than<br /><em>what you see.</em></h2>
          <div className="manifesto-detail">
            <p>Good communication starts with understanding the message, the audience and the purpose. I approach each project by looking for the clearest and most engaging way to bring those pieces together.</p>
            <p>That might mean capturing a real moment, shaping a story through film, building a visual identity or creating a digital experience. The aim is always to make the message meaningful and easy to connect with.</p>
            <a className="text-link" href="#capabilities">Explore my creative approach <span>↘</span></a>
          </div>
        </div>
        <div className="manifesto-ghost">THABO</div>
      </section>

      <section className="section capabilities-section" id="capabilities">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CREATIVE & COMMUNICATION PRACTICE</p>
            <h2>One message.<br /><em>Many ways to tell it.</em></h2>
          </div>
          <p className="section-aside">A cross-disciplinary approach to helping organisations communicate clearly and connect with people.</p>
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
        <div className="contact-topline"><span>LET’S CREATE SOMETHING MEANINGFUL</span><span>MASERU, LESOTHO · 2026</span></div>
        <h2>Have a story<br /><em>worth sharing?</em></h2>
        <p className="contact-lead">I’m open to conversations about marketing and communication opportunities, creative collaborations and selected freelance projects.</p>
        <a className="contact-email" href="mailto:thaborethabile@gmail.com">thaborethabile@gmail.com <span>↗</span></a>
        <div className="contact-bottom">
          <p>For opportunities, project enquiries or a conversation about creative work, get in touch.</p>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark brand-logo" href="#home" aria-label="Thabo Raliile home"><img src="/images/Designs-by-T-H-A-B-O-gif.gif" alt="Designs by T-H-A-B-O" /></a>
        <span>© 2026 THABO RALIILE</span>
        <span>CREATIVE PORTFOLIO · LESOTHO</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
