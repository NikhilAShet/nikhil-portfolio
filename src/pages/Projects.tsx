
import { motion } from "framer-motion";
import { Layers } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "QueryNest AI",
    category: "AI / NLP",
    description:
      "An AI-powered document question-answering application that helps users find relevant information from uploaded documents.",
    technologies: ["Python", "Streamlit", "NLP", "PyMuPDF"],
  },
  {
    number: "02",
    name: "Unlink AI",
    category: "AI / Web Application",
    description:
      "A student-focused platform designed to help students connect with seniors and discover useful information and opportunities.",
    technologies: ["React", "TypeScript", "Spring Boot", "MongoDB", "Gemini AI"],
  },
  {
    number: "03",
    name: "Vision Technologies Website",
    category: "Full Stack Development",
    description:
      "A website developed during an internship, featuring service, internship and contact sections with backend and database integration.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    number: "04",
    name: "BookNest",
    category: "Web Application",
    description:
      "An online bookstore where users can explore and search books, filter by category, register, log in, manage their shopping cart and place orders. Includes an admin page for book management.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
  },
  {
    number: "05",
    name: "Expense Tracker",
    category: "Web Application",
    description:
      "An expense tracking project focused on organizing income and expenses through a simple application interface.",
    technologies: ["Web Development"],
  },
  {
    number: "06",
    name: "Personal Portfolio",
    category: "Frontend Development",
    description:
      "A personal portfolio website showcasing my background, technical skills, projects and experience.",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
  },
  {
    number: "07",
    name: "Smoke & Fire Detection System",
    category: "IoT Project",
    description:
      "A detection system developed using sensors and an ESP32 to identify smoke and fire conditions.",
    technologies: ["ESP32", "MQ-2 Sensor"],
  },
];

export default function Projects() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">SELECTED WORK</p>
        <h1>Ideas into <span>projects.</span></h1>
        <p className="page-intro">
          A collection of academic, personal and development projects
          that reflect my learning and interests.
        </p>
      </section>

      <section className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <div className="project-top">
              <span>{project.number} / 07</span>
              <Layers size={23} />
            </div>

            <p className="eyebrow">{project.category}</p>
            <h2>{project.name}</h2>
            <p className="project-description">{project.description}</p>

            <div className="skill-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </section>
    </main>
  );
}
