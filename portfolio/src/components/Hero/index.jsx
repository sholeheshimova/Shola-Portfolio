
import { Link } from "react-router-dom";
import styles from "./hero.module.css";

import profileImage from "../../assets/images/profile.png"
import cvFile from "../../assets/SholaHashimova_CV.pdf"

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>

        <div className={styles.content}>
          <div className={styles.availability}>
            <span className={styles.dot}></span>
            Available for opportunities
          </div>

          <p className={styles.greeting}>Hello, I'm</p>

          <h1 className={styles.name}>
            Shola <span>Hashimova</span>
          </h1>

          <h2 className={styles.role}>
            Frontend Developer
          </h2>

          <p className={styles.description}>
            I build modern, responsive and user-friendly
            web experiences with a passion for clean code
            and creative solutions.
          </p>

          <div className={styles.buttons}>
            <Link to="/#projects" className={styles.primaryBtn}>
              View My Work <span>↗</span>
            </Link>

            <a
              href={cvFile}
              download
              className={styles.secondaryBtn}
            >
              Download CV <span>↓</span>
            </a>
          </div>

          <div className={styles.socials}>
            <span>Find me on</span>

            <a
              href="https://github.com/sholeheshimova"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <div className={styles.glow}></div>

          <div className={styles.imageFrame}>
            <img
              src={profileImage}
              alt="Shola Hashimova - Frontend Developer"
              className={styles.profileImage}
            />
          </div>

          <div className={styles.floatingCard}>
            <span>✦</span>
            <div>
              <strong>Creative Mind</strong>
              <p>Building digital experiences</p>
            </div>
          </div>
        </div>

      </div>

      <div className={styles.scrollIndicator}>
        <span></span>
        Scroll to explore
      </div>
    </section>
  );
}

export default Hero;
