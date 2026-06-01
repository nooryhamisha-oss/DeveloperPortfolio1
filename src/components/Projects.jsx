import ProjectCard from "./ProjectCard";

// 👉 اضافه شد
import projectImg from "../assets/project.jpg";

function Projects({ projects }) {
  return (
    <section className="projects">
      <h2>Projects</h2>

      <div className="grid">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={{
              ...p,
              image: projectImg, 
            }}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;