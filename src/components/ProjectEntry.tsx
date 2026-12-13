import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "../types";

interface ProjectEntryProps {
  project: Project;
}

export const ProjectEntry = ({ project }: ProjectEntryProps) => {
  const hasLinks = project.githubUrl || project.demoUrl;

  return (
    <article className="project">
      <div className="project-meta">
        {project.team && <p className="project-team">{project.team}</p>}
        <ul className="project-stack" aria-label="Built with">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {hasLinks && (
          <div className="project-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-small"
                aria-label={`${project.title} source code on GitHub`}
              >
                <FontAwesomeIcon icon={faGithub} />
                Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-small"
                aria-label={`${project.title} live site`}
              >
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                Live site
              </a>
            )}
          </div>
        )}
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        {project.image && (
          <div className="project-image">
            <img
              src={project.image.src}
              alt={project.image.alt}
              loading="lazy"
            />
          </div>
        )}
      </div>
    </article>
  );
};
