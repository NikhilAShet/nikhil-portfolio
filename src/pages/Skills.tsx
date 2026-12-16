
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Database,
  Wrench,
  Award,
  GraduationCap,
  Sparkles,
  Terminal,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    subtitle: "Building the logic",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Creating user experiences",
    icon: Globe,
    skills: ["HTML", "CSS", "React.js", "TypeScript"],
  },
  {
    number: "03",
    title: "Backend & Database",
    subtitle: "Working behind the scenes",
    icon: Database,
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Spring Boot",
      "MySQL",
    ],
  },
  {
    number: "04",
    title: "Tools & Technologies",
    subtitle: "Development toolkit",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

const certifications = [
  
  {
    number: "01",
    name: "Python Programming",
    description: "Programming concepts and Python fundamentals.",
  },
  {
    number: "02",
    name: "Java Programming",
    description: "Object-oriented programming and Java fundamentals.",
  },
  {
    number: "03",
    name: "AI Certificate Course",
    description: "Successfully completed with A+ grade.",
  },
  {
    number: "04",
    name: "Infosys Foundation Finishing School",
    description: "Finishing School for Employability Program.",
  },
];

export default function Skills() {
  return (
    <main className="page-shell skills-page">

      {/* PAGE INTRO */}
      <section className="page-hero">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h1>
          Skills & <span>technologies.</span>
        </h1>
        <p className="page-intro">
          A collection of programming languages, frameworks and
          tools I use while learning, experimenting and developing
          software applications.
        </p>
      </section>

      {/* SKILL HIGHLIGHT */}
      <motion.section
        className="skills-highlight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="skills-highlight-icon">
          <Terminal size={30} />
        </div>

        <div>
          <p className="eyebrow">MY TECHNICAL TOOLKIT</p>
          <h2>Learning. Building. Improving.</h2>
          <p>
            I enjoy exploring technologies and applying my knowledge
            through practical projects and hands-on development.
          </p>
        </div>

        <Sparkles className="skills-highlight-sparkle" size={30} />
      </motion.section>

      {/* SKILL CARDS */}
      <section className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -7 }}
            >
              <div className="skill-card-top">
                <div className="skill-icon">
                  <Icon size={28} />
                </div>
                <span>{group.number}</span>
              </div>

              <p className="skill-card-subtitle">
                {group.subtitle}
              </p>

              <h2>{group.title}</h2>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* CERTIFICATIONS */}
      <section className="certificates-section">
        <div className="certificates-heading">
          <div>
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>Certifications & learning.</h2>
            <p className="certificates-intro">
              Learning new concepts and strengthening my technical
              foundation through certifications and training.
            </p>
          </div>

          <Award size={48} />
        </div>

        <div className="certification-list">
          {certifications.map((certificate, index) => (
            <motion.article
              className="certification-item"
              key={certificate.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="certificate-number">
                {certificate.number}
              </span>

              <div className="certificate-info">
                <h3>{certificate.name}</h3>
                <p>{certificate.description}</p>
              </div>

              <GraduationCap
                size={23}
                className="certificate-icon"
              />
            </motion.article>
          ))}
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="skills-bottom">
        <Code2 size={30} />
        <h2>Always curious about what's next.</h2>
        <p>
          Every project is an opportunity to learn something new
          and improve my development skills.
        </p>
      </section>

    </main>
  );
}
