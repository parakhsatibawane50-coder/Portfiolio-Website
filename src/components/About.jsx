import { about } from "../data/portfolio.js";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container section-grid">
        <header className="section-head">
          <h2 id="about-title">About</h2>
        </header>
        <div className="section-body">
          {about.paragraphs.map((text) => (
            <p key={text.slice(0, 40)}>{text}</p>
          ))}
          <dl className="facts">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
