import { useId, useState } from "react";
import { publicUrl } from "../lib/publicUrl.js";

export default function ProjectItem({ project }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <li className="project">
      <img
        className="project-thumb"
        src={publicUrl(project.image.src)}
        alt={project.image.alt}
        width="640"
        height="400"
        loading="lazy"
        decoding="async"
      />
      <div className="project-body">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <span className="project-year">{project.year}</span>
        </div>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <button
          type="button"
          className="disclosure"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide details" : "Show details"}
        </button>
        <div id={detailsId} className="project-details" hidden={!open}>
          <p>{project.details}</p>
          {(project.liveUrl || project.repoUrl) && (
            <p className="project-links">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live site
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  Source code
                </a>
              )}
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
