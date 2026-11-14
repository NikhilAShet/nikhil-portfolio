import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Database, BrainCircuit, Globe2, Layers3, ExternalLink, Download,
  GraduationCap, BriefcaseBusiness, Sparkles, Terminal, Send
} from "lucide-react";

const profile = {
  name: "Nikhil A Shet",
  role: "Computer Science Engineering Student",
  intro: "I build thoughtful digital experiences and practical software solutions.",
  github: "https://github.com/NikhilAShet/",
  linkedin: "https://linkedin.com/in/nikhil-a-shet-5b4297324",
};

const projects = [
  {
    number: "01",
    name: "QueryNest AI",
    type: "AI · NLP · Streamlit",
    description: "An AI-powered document assistant that lets users ask questions about uploaded documents and find relevant answers from their content.",
    tags: ["Python", "Streamlit", "NLP", "PyMuPDF"],
    accent: "violet",
    link: "https://github.com/NikhilAShet/",
  },
  {
    number: "02",
    name: "Unlink AI",
    type: "AI · Student Support Platform",
    description: "A student-focused platform concept designed to make it easier to discover useful information, projects and opportunities with intelligent assistance.",
    tags: ["React", "TypeScript", "Spring Boot", "MongoDB", "Gemini AI"],
    accent: "cyan",
    link: "https://github.com/NikhilAShet/",
  },
  {
    number: "03",
    name: "Vision Technologies Website",
    type: "Full-stack Web Development",
    description: "A company website with service, internship and contact sections, supported by backend APIs and database integration.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    accent: "pink",
    link: "https://github.com/NikhilAShet/",
  },
  {
    number: "04",
    name: "Google Meet Important Questions",
    type: "Browser Extension",
    description: "A Chrome extension concept that helps capture and highlight important questions shared in Google Meet chat.",
    tags: ["JavaScript", "Chrome Extension", "Manifest V3"],
    accent: "orange",
    link: "https://github.com/NikhilAShet/",
  },
  {
    number: "05",
    name: "Smoke & Fire Detection System",
    type: "Embedded Systems",
    description: "A prototype that uses an ESP32 and MQ-2 sensor to detect smoke and support early fire alerts.",
    tags: ["ESP32", "MQ-2", "Embedded C"],
    accent: "green",
    link: "https://github.com/NikhilAShet/",
  },
];

