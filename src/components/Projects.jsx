import { projects } from "../data/portfolio.js";
import ProjectItem from "./ProjectItem.jsx";

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container section-grid">
        <header className="section-head">
          <h2 id="projects-title">Projects</h2>
        </header>
        <div className="section-body">
          <p>Selected work. Open a project to read how it was built.</p>
          <ul className="project-list">
            {projects.map((project) => (
              <ProjectItem key={project.id} project={project} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
