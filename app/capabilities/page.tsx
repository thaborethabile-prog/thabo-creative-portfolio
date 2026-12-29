import Link from "next/link";

const capabilities = [
  { number:"01", title:"Video production & storytelling", intro:"Moving images shaped around a message, an audience and a sense of place.", skills:["Filming & footage capture","Video editing","Documentary & promotional films","Voiceover, sound design & soundtrack"], proof:"Sinohydro · Maluti Wool & Mohair · S.U.N J.V.", href:"/#work", className:"capability-film" },
  { number:"02", title:"3D art & animation", intro:"Building and animating visual ideas to explain, present and bring concepts to life.", skills:["3D modelling & visualisation","3D animation","Product and concept visuals","Motion-led advertising"], proof:"Moscet solar geyser animated advert · Interactive 3D portfolio portrait", href:"/#work", className:"capability-3d" },
  { number:"03", title:"UX/UI & digital experiences", intro:"Designing digital journeys that help people understand what is available and what to do next.", skills:["User experience thinking","Interface design","Website & product concepts","Responsive layout and navigation"], proof:"Swift Supply · Swift Marketplace · Earlier creative portfolio", href:"/#work", className:"capability-digital" },
  { number:"04", title:"Graphic & brand design", intro:"Creating visual systems and practical brand applications that keep communication recognisable and consistent.", skills:["Visual identity applications","Promotional graphics & posters","Typography and layout","Branded merchandise presentation"], proof:"LEO rebrand · Swift brand design · Posters & Promotional Campaigns", href:"/identity-studies/leo", className:"capability-brand" },
  { number:"05", title:"Marketing & visual communication", intro:"Turning products, services and ideas into clear promotional messages for the right audience.", skills:["Promotional campaign artwork","Social media content","Brand messaging","Audience-focused visual communication"], proof:"Moscet Renewable Energy weekly campaign", href:"/identity-studies/moscet", className:"capability-marketing" },
  { number:"06", title:"Photography & post-production", intro:"Capturing and finishing visual material with attention to atmosphere, clarity and story.", skills:["Photography & on-location capture","Image editing","Visual selection and sequencing","Audio and picture finishing"], proof:"Sinohydro · Maluti Wool & Mohair · S.U.N J.V. film work", href:"/#work", className:"capability-photo" },
];

export default function CapabilitiesPage() {
  return <main className="inner-page capabilities-page">
    <header className="site-header">
      <Link className="wordmark brand-logo" href="/" aria-label="Thabo Raliile home"><img src="/images/Designs-by-T-H-A-B-O-gif.gif" alt="Designs by T-H-A-B-O" /></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/#work">Work</Link><Link href="/approach">Approach</Link><Link href="/capabilities" aria-current="page">Capabilities</Link><Link className="nav-contact" href="/#contact">Get in touch <span>↗</span></Link>
      </nav>
    </header>
    <section className="inner-hero capabilities-hero">
      <p className="eyebrow"><span className="status-dot" /> CREATIVE DISCIPLINES & PRACTICAL SKILLS</p>
      <p className="inner-kicker">WHAT I BRING TO THE TABLE / 02</p>
      <h1>Different skills.<br />Connected by<br /><em>one creative<br />perspective.</em></h1>
      <div className="inner-hero-bottom"><p>A multidisciplinary practice across moving image, design, digital experiences and communication — grounded in making ideas clear and engaging.</p><span>CRAFT / THINKING / COMMUNICATION</span></div>
    </section>
    <section className="capabilities-intro inner-section"><p className="eyebrow">A CONNECTED CREATIVE PRACTICE</p><h2>Choose the medium<br /><em>that serves the message.</em></h2><p className="capabilities-intro-copy">These disciplines overlap. A campaign may need a strong identity, a film, animation and a digital destination. I bring the relevant skills together around the needs of the project.</p></section>
    <section className="capability-list inner-section">
      {capabilities.map((item) => <article className={`capability-row ${item.className}`} key={item.number}>
        <div className="capability-index"><span>{item.number}</span><i>CAPABILITY</i></div>
        <div className="capability-main"><h3>{item.title}</h3><p className="capability-intro">{item.intro}</p><ul>{item.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul><p className="capability-proof"><span>SELECTED EVIDENCE</span>{item.proof}</p><Link className="capability-link" href={item.href}>Explore related work <span>↗</span></Link></div>
        <div className="capability-mark" aria-hidden="true"><span>{["FILM","3D","UX","GFX","MKT","IMG"][Number(item.number)-1]}</span></div>
      </article>)}
    </section>
    <section className="inner-cta"><p className="eyebrow">LET’S FIND THE RIGHT APPROACH</p><h2>Good work starts<br /><em>with a conversation.</em></h2><Link className="button button-primary" href="/#contact">Get in touch <span>↗</span></Link></section>
    <footer className="site-footer"><span>© 2026 THABO RALIILE</span><span>CREATIVE THINKING · CONSIDERED EXECUTION</span><Link href="/">Back to home ↑</Link></footer>
  </main>;
}
