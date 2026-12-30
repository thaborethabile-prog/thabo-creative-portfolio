"use client";

import { useEffect, useState } from "react";
import InteractiveModel from "@/components/InteractiveModel";
import { optimised } from "@/lib/image";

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
    category: "Corporate documentary · Infrastructure in Lesotho",
    title: "The Light That Mends the Canyon",
    description: "A corporate documentary for Sinohydro, showcasing its contribution to Lesotho through the Metolong Dam, Polihali Dam and the A2 Main South 1 road connecting Maseru and Mafeteng.",
    role: "Shot the footage, edited the film, and created the audio, voiceover and soundtrack.",
    status: "Featured film · Sinohydro",
    className: "project-art project-art--film",
    videoUrl: "/videos/The%20Light%20That%20Mends%20the%20Canyon-English%20version.mp4",
    tags: ["Videography", "Video editing", "Audio production", "Voiceover", "Sinohydro"],
  },
  {
    id: "maluti",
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
    category: "Brand & digital experience",
    title: "Swift Supply",
    description: "A B2B branding studio concept where businesses can preview custom merchandise, personalise a ceramic mug in 3D and request bulk quotes. It brings product customisation and brand presentation into one digital experience.",
    role: "UX/UI design and digital product experience, shaping the customer journey and interface for product discovery, customisation and quote requests.",
    status: "Live website · Product experience in development",
    className: "project-art project-art--swift",
    tags: ["Brand thinking", "Digital experience", "Product visualisation"],
  },
  {
    id: "swift-brand",
    category: "Brand identity · Promotional design",
    title: "Swift — Brand & Promotional Design",
    description: "A visual brand presentation bringing together the Swift logo, promotional poster designs, signage and supporting brand imagery.",
    role: "Selected brand and promotional design work presented across logo, advertising and signage applications.",
    status: "Brand presentation · Swift",
    className: "project-art project-art--swift-brand",
    tags: ["Brand identity", "Logo", "Graphic design", "Advertising", "Signage"],
  },
  {
    id: "swift-marketplace",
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
    category: "Brand identity · Technology & connectivity",
    title: "LEO — Complete Brand Rebrand",
    description: "A complete rebrand for LEO, a Lesotho-based internet service provider and technology partner. The identity is carried across a coordinated range of branded merchandise and everyday business touchpoints.",
    role: "Brand identity development and branded merchandise visualisation. The project gallery presents the supplied brand applications.",
    status: "Brand identity · LEO (Pty) Ltd · Lesotho",
    className: "project-art project-art--identity",
    tags: ["Brand strategy", "Visual identity", "Merchandise", "Graphic design", "Mockups"],
  },
  {
    id: "moscet-campaign",
    category: "Social media campaign · Renewable energy",
    title: "Moscet — Renewable Energy Campaign",
    description: "A series of weekly promotional social media adverts created to market renewable energy technologies sold by Moscet, a renewable energy company based in Lesotho.",
    role: "Weekly promotional campaign artwork for social media product marketing.",
    status: "Promotional design series · Moscet · Lesotho",
    className: "project-art project-art--moscet",
    tags: ["Graphic design", "Social media", "Advertising", "Renewable energy", "Campaign design"],
  },
  {
    id: "poster-campaigns",
    category: "Event posters · Promotional campaigns",
    title: "Posters & Promotional Campaigns",
    description: "A selection of standalone event posters, promotional flyers and campaign artwork spanning different subjects and audiences.",
    role: "Poster and promotional design. Individual pieces are presented as a curated collection.",
    status: "Selected graphic design work",
    className: "project-art project-art--poster-campaigns",
    tags: ["Graphic design", "Poster design", "Event promotion", "Advertising", "Campaigns"],
  },
  {
    id: "cv",
    category: "Professional profile · Downloadable CV",
    title: "Curriculum Vitae",
    description: "A concise overview of my experience, creative disciplines, professional capabilities and selected work.",
    role: "Downloadable PDF résumé.",
    status: "Download CV · PDF",
    className: "project-art project-art--cv",
    tags: ["Professional profile", "Experience", "Skills", "PDF"],
  },
  {
    id: "wix-portfolio",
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

const projectNumber = (id: string) => String(projects.findIndex((project) => project.id === id) + 1).padStart(2, "0");

const videoLabels: Record<string, string> = {
  polihali: "SINOHYDRO · LESOTHO",
  maluti: "MALUTI WOOL & MOHAIR · LESOTHO",
  moscet: "MOSCET RENEWABLE ENERGY · SOLAR GEYSER ADVERT",
  "fashion-ad": "CREATIVE SERVICES · FASHION ADVERT",
  "food-ad": "CREATIVE SERVICES · FOOD BUSINESS ADVERT",
  "sunjv-polihali": "S.U.N J.V. · POLIHALI DAM · LESOTHO",
};

const caseStudies: Record<string, { href: string; label: string }> = {
  cv: { href: "/cv", label: "Open Thabo Raliile CV page" },
  identity: { href: "/identity-studies/leo", label: "Open the LEO complete rebrand case study" },
  "moscet-campaign": { href: "/identity-studies/moscet", label: "Open the Moscet renewable energy campaign case study" },
  "poster-campaigns": { href: "/posters-and-campaigns", label: "Open the posters and promotional campaigns gallery" },
  "swift-brand": { href: "/identity-studies/swift", label: "Open the Swift brand and promotional design case study" },
};

const externalSites: Record<string, string> = {
  swift: "https://swift-supply.vercel.app/",
  "swift-marketplace": "https://swift-dev-3d3ae.web.app/",
  "wix-portfolio": "https://thaborethabile.wixsite.com/website",
};

const filters = ["All work", "Film", "Brand & digital", "Design"];

const disciplineProjectIds: Record<string, string[]> = {
  "Videography & animation": ["polihali", "maluti", "moscet", "fashion-ad", "food-ad", "sunjv-polihali"],
  "3D art & visualisation": ["swift"],
  "UX/UI design": ["swift", "swift-marketplace", "wix-portfolio"],
  "Graphic & layout design": ["identity", "moscet-campaign", "swift-brand", "poster-campaigns"],
  "Marketing & communication": ["moscet", "fashion-ad", "food-ad", "moscet-campaign", "poster-campaigns", "swift-brand"],
  "Photography & post-production": ["polihali", "maluti", "fashion-ad", "food-ad", "sunjv-polihali"],
};

const socialLinks = [
  { name: "Behance", href: "https://www.behance.net/ThaboRethabile", className: "social-link--behance" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/thabo-raliile-224a58a7/", className: "social-link--linkedin" },
  { name: "WhatsApp", href: "https://wa.me/26656212535", className: "social-link--whatsapp" },
  { name: "X", href: "https://x.com/thaboraliile", className: "social-link--x" },
  { name: "Facebook", href: "https://www.facebook.com/thabo.raliile/", className: "social-link--facebook" },
  { name: "Instagram", href: "https://www.instagram.com/thaboraliile/", className: "social-link--instagram" },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "Behance") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h7a3.2 3.2 0 0 1 2.1 5.6 3.5 3.5 0 0 1-2.5 5.9H4V6.5Zm3 2.4v2.3h3.3a1.15 1.15 0 1 0 0-2.3H7Zm0 4.6v2.1h3.6a1.05 1.05 0 1 0 0-2.1H7Zm8.2-6.6h5v1.7h-5V6.9Zm5.9 8.4h-5.8c.1 1.1.8 1.7 1.9 1.7.7 0 1.3-.3 1.6-.9h2.1c-.5 1.7-1.9 2.7-3.9 2.7-2.5 0-4.1-1.7-4.1-4.2s1.7-4.2 4.1-4.2 4.1 1.8 4.1 4.3v.6Zm-5.8-1.6h3.5c-.1-1-.7-1.5-1.7-1.5s-1.6.5-1.8 1.5Z" fill="currentColor"/></svg>;
  }
  if (name === "LinkedIn") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 8.4a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v9h-3v-9Zm4.9 0h2.9v1.2h.1c.4-.8 1.4-1.5 2.8-1.5 3 0 3.6 2 3.6 4.5V19h-3v-4.3c0-1 0-2.3-1.5-2.3s-1.8 1.1-1.8 2.2V19h-3v-9Z"/></svg>;
  }
  if (name === "X") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg>;
  if (name === "Facebook") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8.9h3l.5-3.5h-3.5V7.4c0-1 .3-1.7 1.8-1.7h1.9V2.6c-.9-.1-1.8-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.4H6.6v3.5h3.1V22h3.8Z"/></svg>;
  if (name === "Instagram") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.6" cy="6.7" r="1.2" fill="currentColor"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.3 9.3 0 0 0-8 14.1L3 21.5l5-1.3A9.5 9.5 0 1 0 12 2.5Zm0 16.9c-1.3 0-2.5-.3-3.6-1l-.3-.2-2.9.8.8-2.8-.2-.3A7.4 7.4 0 1 1 12 19.4Zm4.1-5.5c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.8-1.1-.7-.6-1.1-1.3-1.3-1.5-.1-.2 0-.3.1-.5l.4-.4c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.2-1s-.2-.2-.4-.3Z"/></svg>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");

  const visibleProjects = projects.filter((project) => {
    if (activeFilter === "All work") return true;
    if (disciplineProjectIds[activeFilter]) return disciplineProjectIds[activeFilter].includes(project.id);
    if (activeFilter === "Brand & digital") return ["swift", "swift-brand", "swift-marketplace", "wix-portfolio"].includes(project.id);
    if (activeFilter === "Film") return ["polihali", "sunjv-polihali", "maluti", "moscet", "fashion-ad", "food-ad"].includes(project.id);
    return ["identity", "moscet-campaign", "swift-brand", "poster-campaigns"].includes(project.id);
  });

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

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
          <a href="/approach" onClick={closeMenu}>Approach</a>
          <a href="/capabilities" onClick={closeMenu}>Capabilities</a>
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
              <div className="hero-social-links" aria-label="Find me on social media">
                {socialLinks.map((link) => (
                  <a className="hero-social-link" href={link.href} key={link.name} target="_blank" rel="noreferrer" aria-label={`Visit my ${link.name}`} title={link.name}>
                    <SocialIcon name={link.name} />
                  </a>
                ))}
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
          {disciplineProjectIds[activeFilter] && (
            <button type="button" className="filter-chip filter-chip--active" onClick={() => setActiveFilter("All work")} aria-label={`Clear filter: ${activeFilter}`}>
              {activeFilter} ✕
            </button>
          )}
        </div>

        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className={caseStudies[project.id] ? "project-card project-card--clickable" : "project-card"} key={project.id}>
              <div className={project.className}>
                {project.id === "swift" && (
                  <div className="swift-live-preview">
                    <iframe src="https://swift-supply.vercel.app/" title="Live preview of the Swift Supply homepage" loading="lazy" tabIndex={-1} aria-hidden="true" />
                    <a className="swift-preview-link" href="https://swift-supply.vercel.app/" target="_blank" rel="noreferrer">VIEW WEBSITE <span>↗</span></a>
                  </div>
                )}
                {project.previewUrl && (
                  <div className="swift-live-preview">
                    <iframe src={project.previewUrl} title={project.previewTitle} loading="lazy" tabIndex={-1} aria-hidden="true" />
                    <a className="swift-preview-link" href={project.previewUrl} target="_blank" rel="noreferrer">VIEW WEBSITE <span>↗</span></a>
                  </div>
                )}
                {(["polihali", "sunjv-polihali", "maluti", "moscet", "fashion-ad", "food-ad"].includes(project.id)) && project.videoUrl && (
                  <div className="film-video-wrap">
                    <video controls playsInline preload="metadata" aria-label={project.title}>
                      <source src={project.videoUrl} type="video/mp4" />
                      Your browser does not support HTML video.
                    </video>
                    <span className="film-video-label">{videoLabels[project.id]}</span>
                  </div>
                )}
                {project.id === "moscet-campaign" && (
                  <div className="identity-art identity-art--moscet" aria-label="Editorial presentation of the Moscet renewable energy campaign">
                    <div className="moscet-editorial-poster">
                      <img className="moscet-card-artwork" src={optimised("/projects/identity-studies/Moscet/New geyzer flyer.jpg", 640)} alt="Moscet solar geyser promotional campaign artwork" />
                    </div>
                    <div className="moscet-editorial-copy">
                      <span className="moscet-editorial-kicker">RENEWABLE ENERGY <i /> LESOTHO</span>
                      <strong>A brighter<br />energy<br /><em>future.</em></strong>
                      <small>WEEKLY SOCIAL CAMPAIGN</small>
                    </div>
                    <span className="moscet-editorial-mark" aria-hidden="true">M.</span>
                  </div>
                )}
                {project.id === "swift-brand" && (
                  <div className="identity-art identity-art--swift-brand" aria-label="Swift brand identity and promotional poster collection">
                    <div className="swift-brand-card-top">
                      <img src={optimised("/projects/identity-studies/Swift/Swift Logo blue.png", 640)} alt="Swift logo" />
                      <span>BRAND<br />IN MOTION</span>
                    </div>
                    <div className="swift-brand-poster-stage">
                      <img className="swift-brand-poster-main" src={optimised("/projects/identity-studies/Swift/promotion poster 1.jpg", 640)} alt="Swift promotional poster" />
                      <img className="swift-brand-poster-side" src={optimised("/projects/identity-studies/Swift/promotion poster 2.jpg", 640)} alt="Second Swift promotional poster" />
                    </div>
                    <div className="swift-brand-card-bottom"><span>IDENTITY / CAMPAIGN / SIGNAGE</span><b>SWIFT</b></div>
                  </div>
                )}
                {project.id === "poster-campaigns" && (
                  <div className="identity-art identity-art--poster-campaigns" aria-label="Selection of event posters and promotional campaign artwork">
                    <div className="poster-campaigns-heading"><span>SELECTED GRAPHIC WORK</span><b>POSTERS<br /><em>& CAMPAIGNS</em></b></div>
                    <div className="poster-campaigns-stage">
                      <img className="poster-campaigns-main" src={optimised("/projects/posters-and-campaigns/Infaith flyer design by Thabo Raliile.jpg", 640)} alt="Infaith event flyer design" />
                      <img className="poster-campaigns-left" src={optimised("/projects/posters-and-campaigns/All Black Shandis 3.jpg", 640)} alt="All Black Shandis event poster" />
                      <img className="poster-campaigns-right" src={optimised("/projects/posters-and-campaigns/youth chillas.jpg", 640)} alt="Youth Chillas event poster" />
                    </div>
                    <div className="poster-campaigns-footer"><span>EVENTS / PROMOTION / VISUAL DESIGN</span><b>12 PIECES</b></div>
                  </div>
                )}
                {project.id === "cv" && (
                  <div className="identity-art identity-art--cv" aria-label="Preview of Thabo Raliile's curriculum vitae">
                    <iframe className="cv-card-preview" src="/documents/Thabo%20Raliile%20CV.pdf#page=1&view=FitH&toolbar=0&navpanes=0" title="First page preview of Thabo Raliile CV" tabIndex={-1} aria-hidden="true" />
                    <div className="cv-card-preview-caption"><span>THABO RALIILE · CURRICULUM VITAE</span><b>OPEN CV ↗</b></div>
                  </div>
                )}
                {project.id === "identity" && (
                  <div className="identity-art identity-art--leo">
                    <img src={optimised("/projects/identity-studies/Leo/Mug.png", 640)} alt="LEO branded mug mockup" />
                    <div><span>BRAND IDENTITY</span><small>TECHNOLOGY & CONNECTIVITY · LESOTHO</small><b>VIEW CASE STUDY ↗</b></div>
                  </div>
                )}
              </div>
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                <div className="project-title-row">
                  <span className="project-number">{projectNumber(project.id)}</span>
                  <h3>{project.title}</h3>
                  {caseStudies[project.id] && <span className="project-arrow" aria-hidden="true">↗</span>}
                  {externalSites[project.id] && <a className="project-arrow" href={externalSites[project.id]} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>↗</a>}
                </div>
                <p>{project.description}</p>
                {project.role && <p className="project-role">{project.role}</p>}
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <span className="project-status">{project.status}</span>

              </div>
              {caseStudies[project.id] && <a className="project-card-hit-area" href={caseStudies[project.id].href} aria-label={caseStudies[project.id].label} />}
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
            <a className="text-link" href="/approach">Explore my creative approach <span>↘</span></a>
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
            <button
              className="discipline-row discipline-row--interactive"
              type="button"
              key={item.number}
              onClick={() => {
                setActiveFilter(item.title);
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-label={`Show work related to ${item.title}`}
            >
              <span className="discipline-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="discipline-plus">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline"><span>AVAILABLE FOR CREATIVE & COMMUNICATION OPPORTUNITIES</span><span>MASERU, LESOTHO · 2026</span></div>
        <h2>Let’s make<br /><em>it matter.</em></h2>
        <p className="contact-lead">I’m open to marketing and communications opportunities, video and content production work, and selected creative collaborations.</p>
        <a className="contact-email" href="mailto:thaborethabile@gmail.com">thaborethabile@gmail.com <span>↗</span></a>
        <div className="social-links" aria-label="Social and contact links">
          {socialLinks.map((link) => (
            <a className={`social-link ${link.className}`} href={link.href} key={link.name} target="_blank" rel="noreferrer" aria-label={`Visit my ${link.name}`}>
              <span className="social-icon"><SocialIcon name={link.name} /></span>
              <span>{link.name}</span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
          <a className="social-link social-link--phone" href="tel:+26656212535" aria-label="Call +266 5621 2535">
            <span className="social-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 2.8h2.8c.5 0 .9.3 1 .8l.8 3.3c.1.4 0 .8-.3 1.1L9.1 9.8a14.4 14.4 0 0 0 5.1 5.1l1.8-1.8c.3-.3.7-.4 1.1-.3l3.3.8c.5.1.8.5.8 1v2.8c0 .6-.4 1-1 1C11 18.4 5.6 13 5.6 6.8c0-.6.4-1 1-1Z"/></svg></span>
            <span>+266 5621 2535</span>
            <span className="social-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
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
