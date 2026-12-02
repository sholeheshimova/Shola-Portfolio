
import { Link } from "react-router-dom";
import styles from "./footer.module.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              SHOLA<span>.</span>
            </Link>

            <p>
              Building modern digital experiences
              with creativity and clean code.
            </p>
          </div>

          <div className={styles.navigation}>
            <h4>Quick Links</h4>

            <div className={styles.navLinks}>
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={`/#${link.id}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.socials}>
            <h4>Connect With Me</h4>

            <a
              href="https://github.com/sholeheshimova"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:solhsimova@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {currentYear} Shola Hashimova. All rights reserved.</p>

          <p>
            Designed & Built with <span>♥</span> by Shola
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
