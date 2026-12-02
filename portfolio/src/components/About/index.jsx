
import styles from "./about.module.css";

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>GET TO KNOW ME</span>
          <h2>About <span>Me</span></h2>
        </div>

        <div className={styles.content}>
          <div className={styles.text}>
            <h3>Turning ideas into digital experiences.</h3>

            <p>
              I'm Shola Hashimova, a Frontend Developer passionate
              about creating modern, responsive, and user-friendly
              web applications.
            </p>

            <p>
              I enjoy working with JavaScript and React, transforming
              ideas into functional and visually appealing interfaces.
              I pay attention to clean code, reusable components,
              and thoughtful user experiences.
            </p>

            <p>
              I'm always curious to learn new technologies, improve
              my skills, and take on new challenges. I believe every
              project is an opportunity to grow and create something
              meaningful.
            </p>
          </div>

          <div className={styles.info}>
            <div className={styles.infoCard}>
              <span>01</span>
              <h4>Clean Code</h4>
              <p>Writing organized and maintainable code.</p>
            </div>

            <div className={styles.infoCard}>
              <span>02</span>
              <h4>Responsive Design</h4>
              <p>Creating experiences for every screen size.</p>
            </div>

            <div className={styles.infoCard}>
              <span>03</span>
              <h4>Continuous Growth</h4>
              <p>Learning, experimenting, and improving every day.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
