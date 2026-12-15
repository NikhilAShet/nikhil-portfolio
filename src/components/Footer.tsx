
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <Link to="/" className="brand">
        N<span>.</span>
      </Link>

      <p>Designed & built by Nikhil A Shet · 2026</p>

      <Link to="/" className="back-home">
        BACK TO HOME <ArrowUp size={15} />
      </Link>
    </footer>
  );
}
