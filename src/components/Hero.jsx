import { profile } from "../data/portfolio.js";
import { publicUrl } from "../lib/publicUrl.js";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <h1 id="hero-title">{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button" href="#projects">
            View projects
          </a>
          <a className="button button-ghost" href={publicUrl(profile.resumeFile)} download>
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}
