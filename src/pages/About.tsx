
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Code2, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h1>More than just <span>code.</span></h1>
        <p className="page-intro">
          I'm Nikhil A Shet, a Computer Science Engineering student who enjoys
          learning new technologies and turning ideas into useful digital
          experiences.
        </p>
      </section>

      <section className="about-layout">
        <motion.div
          className="about-main"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Curious mind. <span>Creative approach.</span></h2>
          <p>
            I am pursuing my B.Tech in Computer Science and Engineering at
            Srinivas University Institute of Engineering and Technology.
            I am interested in software development, web technologies and
            artificial intelligence.
          </p>
          <p>
            Through academic projects and internship experience, I have
            explored building web applications, working with databases and
            developing solutions to practical problems.
          </p>
          <p>
            I believe in learning by building, improving through practice and
            staying open to new ideas.
          </p>

          <Link to="/contact" className="text-link">
            Let's connect <ArrowUpRight size={18} />
          </Link>
        </motion.div>

        <div className="about-cards">
          <article className="about-card">
            <GraduationCap size={28} />
            <p className="eyebrow">EDUCATION</p>
            <h3>B.Tech – Computer Science</h3>
            <p>Srinivas University Institute of Engineering and Technology</p>
            <span>2023 – 2027 · CGPA 8.60</span>
          </article>

          <article className="about-card">
            <Code2 size={28} />
            <p className="eyebrow">INTERESTS</p>
            <h3>Software Development</h3>
            <p>Web development, programming, databases and modern technologies.</p>
          </article>

          <article className="about-card">
            <Lightbulb size={28} />
            <p className="eyebrow">MY APPROACH</p>
            <h3>Learn. Build. Improve.</h3>
            <p>Exploring ideas, solving problems and continuously improving my skills.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
