import { profile, resume } from "../data/portfolio.js";
import { publicUrl } from "../lib/publicUrl.js";

function TimelineItem({ item }) {
  return (
    <li>
      <time>{item.period}</time>
      <h4>{item.title}</h4>
      <p className="organization">{item.organization}</p>
      {item.summary && <p>{item.summary}</p>}
    </li>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <div className="container section-grid">
        <header className="section-head">
          <h2 id="resume-title">Resume</h2>
        </header>
        <div className="section-body">
          <p>{resume.summary}</p>

          <h3>Experience</h3>
          <ol className="timeline">
            {resume.experience.map((item) => (
              <TimelineItem key={item.period + item.title} item={item} />
            ))}
          </ol>

          <h3>Education</h3>
          <ol className="timeline">
            {resume.education.map((item) => (
              <TimelineItem key={item.period + item.title} item={item} />
            ))}
          </ol>

          <a className="button button-ghost" href={publicUrl(profile.resumeFile)} download>
            Download résumé (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
