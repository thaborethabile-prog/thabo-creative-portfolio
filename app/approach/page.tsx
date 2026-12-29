import Link from "next/link";

const principles = [
  { number: "01", title: "Understand before creating", body: "Every piece of work starts with context: the people it needs to reach, the message it needs to carry and the problem it needs to solve." },
  { number: "02", title: "Think beyond the obvious", body: "I look for the clearest and most engaging way to communicate an idea, choosing the medium and visual language to suit the brief." },
  { number: "03", title: "Build with intention", body: "Whether I am shaping a film, identity, interface or campaign, each decision should support the larger idea and its audience." },
  { number: "04", title: "Refine until it communicates", body: "The details matter. I review the work, improve the execution and make sure the final result feels coherent, considered and clear." },
];

const stages = [
  ["01", "Discovery", "Understand the brief, audience, context and desired outcome."],
  ["02", "Direction", "Establish the message, creative concept and most suitable approach."],
  ["03", "Creation", "Develop the visuals, content or experience with the brief as the guide."],
  ["04", "Refinement", "Review, edit and strengthen the work so every element has a purpose."],
  ["05", "Delivery", "Prepare and present the finished work for its intended platform or use."],
];

export default function ApproachPage() {
  return <main className="inner-page approach-page">
    <header className="site-header">
      <Link className="wordmark brand-logo" href="/" aria-label="Thabo Raliile home"><img src="/images/Designs-by-T-H-A-B-O-gif.gif" alt="Designs by T-H-A-B-O" /></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/#work">Work</Link><Link href="/approach" aria-current="page">Approach</Link><Link href="/capabilities">Capabilities</Link><Link className="nav-contact" href="/#contact">Get in touch <span>↗</span></Link>
      </nav>
    </header>
    <section className="inner-hero">
      <p className="eyebrow"><span className="status-dot" /> THE THINKING BEHIND THE WORK</p>
      <p className="inner-kicker">MY APPROACH / 01</p>
      <h1>Good creative work<br />isn’t decoration.<br /><em>It’s a solution<br />made visible.</em></h1>
      <div className="inner-hero-bottom"><p>I bring curiosity, structure and visual thinking to every brief. The process changes with the challenge, but the intention stays the same: make the message matter.</p><span>THOUGHT → FORM → IMPACT</span></div>
    </section>
    <section className="approach-principles inner-section">
      <div className="inner-section-heading"><p className="eyebrow">WHAT GUIDES MY DECISIONS</p><h2>Four principles.<br /><em>One intention.</em></h2></div>
      <div className="principle-grid">{principles.map((item) => <article className="principle-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </section>
    <section className="approach-process inner-section">
      <div className="inner-section-heading"><p className="eyebrow">FROM FIRST QUESTION TO FINAL DETAIL</p><h2>A process built<br /><em>around the brief.</em></h2></div>
      <div className="process-list">{stages.map(([number,title,body]) => <article className="process-row" key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p><b>↗</b></article>)}</div>
    </section>
    <section className="approach-work inner-section">
      <div className="inner-section-heading"><p className="eyebrow">THE THINKING IN PRACTICE</p><h2>Different briefs.<br /><em>Different expressions.</em></h2></div>
      <div className="approach-project-grid">
        <Link className="approach-project approach-project--moscet" href="/identity-studies/moscet"><span>CAMPAIGN / VISUAL COMMUNICATION</span><strong>A brighter<br /><em>energy future.</em></strong><small>Moscet Renewable Energy ↗</small></Link>
        <Link className="approach-project approach-project--swift" href="/identity-studies/swift"><span>IDENTITY / BRAND APPLICATION</span><strong>One identity.<br /><em>Many touchpoints.</em></strong><small>Swift Brand & Promotional Design ↗</small></Link>
        <Link className="approach-project approach-project--film" href="/#work"><span>FILM / DOCUMENTARY STORYTELLING</span><strong>Stories that<br /><em>connect places.</em></strong><small>Selected film work ↗</small></Link>
      </div>
    </section>
    <section className="inner-cta"><p className="eyebrow">HAVE A BRIEF IN MIND?</p><h2>Let’s make the<br /><em>idea visible.</em></h2><Link className="button button-primary" href="/#contact">Start a conversation <span>↗</span></Link></section>
    <footer className="site-footer"><span>© 2026 THABO RALIILE</span><span>CREATIVE THINKING · CONSIDERED EXECUTION</span><Link href="/">Back to home ↑</Link></footer>
  </main>;
}
