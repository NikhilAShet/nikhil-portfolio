
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Download,
  Code2,
} from "lucide-react";
import { Link } from "react-router-dom";

const roles = [
  "Computer Science Engineering Student",
  "Aspiring Software Developer",
  "Full Stack Development Enthusiast",
];

export default function Home() {
  return (
    <main className="home-page">
      {/* HERO SECTION */}
      <section className="home-hero section-wrap">
        <motion.div
          className="home-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1 className="home-title">
            Nikhil <span>A Shet.</span>
          </h1>

          <div className="home-role-list">
            {roles.map((role, index) => (
              <motion.h2
                key={role}
                className="home-subtitle"
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [12, 0, 0, -12],
                }}
                transition={{
                  duration: 4.5,
                  delay: index * 4.5,
                  repeat: Infinity,
                  repeatDelay: 9,
                }}
              >
                {role}
              </motion.h2>
            ))}
          </div>

          <p className="home-description">
            I enjoy turning ideas into digital experiences. I'm interested
            in software development, full-stack technologies and artificial
            intelligence. I love learning new skills, solving problems and
            building useful applications.
          </p>

          <div className="home-buttons">
            <Link to="/projects" className="primary-button">
              Explore My Work <ArrowUpRight size={19} />
            </Link>

            <Link to="/contact" className="secondary-button">
              Contact Me <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="home-extra-actions">
            <a
              href="/resume.pdf"
              download="Nikhil_A_Shet_Resume.pdf"
              className="resume-button"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="home-socials">
            <a
              href="https://github.com/NikhilAShet/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>

            <a
              href="https://linkedin.com/in/nikhil-a-shet-5b4297324"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nikhilshet299%40gmail.com&su=Portfolio%20Enquiry"
              target="_blank"
              rel="noreferrer"
              aria-label="Email Me"
              title="Email Me"
            >
              <Mail size={20} />
            </a>

            <span>KARNATAKA, INDIA</span>
          </div>
        </motion.div>

        <motion.div
          className="home-image-area"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="home-image-decoration" />

          <div className="home-image-frame">
            <img
              className="home-image"
              src="/images/profile.png"
              alt="Nikhil A Shet"
            />
          </div>

          <motion.div
            className="home-floating-card"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles size={19} />
            <span>CURIOUS MIND. CREATIVE THINKER.</span>
          </motion.div>

          <div className="home-image-caption">
            <Code2 size={17} />
            <span>BUILDING. LEARNING. IMPROVING.</span>
          </div>
        </motion.div>
      </section>

      {/* QUICK HIGHLIGHTS */}
      <section className="home-highlights section-wrap">
        <div className="highlight-item">
          <span className="highlight-number">2027</span>
          <p>Graduating Year</p>
        </div>

        <div className="highlight-item">
          <span className="highlight-number">8.60</span>
          <p>Current CGPA</p>
        </div>

        <div className="highlight-item">
          <span className="highlight-number">07</span>
          <p>Projects Showcased</p>
        </div>

        <div className="highlight-item">
          <span className="highlight-number">01</span>
          <p>Internship Experience</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="home-intro section-wrap">
        <div className="home-intro-heading">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>
          <h2>
            Developer in progress.
            <em> Creator by curiosity.</em>
          </h2>
        </div>

        <div className="home-intro-right">
          <p>
            I am pursuing Computer Science Engineering at Srinivas
            University. Through academic projects, practical learning
            and internship experience, I am continuously developing
            my technical skills and exploring how technology can
            solve real-world problems.
          </p>

          <Link to="/about" className="text-link">
            MORE ABOUT ME <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="home-featured section-wrap">
        <div className="featured-heading">
          <div>
            <p className="eyebrow">A SELECTION OF MY WORK</p>
            <h2>Things I've <em>created.</em></h2>
          </div>

          <Link to="/projects" className="text-link">
            ALL PROJECTS <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="featured-projects">
          <Link to="/projects/querynest-ai" className="featured-project">
            <span>01 / AI & NLP</span>
            <h3>QueryNest AI</h3>
            <p>Intelligent document question answering.</p>
            <ArrowUpRight size={23} />
          </Link>

          <Link to="/projects/unlink-ai" className="featured-project">
            <span>02 / WEB & AI</span>
            <h3>Unlink AI</h3>
            <p>Connecting students with information and opportunities.</p>
            <ArrowUpRight size={23} />
          </Link>

          <Link to="/projects/booknest" className="featured-project">
            <span>03 / WEB DEVELOPMENT</span>
            <h3>BookNest</h3>
            <p>An online bookstore with shopping and order features.</p>
            <ArrowUpRight size={23} />
          </Link>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta section-wrap">
        <p className="eyebrow">HAVE AN OPPORTUNITY?</p>
        <h2>
          Let's build something
          <em> meaningful.</em>
        </h2>
        <Link to="/contact" className="primary-button">
          Let's Connect <ArrowUpRight size={19} />
        </Link>
      </section>

      <div className="home-scroll-hint">
        <ArrowDown size={16} />
        <span>KEEP EXPLORING</span>
      </div>
    </main>
  );
}
