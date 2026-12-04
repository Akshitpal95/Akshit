import { motion } from 'motion/react';
import { ArrowUpRight, Sparkle } from 'lucide-react';
import { Link } from 'react-router-dom';
import profile from '../assets/images/profile.png';
import './About.css';

const About = () => {
  return (
    <section className="about-page">

      <div className="about-grid">

        {/* Editorial portrait composition */}

        <motion.div
          className="about-poster"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="poster-background" aria-hidden="true">
            <span>CREATE</span>
            <span>EXPLORE</span>
            <span>DISCOVER</span>
            <span>CREATE</span>
          </div>

          <div className="poster-name">
            Akshit
            <span>Pal.</span>
          </div>

          <motion.img
            src={profile}
            alt="Akshit Pal"
            className="poster-portrait"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          />

          <div className="poster-note note-one">
            Curiosity is
            <br />
            my starting point.
          </div>

          <div className="poster-note note-two">
            Think beyond
            <br />
            the obvious.
          </div>

          <div className="poster-note note-three">
            Learning.
            <br />
            Building.
            <br />
            Evolving.
          </div>

          <motion.div
            className="poster-sticker"
            animate={{ rotate: [-8, 8, -8] }}
            transition={{
              duration: 6,
              repeat: Infinity
            }}
          >
            <Sparkle size={42} />
            <span>STAY CURIOUS</span>
          </motion.div>

          <div className="poster-location">
            INDIA / 2026
          </div>

        </motion.div>

        {/* Biography */}

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          <span className="about-label">
            01 — THE PERSON BEHIND THE SCREEN
          </span>

          <h1>
            More than
            <br />
            <em>just code.</em>
          </h1>

          <p>
            Hey! I'm Akshit, a computer applications student
            driven by curiosity, creativity and the desire
            to understand how things work.
          </p>

          <p>
            My interests lie at the intersection of software
            development, scientific computing and research.
            I enjoy exploring unfamiliar ideas and turning
            them into meaningful projects.
          </p>

          <p>
            For me, technology isn't just about writing code.
            It's a way to experiment, discover and create
            something that matters.
          </p>

          <div className="about-interests">
            <span>Software Development</span>
            <span>Web Development </span>
            <span>Data Science </span>
          </div>

          <Link to="/resume" className="about-button">
            Explore my journey
            <ArrowUpRight size={18} />
          </Link>

        </motion.div>

      </div>

    </section>
  );
};

export default About;