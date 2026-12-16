
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  ArrowUpRight,
  Code2,
  Database,
  Workflow,
  Rocket,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const responsibilities = [
  "Worked on full-stack web application development using the MERN stack.",
  "Gained practical exposure to building and integrating REST APIs.",
  "Worked with frontend and backend technologies during development tasks.",
  "Collaborated on assigned tasks and gained experience with practical development workflows.",
];

const technologies = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "REST APIs",
];

const learning = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Practical exposure to building application interfaces using React.",
  },
  {
    icon: Database,
    title: "Backend & Database",
    description: "Understanding backend development and working with MongoDB.",
  },
  {
    icon: Workflow,
    title: "API Integration",
    description: "Learning how frontend and backend components communicate through REST APIs.",
  },
];

export default function Experience() {
  return (
    <main className="page-shell experience-page">

      {/* INTRODUCTION */}
      <section className="page-hero">
        <p className="eyebrow">MY JOURNEY</p>
        <h1>
          Experience & <span>growth.</span>
        </h1>
        <p className="page-intro">
          Building practical knowledge through internship experience,
          hands-on development, collaboration and continuous learning.
        </p>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="experience-timeline-section">
        <div className="experience-section-heading">
          <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
          <h2>Where I gained <span>experience.</span></h2>
        </div>

        <motion.article
          className="experience-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="experience-card-left">
            <div className="experience-icon">
              <BriefcaseBusiness size={30} />
            </div>
            <span className="experience-line" />
          </div>

          <div className="experience-content">
            <div className="experience-card-heading">
              <div>
                <p className="eyebrow">INTERNSHIP</p>
                <h2>MERN Stack Intern</h2>
                <h3>ISAC – MAHE</h3>
              </div>

              <span className="experience-duration">1 Month</span>
            </div>

            <p className="experience-description">
              Gained practical experience in full-stack web development
              using the MERN stack. Worked on application development,
              REST API integration and assigned development tasks.
            </p>

            <div className="experience-responsibilities">
              <h4>Experience & responsibilities</h4>

              {responsibilities.map((item) => (
                <div className="responsibility-item" key={item}>
                  <CheckCircle2 size={18} />
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className="experience-technologies">
              <h4>Technologies used</h4>
              <div className="skill-tags">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </section>

      {/* LEARNING HIGHLIGHTS */}
      <section className="experience-learning">
        <div className="experience-section-heading">
          <p className="eyebrow">WHAT I GAINED</p>
          <h2>Key learning areas.</h2>
        </div>

        <div className="experience-learning-grid">
          {learning.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="experience-learning-card"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CLOSING */}
      <section className="experience-bottom">
        <div className="experience-bottom-icon">
          <Rocket size={30} />
        </div>
        <p className="eyebrow">WHAT'S NEXT</p>
        <h2>Turning experience into better opportunities.</h2>
        <p>
          I look forward to applying what I have learned,
          taking on new challenges and growing as a developer.
        </p>
        <Link to="/projects" className="primary-button">
          Explore My Projects <ArrowUpRight size={18} />
        </Link>
      </section>

    </main>
  );
}
