


import { useParams, Link } from "react-router-dom";
import projects from "../../mock/project";
import styles from "./projectDetails.module.css";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className={styles.notFound}>
        <h2>Project Not Found</h2>
        <Link to="/">Back to Home</Link>
      </section>
    );
  }

  return (
    <section className={styles.details}>
      <div className={styles.container}>
        <Link to="/#projects" className={styles.backLink}>
          ← Back to Projects
        </Link>

        <div className={styles.content}>
          <span className={styles.category}>{project.category}</span>

          <h1>{project.title}</h1>

          <p className={styles.description}>
            {project.description}
          </p>

          <div className={styles.technologies}>
            <h3>Technologies Used</h3>

            <div className={styles.techList}>
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={styles.primaryBtn}
              >
                View GitHub <span>↗</span>
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                Live Demo <span>↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;
