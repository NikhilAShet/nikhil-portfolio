
import { motion } from "framer-motion";
import { Code2, Globe, Database, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    skills: ["HTML", "CSS", "React.js", "TypeScript"],
  },
  {
    title: "Backend & Database",
    icon: Database,
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h1>Skills & <span>technologies.</span></h1>
        <p className="page-intro">
          Technologies and tools I use while learning, experimenting
          and developing software applications.
        </p>
      </section>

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
            >
              <Icon size={30} />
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

      <section className="certificates-section">
        <p className="eyebrow">CONTINUOUS LEARNING</p>
        <h2>Certifications & learning</h2>
        <ul>
          
          <li>Python Programming</li>
          <li>Java Programming</li>
          <li>AI Certificate Course – A+ Grade</li>
          <li>Infosys Foundation Finishing School for Employability Program</li>
        </ul>
      </section>
    </main>
  );
}
