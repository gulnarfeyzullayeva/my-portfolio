import type { Project } from "../type/Project"

type ProjectCardProps = {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.title} />
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-technologies">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {project.github ? <a href={project.github}>GitHub</a> : null}
          {project.demo ? <a href={project.demo}>Live Demo</a> : null}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
