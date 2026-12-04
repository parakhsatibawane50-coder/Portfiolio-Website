import { skillGroups } from "../data/portfolio.js";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container section-grid">
        <header className="section-head">
          <h2 id="skills-title">Skills</h2>
        </header>
        <div className="section-body">
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