const skills = [
  { title: "Languages", icon: Code2, items: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "Frontend", icon: Globe2, items: ["HTML", "CSS", "React.js", "TypeScript"] },
  { title: "Backend", icon: Layers3, items: ["Node.js", "Express.js", "Spring Boot", "REST APIs"] },
  { title: "Data & Tools", icon: Database, items: ["MongoDB", "MySQL", "Git", "Postman"] },
  { title: "Interests", icon: BrainCircuit, items: ["Artificial Intelligence", "NLP", "Data Science", "Problem Solving"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};

function SectionTitle({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}<span className="dot">.</span></h2>
    {note && <p>{note}</p>}
  </motion.div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("your-email@example.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const navItems = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">N.</span><span>NIKHIL<span className="brand-muted"> / PORTFOLIO</span></span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
              <span className="pulse" /> OPEN TO LEARNING & OPPORTUNITIES
            </motion.div>
            <motion.p className="hero-kicker" initial="hidden" animate="visible" variants={fadeUp}>HELLO, I'M</motion.p>
            <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .1 }}>
              Nikhil<br /><span className="gradient-text">A Shet.</span>
            </motion.h1>
            <motion.h2 initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .2 }}>Building ideas into <span>digital experiences.</span></motion.h2>
            <motion.p className="hero-description" initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .3 }}>
              Computer Science Engineering student passionate about software development, AI and solving real-world problems through technology.
            </motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .4 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <Mail size={16} /></a>
            </motion.div>
            <motion.div className="social-row" initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .5 }}>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <span className="social-divider" /> <span className="location-label">Based in Karnataka, India</span>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .2 }}>
            <div className="art-grid" />
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="card-top"><span>PROFILE_001</span><span className="card-live">● ONLINE</span></div>
              <div className="avatar"><span>NS</span><div className="avatar-ring" /></div>
              <div className="profile-name">Nikhil A Shet</div>
              <div className="profile-role">Developer in progress<span className="typing-cursor">_</span></div>
              <div className="profile-divider" />
              <div className="code-line"><span>01</span><b>const</b> focus = <i>"Build & learn"</i>;</div>
              <div className="code-line"><span>02</span><b>const</b> mindset = <i>"Keep creating"</i>;</div>
              <div className="code-line"><span>03</span><b>return</b> <em>impact</em>;</div>
              <div className="card-bottom"><Terminal size={13} /> CRAFTING THE NEXT THING</div>
            </div>
            <div className="floating-chip chip-ai"><Sparkles size={15} /> AI + NLP</div>
            <div className="floating-chip chip-code"><Code2 size={15} /> FULL-STACK</div>
            <div className="hero-index">01 — INTRODUCTION</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Builder by choice." note="A quick introduction to the person behind the code." />
          <div className="about-grid">
            <motion.div className="about-main glass-panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="panel-symbol">✳</span>
              <h3>Turning curiosity<br />into <span className="gradient-text">creation.</span></h3>
              <p>I'm Nikhil, a Computer Science Engineering student at Srinivas University Institute of Engineering and Technology. I enjoy exploring how technology works and using it to create useful applications.</p>
              <p>My interests span full-stack development, artificial intelligence and natural language processing. I believe in learning by building, improving through feedback and keeping the user at the centre of every solution.</p>
              <div className="about-tags"><span>Always learning</span><span>Problem solver</span><span>Team collaborator</span></div>
            </motion.div>
            <motion.div className="education-card glass-panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: .12 }}>
              <div className="card-icon"><GraduationCap /></div><span className="eyebrow">EDUCATION</span>
              <h3>B.Tech — Computer Science & Engineering</h3>
              <p>Srinivas University Institute of Engineering and Technology</p>
              <div className="education-meta"><strong>8.60 CGPA</strong><span>2023 — 2027</span></div>
              <div className="mini-line"><span /></div>
              <small>Currently pursuing undergraduate studies</small>
            </motion.div>
          </div>
        </section>

        <section className="section-wrap" id="skills">
          <SectionTitle eyebrow="WHAT I WORK WITH" title="Tools in my toolkit." note="Technologies I use, explore and keep improving." />
          <div className="skills-grid">
            {skills.map((group, index) => {
              const Icon = group.icon;
              return <motion.div className="skill-card glass-panel" key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * .07 }}>
                <div className="skill-card-head"><div className="card-icon"><Icon size={19} /></div><span>0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.div>;
            })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Things I've been building." note="A selection of projects where ideas meet implementation." />
          <div className="project-list">
            {projects.map((project, index) => <motion.article className={`project-card ${project.accent}`} key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} transition={{ delay: index * .06 }}>
              <div className="project-number">{project.number}</div>
              <div className="project-content"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><ArrowUpRight /></a>
              <div className="project-glow" />
            </motion.article>)}
          </div>
          <p className="project-footnote">More experiments and code on <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={13} /></a>.</p>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionTitle eyebrow="MY JOURNEY" title="Learning beyond the classroom." note="Experience that has helped me grow as a developer and professional." />
          <div className="timeline">
            <motion.div className="timeline-item" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-card glass-panel"><div className="timeline-top"><span className="eyebrow">INTERNSHIP</span><span className="timeline-date">1 MONTH</span></div><h3>MERN Stack Intern</h3><h4>ISAC — MAHE</h4><p>Worked on MERN stack application development, REST APIs and frontend-backend integration while contributing to practical development tasks.</p><div className="project-tags"><span>MongoDB</span><span>Express.js</span><span>React</span><span>Node.js</span></div></div>
            </motion.div>
            <motion.div className="timeline-item" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: .1 }}>
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-card glass-panel"><div className="timeline-top"><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><span className="timeline-date">1 YEAR 2 MONTHS</span></div><h3>Accountant</h3><h4>Triangle Technologies</h4><p>Handled invoice processing, billing and payment tracking, and maintained accounting records and vouchers using Tally ERP 9, GST Prime and MS Excel.</p><div className="project-tags"><span>Tally ERP 9</span><span>GST Prime</span><span>MS Excel</span></div></div>
            </motion.div>
          </div>
        </section>

        <section className="section-wrap certification-section">
          <SectionTitle eyebrow="MILESTONES" title="Learning, one skill at a time." />
          <div className="cert-grid">
            {["AWS Academy Cloud Foundations", "Python Programming", "Java Programming"].map((cert, i) => <motion.div className="cert-card glass-panel" key={cert} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }}><span className="cert-index">0{i + 1}</span><Sparkles size={18} /><h3>{cert}</h3><span className="cert-label">CERTIFICATION</span></motion.div>)}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
            <h2>Let's make something<br /><span className="gradient-text">meaningful.</span></h2>
            <p>I'm always open to connecting, learning and exploring exciting opportunities. Feel free to reach out.</p>
            <div className="contact-actions">
              <button className="button button-primary" onClick={copyEmail}><Mail size={16} /> {copied ? "Email copied!" : "Copy email"} <span className="button-arrow"><ArrowUpRight size={15} /></span></button>
              <a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            </div>
            <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">N.</span><span>NIKHIL<span className="brand-muted"> / PORTFOLIO</span></span></a><span>Designed & built with curiosity.</span><span>© {new Date().getFullYear()} Nikhil A Shet</span></footer>
    </div>
  );
}