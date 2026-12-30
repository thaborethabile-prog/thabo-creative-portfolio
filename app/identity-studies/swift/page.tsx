import Link from "next/link";
import { optimised } from "@/lib/image";

const images = [
  ["Swift Logo blue.png", "Swift logo"],
  ["promotion poster 1.jpg", "Promotional poster"],
  ["promotion poster 2.jpg", "Promotional poster"],
  ["promotion poster (dark spots Y axis) 5.jpg", "Promotional poster — dark spots campaign"],
  ["sign board.jpg", "Swift sign board"],
  ["IMG_20260523_143330.jpg", "Swift brand in context"],
  ["IMG_20260523_143449.jpg", "Swift brand in context"],
  ["IMG_20260523_143647.jpg", "Swift brand in context"],
  ["swift.png", "Swift visual presentation"],
];

const imagePath = (file: string) => `/projects/identity-studies/Swift/${encodeURIComponent(file)}`;

export default function SwiftCaseStudy() {
  return (
    <main className="leo-case-page swift-case-page">
      <header className="leo-case-header">
        <Link href="/" className="leo-back-link">← BACK TO PORTFOLIO</Link>
        <span>IDENTITY STUDIES / SWIFT</span>
      </header>
      <section className="leo-case-hero swift-case-hero">
        <div className="swift-case-logo"><img src={imagePath("Swift Logo blue.png")} alt="Swift logo" /></div>
        <p className="eyebrow">BRAND IDENTITY · PROMOTIONAL DESIGN</p>
        <h1>Swift <em>— Brand & Promotional Design</em></h1>
        <p className="leo-case-lead">A collection of Swift brand assets, promotional poster designs, signage and supporting visual material. This case study brings the supplied pieces together to show the brand across different communication and presentation formats.</p>
        <div className="leo-case-facts">
          <div><span>BRAND</span><strong>Swift</strong></div>
          <div><span>DISCIPLINES</span><strong>Brand & graphic design</strong></div>
          <div><span>ASSETS</span><strong>Logo · Posters · Signage · Imagery</strong></div>
        </div>
      </section>
      <section className="leo-gallery-section">
        <div className="leo-gallery-heading">
          <div><p className="eyebrow">THE BRAND MATERIAL</p><h2>One brand,<br /><em>multiple touchpoints.</em></h2></div>
          <p>A selection of logo, promotional and brand presentation assets from the Swift project.</p>
        </div>
        <div className="leo-gallery-grid swift-gallery-grid">
          {images.map(([file, label]) => (
            <figure className="leo-gallery-card" key={file}>
              <div className="leo-gallery-image swift-gallery-image">
                <img src={optimised(`/projects/identity-studies/Swift/${file}`)} alt={`Swift brand project: ${label}`} loading="lazy" />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <footer className="leo-case-footer"><Link href="/">← BACK TO ALL WORK</Link><span>THABO RALIILE · BRAND & PROMOTIONAL DESIGN</span></footer>
    </main>
  );
}
