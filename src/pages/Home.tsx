
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero section-wrap">

        <motion.div
          className="home-content"
          initial={{ opacity: 0, y: 30 }}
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

          <h2 className="home-subtitle">
            Computer Science Engineering Student
          </h2>

          <p className="home-description">
            I enjoy turning ideas into digital experiences.
            I'm interested in software development, web technologies
            and artificial intelligence. I love learning new skills
            and building useful applications.
          </p>

          <div className="home-buttons">
            <Link to="/projects" className="primary-button">
              Explore My Work <ArrowUpRight size={19} />
            </Link>

            <Link to="/contact" className="secondary-button">
              Contact Me <ArrowUpRight size={18} />
            </Link>
          </div>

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

            <span>KARNATAKA, INDIA</span>
          </div>
        </motion.div>

        <motion.div
          className="home-image-area"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="home-image-frame">
            <img
              className="home-image"
              src="/images/profile.png"
              alt="Nikhil A Shet"
            />
          </div>

          <div className="image-caption">
            <Sparkles size={18} />
            <span>CURIOUS MIND. CREATIVE THINKER.</span>
          </div>
        </motion.div>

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
            I believe every great idea starts with curiosity.
            Through projects and hands-on experience, I'm continuously
            developing my skills and exploring how technology can
            make a difference.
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

          <Link to="/projects" className="featured-project">
            <span>01 / AI & NLP</span>
            <h3>QueryNest AI</h3>
            <p>Intelligent document question answering.</p>
            <ArrowUpRight size={23} />
          </Link>

          <Link to="/projects" className="featured-project">
            <span>02 / WEB & AI</span>
            <h3>Unlink AI</h3>
            <p>Connecting students with opportunities.</p>
            <ArrowUpRight size={23} />
          </Link>

          <Link to="/projects" className="featured-project">
            <span>03 / WEB DEVELOPMENT</span>
            <h3>Personal Portfolio</h3>
            <p>A creative space for my development journey.</p>
            <ArrowUpRight size={23} />
          </Link>

        </div>
      </section>

    </main>
  );
}
