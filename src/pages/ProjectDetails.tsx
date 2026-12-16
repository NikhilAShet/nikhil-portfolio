
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Code2,
  Target,
  Lightbulb,
  Layers,
  Sparkles,
} from "lucide-react";

type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  workflow: string[];
  technologies: string[];
  github: string;
};

const projectDetails: Project[] = [
  {
    slug: "querynest-ai",
    number: "01",
    name: "QueryNest AI",
    category: "AI / NLP",
    tagline: "Ask questions. Discover answers from your documents.",
    overview:
      "QueryNest AI is an AI-powered document question-answering application. Users can upload documents and ask questions to find relevant information without manually searching through every page.",
    problem:
      "Finding specific information in lengthy documents can take time. Users often need to read multiple pages to locate one relevant answer.",
    solution:
      "QueryNest AI processes uploaded PDF documents, divides their content into smaller chunks and uses text-matching techniques to identify relevant information for a user's question.",
    features: [
      "Upload and process PDF documents.",
      "Extract text from documents using PyMuPDF.",
      "Divide document content into manageable chunks.",
      "Ask questions about uploaded documents.",
      "Find relevant information using text matching.",
      "Display answers with source-page information.",
    ],
    workflow: [
      "Upload a PDF document.",
      "Extract its text using PyMuPDF.",
      "Split the extracted text into chunks.",
      "Process the user's question.",
      "Match relevant document content.",
      "Display the answer with its source page.",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "Sentence Transformers",
      "Transformers",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "PyMuPDF",
    ],
    github: "",
  },
  {
    slug: "unlink-ai",
    number: "02",
    name: "Unlink AI",
    category: "AI / Web Application",
    tagline: "Connecting students with seniors and opportunities.",
    overview:
      "Unlink AI is a student-focused platform designed to improve communication between students and seniors. It helps students discover useful information, projects and opportunities through a shared platform.",
    problem:
      "Students may find it difficult to connect with seniors and discover reliable academic guidance and opportunities.",
    solution:
      "The platform provides a place for students to connect, share useful information and discover opportunities, with Gemini AI supporting information discovery.",
    features: [
      "Student-focused platform.",
      "Connect students with seniors.",
      "Discover useful information and opportunities.",
      "Share and explore project-related information.",
      "AI-assisted information discovery.",
    ],
    workflow: [
      "Users access the student platform.",
      "Student and project information is managed through the backend.",
      "MongoDB stores platform information.",
      "Gemini AI supports information discovery.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Spring Boot",
      "REST APIs",
      "MongoDB",
      "Gemini AI",
    ],
    github: "",
  },
  {
    slug: "vision-technologies",
    number: "03",
    name: "Vision Technologies Website",
    category: "Full Stack Development",
    tagline: "A website with frontend and backend integration.",
    overview:
      "A full-stack website developed as part of an internship project. It includes sections for services, internship information and contact details, supported by backend APIs and database integration.",
    problem:
      "A business website needs to present its services and internship information clearly while providing a way for visitors to make contact.",
    solution:
      "Developed a web application with a React frontend, Node.js and Express.js backend, and MongoDB database integration.",
    features: [
      "Service information section.",
      "Internship information section.",
      "Contact section.",
      "Backend API integration.",
      "Database connectivity.",
    ],
    workflow: [
      "Visitors interact with the React frontend.",
      "Frontend requests are handled through backend APIs.",
      "Node.js and Express.js manage backend operations.",
      "MongoDB supports data storage.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    github: "",
  },
  {
    slug: "booknest",
    number: "04",
    name: "BookNest",
    category: "Web Application",
    tagline: "An online bookstore for discovering and ordering books.",
    overview:
      "BookNest is a PHP-based online bookstore where users can browse books, search for titles, explore categories and place orders through an online shopping experience.",
    problem:
      "Finding and purchasing books can be inconvenient when users need to visit multiple physical stores or search through unorganized listings.",
    solution:
      "BookNest provides an online platform for browsing books, managing shopping carts and placing orders. It also includes administrative book management.",
    features: [
      "Browse and search available books.",
      "Filter books by category.",
      "User registration and login.",
      "Add books to a shopping cart.",
      "Checkout and place orders.",
      "Payment method selection.",
      "Student discount option.",
      "Admin dashboard for book management.",
    ],
    workflow: [
      "Users browse or search for books.",
      "Users select books and add them to the cart.",
      "Users proceed to checkout.",
      "Users select a payment method and place an order.",
      "Administrators manage book information through the admin dashboard.",
    ],
    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
    ],
    github: "",
  },
  {
    slug: "expense-tracker",
    number: "05",
    name: "Expense Tracker",
    category: "Web Application",
    tagline: "Organizing income and expenses in one place.",
    overview:
      "An expense tracking project focused on organizing income and expenses through a simple application interface.",
    problem:
      "Keeping track of everyday income and expenses can become difficult without an organized way to record financial activity.",
    solution:
      "The project focuses on providing an application interface for organizing and tracking income and expenses.",
    features: [
      "Income and expense tracking concept.",
      "Organized expense management interface.",
    ],
    workflow: [],
    technologies: ["Web Development"],
    github: "",
  },
  {
    slug: "personal-portfolio",
    number: "06",
    name: "Personal Portfolio",
    category: "Frontend Development",
    tagline: "A digital space to showcase my work and skills.",
    overview:
      "A responsive personal portfolio website created to present my educational background, technical skills, projects and professional experience.",
    problem:
      "A simple resume does not always provide enough space to demonstrate projects, technical abilities and development work.",
    solution:
      "Created a personal website with dedicated pages for profile information, skills, projects, experience and contact details.",
    features: [
      "Dedicated Home and About pages.",
      "Technical skills showcase.",
      "Individual project listings.",
      "Experience and education information.",
      "Contact and social media links.",
      "Light and dark themes.",
      "Responsive page layouts.",
    ],
    workflow: [
      "React renders the website interface.",
      "React Router handles navigation between pages.",
      "TypeScript supports structured development.",
      "CSS handles styling and responsive layouts.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
      "Framer Motion",
      "Lucide React",
    ],
    github: "",
  },
  {
    slug: "smoke-fire-detection",
    number: "07",
    name: "Smoke & Fire Detection System",
    category: "IoT Project",
    tagline: "Sensor-based smoke and fire condition detection.",
    overview:
      "An IoT-based detection project developed using an ESP32 and MQ-2 sensor to identify smoke and fire-related conditions.",
    problem:
      "Smoke and fire conditions need to be identified so that people can respond to potential hazards.",
    solution:
      "The project uses an MQ-2 sensor with an ESP32 to detect smoke-related changes in the surrounding environment.",
    features: [
      "Sensor-based smoke detection.",
      "ESP32-based system.",
      "MQ-2 sensor integration.",
    ],
    workflow: [
      "The MQ-2 sensor monitors the surrounding environment.",
      "The sensor provides readings to the ESP32.",
      "The ESP32 processes the sensor readings.",
    ],
    technologies: ["ESP32", "MQ-2 Sensor"],
    github: "",
  },
];

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();

  const project = projectDetails.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <main className="page-shell project-details-page">
        <h1>Project not found</h1>
        <Link to="/projects" className="project-back-link">
          <ArrowLeft size={18} />
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="page-shell project-details-page">
      <Link to="/projects" className="project-back-link">
        <ArrowLeft size={18} />
        Back to Projects
      </Link>

      <motion.section
        className="project-details-hero"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow">
          PROJECT {project.number} / 07 · {project.category}
        </p>

        <h1>{project.name}</h1>

        <p className="project-details-tagline">
          {project.tagline}
        </p>

        <div className="project-details-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              <Github size={19} />
              View GitHub Repository
              <ArrowUpRight size={18} />
            </a>
          )}

          <Link to="/projects" className="secondary-button">
            <ArrowLeft size={17} />
            All Projects
          </Link>
        </div>
      </motion.section>

      <motion.section
        className="project-visual-cover"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="project-visual-top">
          <span>FEATURED PROJECT</span>
          <span>{project.number} / 07</span>
        </div>

        <div className="project-visual-center">
          <div className="project-visual-icon">
            <Code2 size={48} />
          </div>
          <p>{project.category}</p>
          <h2>{project.name}</h2>
          <span>{project.tagline}</span>
        </div>

        <div className="project-visual-bottom">
          <Sparkles size={17} />
          <span>DESIGN · DEVELOPMENT · INNOVATION</span>
        </div>
      </motion.section>

      <motion.section
        className="project-details-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <article className="project-info-block">
          <div className="project-info-heading">
            <Layers size={22} />
            <h2>Project Overview</h2>
          </div>
          <p>{project.overview}</p>
        </article>

        <div className="project-details-grid">
          <article className="project-info-block">
            <div className="project-info-heading">
              <Target size={22} />
              <h2>Problem Statement</h2>
            </div>
            <p>{project.problem}</p>
          </article>

          <article className="project-info-block">
            <div className="project-info-heading">
              <Lightbulb size={22} />
              <h2>Proposed Solution</h2>
            </div>
            <p>{project.solution}</p>
          </article>
        </div>

        <article className="project-info-block">
          <div className="project-info-heading">
            <Code2 size={22} />
            <h2>Key Features</h2>
          </div>

          <ul className="project-detail-list">
            {project.features.map((feature, index) => (
              <li key={feature}>
                <span className="project-feature-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </article>

        {project.workflow.length > 0 && (
          <article className="project-info-block">
            <div className="project-info-heading">
              <Layers size={22} />
              <h2>How It Works</h2>
            </div>

            <ol className="project-detail-list workflow-list">
              {project.workflow.map((step, index) => (
                <li key={step}>
                  <span className="project-feature-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </article>
        )}

        <article className="project-info-block">
          <div className="project-info-heading">
            <Code2 size={22} />
            <h2>Technologies Used</h2>
          </div>

          <div className="project-tech-grid">
            {project.technologies.map((technology) => (
              <div className="project-tech-item" key={technology}>
                <Code2 size={17} />
                <span>{technology}</span>
              </div>
            ))}
          </div>
        </article>
      </motion.section>

      <motion.section
        className="project-details-bottom"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">EXPLORE MORE</p>
        <h2>Interested in my work?</h2>
        <p>
          Take a look at my other projects and explore more of my
          development journey.
        </p>

        <Link to="/projects" className="primary-button">
          Explore More Projects
          <ArrowUpRight size={18} />
        </Link>
      </motion.section>
    </main>
  );
}
