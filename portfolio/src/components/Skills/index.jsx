import styles from "./skills.module.css";
import skillGroups from "../../mock/skills";

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>MY EXPERTISE</span>
          <h2>
            Technical <span>Skills</span>
          </h2>
          <p>
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <div className={styles.skillGroup} key={group.title}>
              <h3>{group.title}</h3>

              <div className={styles.skillList}>
                {group.skills.map((skill) => (
                  <div className={styles.skillItem} key={skill}>
                    <span className={styles.skillDot}></span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;