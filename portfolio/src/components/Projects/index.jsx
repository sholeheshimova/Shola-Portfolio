
import projects from "../../mock/project";
import ProjectCard from "../ProjectCard";
import styles from "./projects.module.css";

function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>MY RECENT WORK</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of projects I've built while learning,
            experimenting, and growing as a developer.
          </p>
        </div>

        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
