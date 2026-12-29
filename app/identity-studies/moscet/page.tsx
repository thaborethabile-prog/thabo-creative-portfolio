import Link from "next/link";

const images = [
  ["New geyzer flyer.jpg", "Solar geyser promotion"],
  ["Renewable energy 100.jpg", "Renewable energy product promotion"],
  ["Renewable energy 105.jpg", "Renewable energy product promotion"],
  ["Renewable energy 106.jpg", "Renewable energy product promotion"],
  ["Renewable energy 19.jpg", "Renewable energy product promotion"],
  ["Renewable energy 88.jpg", "Renewable energy product promotion"],
  ["Renewable energy 94.jpg", "Renewable energy product promotion"],
  ["Renewable energy 97.jpg", "Renewable energy product promotion"],
  ["World conservation day.jpg", "World Conservation Day social post"],
  ["future of solar power.jpg", "The future of solar power"],
];

const imagePath = (file: string) => `/projects/identity-studies/Moscet/${encodeURIComponent(file)}`;

export default function MoscetCaseStudy() {
  return (
    <main className="leo-case-page moscet-case-page">
      <header className="leo-case-header">
        <Link href="/" className="leo-back-link">← BACK TO PORTFOLIO</Link>
        <span>IDENTITY STUDIES / 02</span>
      </header>
      <section className="leo-case-hero moscet-case-hero">
        <p className="eyebrow">PROMOTIONAL DESIGN · RENEWABLE ENERGY · LESOTHO</p>
        <h1>Moscet <em>— Renewable Energy Campaign</em></h1>
        <p className="leo-case-lead">A collection of weekly social media promotional adverts created to market renewable energy technologies sold by Moscet, a renewable energy company based in Lesotho. The campaign uses product-focused visuals and concise promotional messaging to help communicate the value of renewable energy solutions to prospective customers.</p>
        <div className="leo-case-facts">
          <div><span>CLIENT</span><strong>Moscet</strong></div>
          <div><span>INDUSTRY</span><strong>Renewable energy</strong></div>
          <div><span>PROJECT</span><strong>Weekly social media adverts</strong></div>
        </div>
      </section>
      <section className="leo-gallery-section">
        <div className="leo-gallery-heading">
          <div><p className="eyebrow">THE CAMPAIGN</p><h2>Promoting a more<br /><em>energy-aware future.</em></h2></div>
          <p>A selection of promotional artwork shared as part of Moscet’s ongoing social media advertising activity.</p>
        </div>
        <div className="leo-gallery-grid moscet-gallery-grid">
          {images.map(([file, label]) => (
            <figure className="leo-gallery-card" key={file}>
              <div className="leo-gallery-image moscet-gallery-image">
                <img src={imagePath(file)} alt={`Moscet social media advert: ${label}`} loading="lazy" />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="leo-case-about">
        <div><p className="eyebrow">ABOUT THE CLIENT</p><h2>Renewable<br /><em>energy in Lesotho.</em></h2></div>
        <div>
          <p>Moscet is a renewable energy company based in Lesotho. This campaign presents selected promotional material used to advertise renewable energy technologies offered by the company.</p>
        </div>
      </section>
      <footer className="leo-case-footer"><Link href="/">← BACK TO ALL WORK</Link><span>THABO RALIILE · PROMOTIONAL DESIGN</span></footer>
    </main>
  );
}
