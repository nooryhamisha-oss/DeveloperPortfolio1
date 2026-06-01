function ProjectCard({ project }) {
  return (
    <div className="card">
      {project.featured && (
        <span className="badge">Featured</span>
      )}

      <img src={project.image} alt={project.name} />

      <h3>{project.name}</h3>
      <p>{project.description}</p>

      <a href={project.link}>View</a>

      <div className="tech">
        {project.techStack.map((tech, i) => (
          <span key={i} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;