import Link from "next/link";
import { optimised } from "@/lib/image";

const images = [
  ["Baseball_Cap.png", "Baseball cap"],
  ["Bucket_Hat.png", "Bucket hat"],
  ["Calendar.png", "Calendar"],
  ["Lanyard.png", "Lanyard"],
  ["Mug.png", "Branded mug"],
  ["Note_Book.png", "Notebook"],
  ["Pen.png", "Pen"],
  ["flash drive.png", "Flash drive"],
  ["polo shirt design.png", "Polo shirt"],
];

export default function LeoCaseStudy() {
  return (
    <main className="leo-case-page">
      <header className="leo-case-header">
        <Link href="/" className="leo-back-link">← BACK TO PORTFOLIO</Link>
        <span>IDENTITY STUDIES / 01</span>
      </header>
      <section className="leo-case-hero">
        <p className="eyebrow">BRAND IDENTITY · LESOTHO</p>
        <h1>LEO <em>— Complete Rebrand</em></h1>
        <p className="leo-case-lead">A complete brand rebrand for a Lesotho-based technology and internet service provider, expressed through a consistent identity and a range of branded business essentials.</p>
        <div className="leo-case-facts">
          <div><span>CLIENT</span><strong>LEO</strong></div>
          <div><span>INDUSTRY</span><strong>Technology & connectivity</strong></div>
          <div><span>PROJECT</span><strong>Complete brand rebrand</strong></div>
        </div>
      </section>
      <section className="leo-gallery-section">
        <div className="leo-gallery-heading">
          <div><p className="eyebrow">THE BRAND IN APPLICATION</p><h2>One identity.<br /><em>Many touchpoints.</em></h2></div>
          <p>Selected branded merchandise and corporate applications developed as part of the LEO rebrand.</p>
        </div>
        <div className="leo-gallery-grid">
          {images.map(([file, label]) => (
            <figure className="leo-gallery-card" key={file}>
              <div className="leo-gallery-image">
                <img src={optimised(`/projects/identity-studies/Leo/${file}`, 1080)} alt={`LEO branded ${label.toLowerCase()} design`} loading="lazy" />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="leo-case-about">
        <div><p className="eyebrow">ABOUT THE CLIENT</p><h2>Connecting<br /><em>Lesotho.</em></h2></div>
        <div>
          <p>LEO provides internet connectivity and technology services in Lesotho, including business connectivity, managed infrastructure, cybersecurity and hosting. The company traces its roots to 1997.</p>
          <a href="https://leo.co.ls/" target="_blank" rel="noreferrer">VISIT LEO&apos;S WEBSITE ↗</a>
        </div>
      </section>
      <footer className="leo-case-footer"><Link href="/">← BACK TO ALL WORK</Link><span>THABO RALIILE · IDENTITY STUDIES</span></footer>
    </main>
  );
}
