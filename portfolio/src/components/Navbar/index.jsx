import { useState } from "react";
import styles from "./navbar.module.css"
import { Link, useLocation } from "react-router-dom";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  function handleScroll(id) {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }
    return (
        <>
       <header className={styles.header}>
      <nav className={styles.navbar}>
        <Link to="/" className={styles.logo}>
          SHOLA<span>.</span>
        </Link>

        <ul
          className={`${styles.navLinks} ${
            menuOpen ? styles.active : ""
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleScroll(link.id)}
                className={styles.navLink}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>

        <button
          className={styles.contactBtn}
          onClick={() => handleScroll("contact")}
        >
          Let's Talk <span>↗</span>
        </button>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>
    </header>
        </>
    )
}

export default Navbar