import Link from "next/link";
import { optimised } from "@/lib/image";

const images = [
  ["All Black Shandis 3.jpg", "All Black Shandis"],
  ["B E R R I Z M O _ Bookings poster.jpg", "Berrizmo bookings poster"],
  ["Infaith flyer design by Thabo Raliile.jpg", "Infaith flyer"],
  ["Magazine ad.jpg", "Magazine advertisement"],
  ["Untitled-5.jpg", "Promotional poster"],
  ["Wellness Pharmacy Poster.jpg", "Wellness Pharmacy promotional poster"],
  ["addiction workshop.jpg", "Addiction workshop flyer"],
  ["black-diamond-gif.gif", "Black Diamond animated promotion"],
  ["poster 1 (2).jpg", "Event poster"],
  ["preparty.jpg", "Pre-party promotion"],
  ["youth chillas.jpg", "Youth Chillas poster"],
  ["boobz.jpg", "Boobz promotional poster"],
];

const imagePath = (file: string) => `/projects/posters-and-campaigns/${encodeURIComponent(file)}`;

export default function PostersAndCampaignsPage() {
  return (
    <main className="leo-case-page posters-case-page">
      <header className="leo-case-header">
        <Link href="/" className="leo-back-link">← BACK TO PORTFOLIO</Link>
        <span>GRAPHIC DESIGN / POSTERS & CAMPAIGNS</span>
      </header>
      <section className="leo-case-hero posters-case-hero">
        <p className="eyebrow">GRAPHIC DESIGN · EVENT PROMOTION · ADVERTISING</p>
        <h1>Posters <em>& Promotional Campaigns</em></h1>
        <p className="leo-case-lead">A curated selection of standalone poster and promotional design work created for different events, announcements and campaign purposes. The collection brings together varied visual styles and formats, including an animated promotional piece.</p>
        <div className="leo-case-facts">
          <div><span>DISCIPLINE</span><strong>Graphic design</strong></div>
          <div><span>FORMATS</span><strong>Posters, flyers & GIF</strong></div>
          <div><span>COLLECTION</span><strong>12 selected pieces</strong></div>
        </div>
      </section>
      <section className="leo-gallery-section posters-gallery-section">
        <div className="leo-gallery-heading">
          <div><p className="eyebrow">SELECTED WORK</p><h2>Different messages.<br /><em>Distinct visual voices.</em></h2></div>
          <p>A selection of event graphics, promotional flyers and advertising layouts. Select pieces are animated.</p>
        </div>
        <div className="leo-gallery-grid posters-gallery-grid">
          {images.map(([file, label]) => {
            const animated = file.endsWith(".gif");
            return (
              <figure className="leo-gallery-card posters-gallery-card" key={file}>
                <div className="leo-gallery-image posters-gallery-image">
                  <img src={animated ? imagePath(file) : optimised(`/projects/posters-and-campaigns/${file}`)} alt={`${label} — poster and promotional design by Thabo Raliile`} loading="lazy" />
                </div>
                <figcaption>{label}{animated ? " · Animated" : ""}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <footer className="leo-case-footer"><Link href="/">← BACK TO ALL WORK</Link><span>THABO RALIILE · GRAPHIC DESIGN</span></footer>
    </main>
  );
}
