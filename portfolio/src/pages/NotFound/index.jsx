
import { Link } from "react-router-dom";
import styles from "./notFound.module.css";

function NotFound() {
  return (
    <section className={styles.notFound}>
      <div className={styles.container}>
        <span className={styles.errorCode}>404</span>

        <h1>Page Not Found</h1>

        <p>
          Oops! The page you're looking for doesn't exist
          or may have been moved.
        </p>

        <Link to="/" className={styles.homeBtn}>
          Back to Home <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
