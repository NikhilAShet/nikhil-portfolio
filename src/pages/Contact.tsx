
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const email = "nikhilshet299@gmail.com";

export default function Contact() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>
          Let's start a <span>conversation.</span>
        </h1>
        <p className="page-intro">
          Interested in opportunities, collaborations or discussing
          technology? Feel free to connect with me.
        </p>
      </section>

      <motion.section
        className="contact-layout"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-main">
          <p className="eyebrow">HAVE AN IDEA?</p>

          <h2>I'm always open to meaningful connections.</h2>

          <p>
            Whether it's an internship opportunity, a project
            collaboration or a simple conversation, I'd be happy to connect.
          </p>

          <a
            href={`mailto:${email}`}
            className="contact-link"
          >
            <Mail size={22} />
            {email}
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/NikhilAShet/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <Github size={22} />
            GitHub
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://linkedin.com/in/nikhil-a-shet-5b4297324"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <Linkedin size={22} />
            LinkedIn
            <ArrowUpRight size={17} />
          </a>

          <div className="contact-location">
            <MapPin size={21} />
            Karnataka, India
          </div>
        </div>

        <div className="contact-side">
          <Mail size={34} />

          <h3>Let's talk!</h3>

          <p>
            Have an opportunity or an interesting idea?
            I'd love to hear from you. Send me an email
            and let's connect.
          </p>

          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=nikhilshet299%40gmail.com&su=Portfolio%20Enquiry"
  target="_blank"
  rel="noreferrer"
  className="primary-button"
>
  <Mail size={18} />
  Send Email
  <ArrowUpRight size={18} />
</a>
        </div>
      </motion.section>
    </main>
  );
}
