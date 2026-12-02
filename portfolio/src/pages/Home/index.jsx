import About from "../../components/About";
import Contact from "../../components/Contact";
import Hero from "../../components/Hero";
import Projects from "../../components/Projects";
import Skills from "../../components/Skills";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      

      <section id="about"></section>
      <section id="skills"></section>
      <section id="projects"></section>
      <section id="contact"></section>
    </>
  );
}

export default Home;
