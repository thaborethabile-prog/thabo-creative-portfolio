"use client";

import { useState } from "react";
import InteractiveModel from "@/components/InteractiveModel";

const disciplines = [
  { number: "01", title: "Videography & animation", detail: "Filming · Editing · Motion and animated storytelling" },
  { number: "02", title: "3D art & visualisation", detail: "3D modelling · Digital characters · Visual presentation" },
  { number: "03", title: "UX/UI design", detail: "User experience · Interface design · Digital product thinking" },
  { number: "04", title: "Graphic & layout design", detail: "Visual identity · Typography · Editorial and promotional layouts" },
  { number: "05", title: "Marketing & communication", detail: "Brand messaging · Content · Audience-focused communication" },
  { number: "06", title: "Photography & post-production", detail: "Image capture · Editing · Audio and finishing" },
];

const projects = [
  {
    id: "polihali",
    index: "01",
    category: "Corporate documentary · Infrastructure in Lesotho",
    title: "The Light That Mends the Canyon",
    description: "A corporate documentary for Sinohydro, showcasing its contribution to Lesotho through the Metolong Dam, Polihali Dam and the A2 Main South 1 road connecting Maseru and Mafeteng.",
    role: "Shot the footage, edited the film, and created the audio, voiceover and soundtrack.",
    status: "Featured film · Sinohydro",
    className: "project-art project-art--film",
    videoUrl: "/videos/Adobe%20Express%20-%20Adobe%20Express%20-%20The%20Light%20That%20Mends%20the%20Canyon-English%20version%20(1).mp4",
    tags: ["Videography", "Video editing", "Audio production", "Voiceover", "Sinohydro"],
  },
  {
    id: "maluti",
    index: "02",
    category: "Promotional film · Agriculture & trade",
    title: "Maluti Wool & Mohair",
    description: "A promotional film for Maluti Wool & Mohair Centre, based in Masianokeng, Maseru. The story celebrates Lesotho’s wool and mohair industry and the company’s role in helping local farmers trade their natural fibres.",
    role: "Shot the footage, edited the film, and created the audio, voiceover and soundtrack.",
    status: "Promotional film · Maluti Wool & Mohair Centre",
    className: "project-art project-art--film",
    videoUrl: "/videos/Adobe%20Express%20-%20MW%26MH%20full%20video%20render%202.mp4",
    tags: ["Promotional video", "Videography", "Editing", "Audio production", "Lesotho"],
  },
  {
    id: "moscet",
    index: "03",
    category: "Animated advert · Renewable energy",
    title: "Moscet Renewable Energy",
    description: "A short animated advertisement promoting solar geysers for Moscet Renewable Energy.",
    role: "Created the clip, animated the advert and designed the sound.",
    status: "Animated advertisement · Moscet Renewable Energy",
    className: "project-art project-art--film",
    videoUrl: "/videos/Moscet%20Solar%20Geyser%20Advert%202.mp4",
    tags: ["2D animation", "Motion design", "Sound design", "Advertising", "Renewable energy"],
  },
  {
    id: "fashion-ad",
    index: "04",
    category: "Self-promotion · Fashion advert",
    title: "Creative Services — Fashion Advert",
    description: "A self-promotional advert for my creative services, using stock footage to build a fashion-led visual presentation.",
    role: "Edited the video and composed the instrumental soundtrack.",
    status: "Self-promotional advert · Video editing & music",
    className: "project-art project-art--film",
    videoUrl: "/videos/fashion%20ad_x264.mp4",
    tags: ["Video editing", "Music composition", "Soundtrack", "Advertising", "Stock footage"],
  },
  {
    id: "food-ad",
    index: "05",
    category: "Self-promotion · Food & hospitality advert",
    title: "Creative Services — Food Business Advert",
    description: "A self-promotional advert for my creative services, using stock footage to speak to food businesses and the food industry.",
    role: "Edited the video and composed the instrumental soundtrack.",
    status: "Self-promotional advert · Food business audience",
    className: "project-art project-art--film",
    videoUrl: "/videos/my%20first%20ad.mp4",
    tags: ["Video editing", "Music composition", "Soundtrack", "Food businesses", "Stock footage"],
  },
  {
    id: "sunjv-polihali",
    index: "06",
    category: "Corporate film · Infrastructure in Lesotho",
    title: "Polihali Dam — S.U.N J.V.",
    description: "A film produced for S.U.N J.V. showcasing the Polihali Dam project and presenting it to both Chinese and Basotho audiences.",
    role: "Shot the footage, edited the video and created the sound design.",
    status: "Corporate film · S.U.N J.V. Polihali Dam",
    className: "project-art project-art--film",
    videoUrl: "/videos/SUNJV%20Polihali%20dam_final%20render%20(1).mp4",
    tags: ["Videography", "Video editing", "Sound design", "Corporate film", "Polihali Dam"],
  },
  {
    id: "swift",
    index: "07",
    category: "Brand & digital experience",
    title: "Swift Supply",
    description: "A B2B branding studio concept where businesses can preview custom merchandise, personalise a ceramic mug in 3D and request bulk quotes. It brings product customisation and brand presentation into one digital experience.",
    role: "UX/UI design and digital product experience, shaping the customer journey and interface for product discovery, customisation and quote requests.",
    status: "Live website · Product experience in development",
    className: "project-art project-art--swift",
    tags: ["Brand thinking", "Digital experience", "Product visualisation"],
  },
  {
    id: "swift-marketplace",
    index: "08",
    category: "E-commerce · Web application",
    title: "Swift Marketplace",
    description: "A Lesotho-focused online marketplace concept bringing independent sellers, product discovery and shopping into one digital experience.",
    role: "UX/UI and web experience design, focused on how customers discover products and move through the marketplace.",
    status: "Development website · Open live preview",
    className: "project-art project-art--web",
    previewUrl: "https://swift-dev-3d3ae.web.app/",
    previewTitle: "Swift Marketplace development homepage",
    tags: ["Web application", "E-commerce", "Digital product"],
  },
  {
    id: "identity",
    index: "09",
    category: "Graphic & visual identity",
    title: "Identity studies",
    description: "A collection in progress exploring visual identity, typography and promotional design through selected creative studies.",
    status: "Selected studies · Media to be added",
    className: "project-art project-art--identity",
    tags: ["Graphic design", "Typography", "Visual systems"],
  },
  {
    id: "wix-portfolio",
    index: "10",
    category: "Personal website · Brand experience",
    title: "Earlier creative portfolio",
    description: "An earlier personal portfolio presenting brand identity work, promotional design and creative projects.",
    role: "Website layout and UX/UI presentation, organising creative work into a clear portfolio experience.",
    status: "Published website · Earlier portfolio",
    className: "project-art project-art--web",
    previewUrl: "https://thaborethabile.wixsite.com/website",
    previewTitle: "Thabo Raliile Wix portfolio homepage",
    tags: ["Website design", "Personal branding", "Portfolio"],
  },
];

