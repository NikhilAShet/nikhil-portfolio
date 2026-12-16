
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Users,
  Globe,
  BookOpen,
  Wallet,
  Monitor,
  Flame,
  ArrowUpRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    slug: "querynest-ai",
    name: "QueryNest AI",
    category: "AI / NLP",
    group: "AI & Web",
    icon: BrainCircuit,
    visual: "querynest",
    description:
      "An AI-powered document question-answering application that helps users find relevant information from uploaded documents.",
    technologies: ["Python", "Streamlit", "NLP", "PyMuPDF"],
  },
  {
    number: "02",
    slug: "unlink-ai",
    name: "Unlink AI",
    category: "AI / Web Application",
    group: "AI & Web",
    icon: Users,
    visual: "unlink",
    description:
      "A student-focused platform designed to help students connect with seniors and discover useful information and opportunities.",
    technologies: ["React", "TypeScript", "Spring Boot", "MongoDB", "Gemini AI"],
  },
  {
    number: "03",
    slug: "vision-technologies",
    name: "Vision Technologies Website",
    category: "Full Stack Development",
    group: "AI & Web",
    icon: Globe,
    visual: "vision",
    description:
      "A website developed during an internship, featuring service, internship and contact sections with backend and database integration.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    number: "04",
    slug: "booknest",
    name: "BookNest",
    category: "Online Bookstore",
    group: "Web Apps",
    icon: BookOpen,
    visual: "booknest",
    description:
      "An online bookstore where users can explore books, manage shopping carts and place orders. Includes an admin page for book management.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
  },
  {
    number: "05",
    slug: "expense-tracker",
    name: "Expense Tracker",
    category: "Web Application",
    group: "Web Apps",
    icon: Wallet,
    visual: "expense",
    description:
      "An expense tracking project focused on organizing income and expenses through a simple application interface.",
    technologies: ["Web Development"],
  },
  {
    number: "06",
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    category: "Frontend Development",
    group: "Web Apps",
    icon: Monitor,
    visual: "portfolio",
    description:
      "A personal portfolio website showcasing my background, technical skills, projects and experience.",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
  },
  {
    number: "07",
    slug: "smoke-fire-detection",
    name: "Smoke & Fire Detection System",
    category: "IoT Project",
    group: "IoT",
    icon: Flame,
    visual: "smoke",
    description:
      "A detection system developed using sensors and an ESP32 to identify smoke and fire conditions.",
    technologies: ["ESP32", "MQ-2 Sensor"],
  },
];

const filters = ["All Projects", "AI & Web", "Web Apps", "IoT"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.group === activeFilter);

  return (
    <main className="page-shell projects-page">

      {/* INTRODUCTION */}
      <section className="page-hero">
        <p className="eyebrow">SELECTED WORK</p>
        <h1>
          Ideas into <span>projects.</span>
        </h1>
        <p className="page-intro">
          A collection of academic, personal and development projects
          that reflect my learning, creativity and interest in technology.
        </p>
      </section>

      {/* PROJECT SUMMARY */}
      <section className="projects-summary">
        <div>
          <Sparkles size={24} />
          <span>MY DEVELOPMENT JOURNEY</span>
        </div>
        <h2>
          <span>07</span> projects. Different ideas. One passion for building.
        </h2>
      </section>

      {/* FILTERS */}
      <section className="projects-filter-section">
        <div className="projects-filter-heading">
          <div>
            <p className="eyebrow">MY WORK</p>
            <h2>Featured projects.</h2>
          </div>
          <span>{filteredProjects.length} PROJECTS</span>
        </div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={
                activeFilter === filter
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* PROJECT CARDS */}
      <motion.section
        className="projects-grid"
        layout
      >
        {filteredProjects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              className="project-card project-card-new"
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -7 }}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="project-card-link"
                aria-label={`View details for ${project.name}`}
              >
                {/* VISUAL PROJECT COVER */}
                <div className={`project-cover ${project.visual}`}>
                  <span className="project-cover-number">
                    PROJECT / {project.number}
                  </span>

                  <div className="project-cover-art">
                    <Icon size={62} strokeWidth={1.4} />
                  </div>

                  <span className="project-cover-label">
                    {project.category}
                  </span>
                </div>

                <div className="project-card-body">
                  <div className="project-top">
                    <span>{project.number} / 07</span>
                    <Layers size={20} />
                  </div>

                  <h2>{project.name}</h2>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="skill-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-view">
                    View Project Details
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </motion.section>

      {/* BOTTOM CTA */}
      <section className="projects-bottom">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let's create something meaningful.</h2>
        <Link to="/contact" className="primary-button">
          Get In Touch <ArrowUpRight size={18} />
        </Link>
      </section>

    </main>
  );
}
