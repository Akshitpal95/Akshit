import { motion } from 'motion/react';
import {
  Mail,
  ArrowUpRight,
  Code,
  MapPin,
  Sparkle,
} from 'lucide-react';

import './Contact.css';

const Contact = () => {
  return (
    <motion.section
      className="contact-page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >

      <header className="contact-heading">
        <span>06 — LET'S CONNECT</span>

        <h1>
          Let's make
          <br />
          <em>Something.</em>
          <Sparkle className="contact-star" />
        </h1>

        <p>
          Open to Web Development, internships,
          collaborations and interesting conversations.
        </p>

        <motion.a
          href="mailto:palakshit37@gmail.com"
          className="contact-email-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Mail size={22} />
          Say hello!
          <ArrowUpRight size={20} />
        </motion.a>
      </header>

      <motion.div
        className="contact-sphere"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        aria-hidden="true"
      />

      <motion.div
        className="contact-ring"
        animate={{ rotate: [-15, 15, -15] }}
        transition={{ duration: 6, repeat: Infinity }}
        aria-hidden="true"
      />

      <div className="contact-socials">

        <a
          href="mailto:palakshit37@gmail.com"
          className="contact-link"
        >
          <Mail size={25} />
          <div>
            <span>EMAIL</span>
            <h3>Send me a message</h3>
          </div>
          <ArrowUpRight size={20} />
        </a>

        <a
          href="https://github.com/Akshitpal95"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <Code size={25} />
          <div>
            <span>GITHUB</span>
            <h3>Explore my repositories</h3>
          </div>
          <ArrowUpRight size={20} />
        </a>

        <div className="contact-link">
          <MapPin size={25} />
          <div>
            <span>LOCATION</span>
            <h3>Based in India</h3>
          </div>
        </div>

      </div>

      <footer className="contact-footer">
        <span>DESIGNED & BUILT BY AKSHIT PAL.</span>
        <Sparkle size={18} />
        <span>© {new Date().getFullYear()}</span>
      </footer>

    </motion.section>
  );
};

export default Contact;