const filters = ["All work", "Film", "Brand & digital", "Design"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");

  const visibleProjects = projects.filter((project) => {
    if (activeFilter === "All work") return true;
    if (activeFilter === "Brand & digital") return ["swift", "swift-marketplace", "wix-portfolio"].includes(project.id);
    if (activeFilter === "Film") return ["polihali", "sunjv-polihali", "maluti", "moscet", "fashion-ad", "food-ad"].includes(project.id);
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
          <p className="eyebrow"><span className="status-dot" /> MARKETING & COMMUNICATIONS · MASERU, LESOTHO</p>
          <h1>Stories worth<br /><em>seeing.</em></h1>
          <div className="hero-bottom">
            <div className="hero-intro-wrap">
              <p className="hero-intro">I’m Thabo Raliile, a multidisciplinary creative working across video production, 3D art, animation, UX/UI, graphic and layout design, and marketing. I bring ideas to life through visual storytelling and thoughtful digital experiences.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore my work <span>↓</span></a>
                <a className="button button-quiet" href="#contact">Contact me <span>↗</span></a>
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
            <p className="eyebrow">SELECTED CREATIVE & COMMUNICATION WORK</p>
            <h2>Work that tells<br /><em>a story.</em></h2>
          </div>
          <p className="section-aside">Video production, visual storytelling and digital work — with my contribution clearly identified in each project.</p>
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
                <span className="art-index">{project.index} / 10</span>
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
                {(["polihali", "sunjv-polihali", "maluti", "moscet", "fashion-ad", "food-ad"].includes(project.id)) && project.videoUrl && (
                  <div className="film-video-wrap">
                    <video controls playsInline preload="metadata" aria-label={project.title}>
                      <source src={project.videoUrl} type="video/mp4" />
                      Your browser does not support HTML video.
                    </video>
                    <span className="film-video-label">{project.id === "maluti" ? "MALUTI WOOL & MOHAIR · LESOTHO" : project.id === "moscet" ? "MOSCET RENEWABLE ENERGY · SOLAR GEYSER ADVERT" : project.id === "fashion-ad" ? "CREATIVE SERVICES · FASHION ADVERT" : project.id === "food-ad" ? "CREATIVE SERVICES · FOOD BUSINESS ADVERT" : project.id === "sunjv-polihali" ? "S.U.N J.V. · POLIHALI DAM · LESOTHO" : "SINOHYDRO · LESOTHO"}</span>
                  </div>
                )}
                {project.id === "identity" && <div className="identity-art"><span>FORM / FUNCTION</span><strong>MAKE<br /><i>YOUR</i><br />MARK.</strong><small>IDENTITY EXPLORATIONS</small></div>}
                <span className="art-category">{project.category}</span>
              </div>
              <div className="project-meta">
                <div className="project-title-row"><span className="project-number">{project.index}</span><h3>{project.title}</h3><span className="project-arrow">↗</span></div>
                <p>{project.description}</p>
                {project.role && <p className="project-role">{project.role}</p>}
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <span className="project-status">{project.status}</span>
                {project.id === "swift" && <a className="project-live-link" href="https://swift-supply.vercel.app/" target="_blank" rel="noreferrer">Visit Swift Supply <span>↗</span></a>}
              </div>
            </article>
          ))}
        </div>
        <p className="work-note">Selected films are presented with their production credits. The next stage will add dedicated case studies, original still photography and supporting project material. Concept work and projects still in development are identified clearly.</p>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-label"><span className="status-dot" /> ABOUT MY CREATIVE PRACTICE</div>
        <div className="manifesto-content">
          <h2>I shape the story<br />from the first frame<br /><em>to the final sound.</em></h2>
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
            <p className="eyebrow">PRODUCTION & COMMUNICATION SKILLS</p>
            <h2>From the first frame.<br /><em>To the final edit.</em></h2>
          </div>
          <p className="section-aside">A multidisciplinary skill set spanning visual production, design, digital experiences and marketing communication.</p>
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
        <div className="contact-topline"><span>AVAILABLE FOR CREATIVE & COMMUNICATION OPPORTUNITIES</span><span>MASERU, LESOTHO · 2026</span></div>
        <h2>Let’s make<br /><em>it matter.</em></h2>
        <p className="contact-lead">I’m open to marketing and communications opportunities, video and content production work, and selected creative collaborations.</p>
        <a className="contact-email" href="mailto:thaborethabile@gmail.com">thaborethabile@gmail.com <span>↗</span></a>
        <div className="contact-bottom">
          <p>For opportunities, project enquiries or a conversation about creative work, get in touch.</p>
          <a href="mailto:thaborethabile@gmail.com">EMAIL ME ↗</a>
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
