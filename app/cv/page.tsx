"use client";

import Link from "next/link";

const cvUrl = "/documents/Thabo%20Raliile%20CV.pdf";

export default function CVPage() {
  return (
    <main className="inner-page cv-page">
      <header className="site-header">
        <Link className="wordmark brand-logo" href="/" aria-label="Thabo Raliile home">
          <span>THABO<span className="wordmark-dot">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="CV navigation">
          <Link href="/">Portfolio</Link>
          <a href={cvUrl} download="Thabo-Raliile-CV.pdf" className="nav-contact">Download CV <span>↓</span></a>
        </nav>
      </header>
      <section className="cv-page-heading">
        <p className="eyebrow">PROFESSIONAL PROFILE · PDF DOCUMENT</p>
        <h1>Curriculum <em>Vitae.</em></h1>
        <p>View the full CV below, or download a copy as a PDF.</p>
        <div className="cv-page-actions">
          <a className="button button-primary" href={cvUrl} download="Thabo-Raliile-CV.pdf">Download CV <span>↓</span></a>
          <a className="button button-quiet" href={cvUrl} target="_blank" rel="noreferrer">Open PDF separately <span>↗</span></a>
        </div>
      </section>
      <section className="cv-document-wrap" aria-label="Curriculum vitae document">
        <iframe className="cv-document" src={cvUrl + "#toolbar=1&navpanes=0&view=FitH"} title="Thabo Raliile curriculum vitae PDF" />
      </section>
      <footer className="site-footer cv-page-footer">
        <Link href="/">← BACK TO PORTFOLIO</Link>
        <span>© 2026 THABO RALIILE</span>
        <a href={cvUrl} download="Thabo-Raliile-CV.pdf">DOWNLOAD PDF ↓</a>
      </footer>
    </main>
  );
}
