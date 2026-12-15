
import { motion } from "framer-motion";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">MY JOURNEY</p>
        <h1>Experience & <span>growth.</span></h1>
        <p className="page-intro">
          Learning through practical development experience,
          collaboration and real-world tasks.
        </p>
      </section>

      <section className="experience-list">
        <motion.article
          className="experience-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="experience-icon">
            <BriefcaseBusiness size={28} />
          </div>

          <div className="experience-content">
            <p className="eyebrow">INTERNSHIP</p>
            <h2>MERN Stack Intern</h2>
            <h3>ISAC – MAHE</h3>
            <span className="experience-duration">1 Month</span>

            <p>
              Gained practical experience in full-stack web development
              using the MERN stack. Worked on application development,
              REST API integration and assigned development tasks.
            </p>

            <div className="skill-tags">
              <span>MongoDB</span>
              <span>Express.js</span>
              <span>React.js</span>
              <span>Node.js</span>
              <span>REST APIs</span>
            </div>
          </div>
        </motion.article>
      </section>

      <div className="experience-note">
        <p>
          Every project and experience is an opportunity to learn,
          collaborate and improve.
        </p>
      </div>
    </main>
  );
}
