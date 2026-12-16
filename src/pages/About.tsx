
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Lightbulb,
  Target,
  BookOpen,
  Laptop,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const education = [
  {
    period: "2023 – 2027",
    level: "Bachelor of Technology",
    course: "Computer Science and Engineering",
    institution: "Srinivas University Institute of Engineering and Technology",
    result: "CGPA: 8.60",
  },
  {
    period: "PUC",
    level: "Pre-University Education",
    course: "MGM PU College, Udupi",
    institution: "Karnataka, India",
    result: "78.5%",
  },
  {
    period: "SSLC",
    level: "Secondary School Education",
    course: "GHPS Volakadu, Udupi",
    institution: "Karnataka, India",
    result: "87.8%",
  },
];

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description:
      "Exploring software and web development through practical projects.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Enjoying challenges and finding practical ways to solve problems.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Learning new technologies and strengthening my technical knowledge.",
  },
];

export default function About() {
  return (
    <main className="page-shell about-page">

      {/* INTRODUCTION */}
      <section className="page-hero">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h1>
          More than just <span>code.</span>
        </h1>
        <p className="page-intro">
          I'm Nikhil A Shet, a Computer Science Engineering student
          interested in software development, web technologies and
          artificial intelligence. I enjoy turning ideas into useful
          digital experiences.
        </p>
      </section>

      {/* PROFILE */}
      <section className="about-profile">
        <motion.div
          className="about-profile-main"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>
            Curious mind.
            <span> Creative approach.</span>
          </h2>

          <p>
            I am pursuing my B.Tech in Computer Science and Engineering
            at Srinivas University Institute of Engineering and Technology.
            My interests include software development, web technologies,
            databases and artificial intelligence.
          </p>

          <p>
            Through academic projects and internship experience, I have
            explored building web applications, working with databases,
            integrating APIs and developing solutions to practical problems.
          </p>

          <p>
            I believe in learning by building, improving through practice
            and staying open to new ideas. My goal is to grow as a software
            developer while contributing to meaningful projects.
          </p>

          <Link to="/contact" className="text-link">
            Let's connect <ArrowUpRight size={18} />
          </Link>
        </motion.div>

        <motion.div
          className="about-profile-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="about-profile-symbol">
            <Code2 size={45} />
          </div>
          <p className="eyebrow">MY PERSONAL APPROACH</p>
          <h3>Learn something. Build something. Get better.</h3>
          <p>
            Every new challenge is a chance to gain experience,
            improve my skills and discover better ways to create.
          </p>
          <div className="about-profile-footer">
            <Sparkles size={17} />
            <span>ALWAYS GROWING</span>
          </div>
        </motion.div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="about-highlights">
        <div className="about-section-heading">
          <p className="eyebrow">WHAT DRIVES ME</p>
          <h2>Things I value.</h2>
        </div>

        <div className="about-highlights-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="about-highlight-card"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <Icon size={29} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* EDUCATION TIMELINE */}
      <section className="education-section">
        <div className="about-section-heading">
          <p className="eyebrow">MY ACADEMIC JOURNEY</p>
          <h2>Education & <span>learning.</span></h2>
          <p>
            The academic journey that helped build my foundation.
          </p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <motion.article
              className="education-item"
              key={item.level}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="education-marker">
                <GraduationCap size={21} />
              </div>

              <div className="education-content">
                <span className="education-period">{item.period}</span>
                <h3>{item.level}</h3>
                <h4>{item.course}</h4>
                <p>{item.institution}</p>
                <span className="education-result">{item.result}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="about-bottom">
        <div className="about-bottom-icon">
          <Target size={30} />
        </div>
        <p className="eyebrow">LOOKING AHEAD</p>
        <h2>Focused on learning and building what's next.</h2>
        <p>
          I look forward to applying my knowledge, gaining industry
          experience and growing through new opportunities.
        </p>
        <Link to="/projects" className="primary-button">
          Explore My Projects <ArrowUpRight size={18} />
        </Link>
      </section>

    </main>
  );
}
