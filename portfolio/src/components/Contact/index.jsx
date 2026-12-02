
import { useState } from "react";
import styles from "./contact.module.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>GET IN TOUCH</span>
          <h2>Let's Work <span>Together</span></h2>
          <p>
            Have a project in mind or an opportunity to discuss?
            I'd love to hear from you.
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.info}>
            <h3>Let's connect</h3>

            <p>
              I'm always open to discussing new projects,
              creative ideas, and opportunities to grow.
            </p>

            <div className={styles.infoItem}>
              <span className={styles.icon}>✉</span>
              <div>
                <span>Email</span>
                <a href="mailto:solhsimova@gmail.com">
                  solhsimova@gmail.com
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>⌘</span>
              <div>
                <span>GitHub</span>
                <a
                  href="https://github.com/sholeheshimova"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/sholeheshimova
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>in</span>
              <div>
                <span>LinkedIn</span>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect with me
                </a>
              </div>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message <span>↗</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
