
import { Link } from "react-router-dom";
import styles from "./projectCard.module.css";

function ProjectCard({ project }) {
  const {
    id,
    title,
    category,
    description,
    technologies,
    github,
    demo,
  } = project;

  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.category}>{category}</span>
        <span className={styles.projectNumber}>PROJECT</span>
      </div>

      <div className={styles.cardContent}>
        <h3>{title}</h3>

        <p>{description}</p>

        <div className={styles.technologies}>
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className={styles.cardFooter}>
        <Link to={`/projects/${id}`} className={styles.detailsLink}>
          View Details <span>↗</span>
        </Link>

        <div className={styles.externalLinks}>
          {github && (
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}

          {demo && (
            <a href={demo} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
