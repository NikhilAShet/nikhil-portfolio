
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const email = "nikhilshet299@gmail.com";

const contacts = [
  {
    title: "Email",
    value: email,
    detail: "Best way to reach me",
    icon: Mail,
    href: `mailto:${email}`,
  },
  {
    title: "GitHub",
    value: "NikhilAShet",
    detail: "Explore my projects",
    icon: Github,
    href: "https://github.com/NikhilAShet/",
  },
  {
    title: "LinkedIn",
    value: "Connect professionally",
    detail: "Let's grow our network",
    icon: Linkedin,
    href: "https://linkedin.com/in/nikhil-a-shet-5b4297324",
  },
];

export default function Contact() {
  return (
    <main className="page-shell contact-page">

      {/* HERO */}
      <section className="page-hero">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>
          Let's start a <span>conversation.</span>
        </h1>
        <p className="page-intro">
          Interested in opportunities, collaborations or discussing
          technology? I'd be happy to connect and hear from you.
        </p>
      </section>

      {/* CONTACT INTRO */}
      <motion.section
        className="contact-intro-card"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-intro-content">
          <p className="eyebrow">HAVE AN IDEA?</p>
          <h2>Good things start with a simple hello.</h2>
          <p>
            Whether it's an internship opportunity, a project
            collaboration or a conversation about technology,
            I'm always interested in meaningful connections.
          </p>

          <div className="contact-availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </div>
        </div>

        <div className="contact-intro-icon">
          <MessageCircle size={65} />
          <Sparkles size={25} />
        </div>
      </motion.section>

      {/* CONTACT CARDS */}
      <section className="contact-options">
        <div className="contact-section-heading">
          <p className="eyebrow">CONNECT WITH ME</p>
          <h2>Find me online.</h2>
        </div>

        <div className="contact-options-grid">
          {contacts.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                className="contact-option-card"
                href={item.href}
                target={item.title === "Email" ? undefined : "_blank"}
                rel={item.title === "Email" ? undefined : "noreferrer"}
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
              >
                <div className="contact-option-icon">
                  <Icon size={26} />
                </div>

                <div>
                  <p className="eyebrow">{item.title}</p>
                  <h3>{item.value}</h3>
                  <span>{item.detail}</span>
                </div>

                <ArrowUpRight
                  size={21}
                  className="contact-option-arrow"
                />
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* EMAIL CTA */}
      <motion.section
        className="contact-cta"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-cta-icon">
          <Send size={30} />
        </div>

        <p className="eyebrow">LET'S TALK</p>
        <h2>Have something in mind?</h2>
        <p>
          Send me an email. I'd be glad to hear about your
          opportunity, idea or project.
        </p>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=nikhilshet299%40gmail.com&su=Portfolio%20Enquiry"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          <Mail size={18} />
          Send Me an Email
          <ArrowUpRight size={18} />
        </a>
      </motion.section>

      {/* LOCATION */}
      <div className="contact-location-footer">
        <MapPin size={19} />
        <span>Based in Karnataka, India</span>
        <span className="contact-location-divider">·</span>
        <span>Available for new opportunities</span>
      </div>

    </main>
  );
}
