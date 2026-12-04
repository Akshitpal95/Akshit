import { motion } from 'motion/react';
import {
  Download,
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  Sparkle,
} from 'lucide-react';

import college from '../assets/images/college.jpg';
import school from '../assets/images/school.jpg';

import './Resume.css';

const Resume = () => {
  return (
    <motion.section
      className="resume-page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <header className="resume-heading">
        <span>04 — MY PROFESSIONAL JOURNEY</span>

        <h1>
          My <em>Resume.</em>
          <Sparkle className="resume-star" />
        </h1>

        <p>Education, experience and everything in between.</p>

        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download="Akshit-Pal-Resume.pdf"
          className="resume-download"
        >
          <Download size={19} />
          Download Resume
        </a>
      </header>

      <div className="resume-grid">

        {/* Education */}

        <article className="resume-section education-section">

          <div className="resume-section-heading">
            <GraduationCap size={28} />
            <h2>Education</h2>
          </div>

          <div className="resume-timeline">

            {/* College */}

            <div className="resume-entry">
              <span className="resume-date">
                2026 — Present
              </span>

              <h3>Bachelor of Computer Applications</h3>

              <h4>
                MAHARAJA AGRASEN INSTITUTE OF MANAGEMENT STUDIES
              </h4>

              <p>
                Exploring programming, computer science,
                software development and computational problem-solving.
              </p>

              <motion.figure
                className="education-photo college-photo"
                whileHover={{ scale: 1.04, rotate: 0 }}
              >
                <img
                  src={college}
                  alt="Maharaja Agrasen Institute of Management Studies campus"
                  loading="lazy"
                />

                <figcaption>MAIMS — New Delhi</figcaption>
              </motion.figure>

            </div>

            {/* School */}

            <div className="resume-entry">
              <span className="resume-date">
                2024 — Graduated
              </span>

              <h3>Senior Secondary — Class XII</h3>

              <h4>TITIKSHA PUBLIC SCHOOL · CBSE</h4>

              <p>
                Completed my senior secondary education
                under the Central Board of Secondary Education.
              </p>

              <motion.figure
                className="education-photo school-photo"
                whileHover={{ scale: 1.04, rotate: 0 }}
              >
                <img
                  src={school}
                  alt="Titiksha Public School campus"
                  loading="lazy"
                />

                <figcaption>TPS — New Delhi</figcaption>
              </motion.figure>

            </div>

          </div>
        </article>

        {/* Project Experience */}

        <article className="resume-section experience-section">

          <div className="resume-section-heading">
            <Briefcase size={28} />
            <h2>Project Experience</h2>
          </div>

          <div className="resume-timeline">

            <div className="resume-entry">
              <span className="resume-date">2026</span>
              <h3>ModelLab</h3>
              <h4>Scientific Software Development</h4>

              <p>
                Developed a machine learning experimentation
                platform for dataset exploration, supervised
                learning and model comparison.
              </p>
            </div>

            <div className="resume-entry">
              <span className="resume-date">2026</span>
              <h3>Kalakriti</h3>
              <h4>Frontend Development</h4>

              <p>
                Built a bilingual, AI-assisted marketplace
                interface for traditional artisans with
                voice-assisted product cataloguing.
              </p>
            </div>

            <div className="resume-entry">
              <span className="resume-date">2026</span>
              <h3>Noteit</h3>
              <h4>Full-Stack Development</h4>

              <p>
                Developed a CRUD-based notes management
                application using React, Node.js,
                Express.js and MongoDB.
              </p>
            </div>

            <div className="resume-entry">
              <span className="resume-date">2026</span>
              <h3>Personal Portfolio</h3>
              <h4>Creative Web Development</h4>

              <p>
                Designed and developed an interactive
                portfolio featuring responsive layouts,
                animations and a 3D project gallery.
              </p>
            </div>

          </div>
        </article>

        {/* Research Interests */}

        <article className="resume-research">
          <Sparkle size={35} />

          <h2>Areas of Interest</h2>

          <div className="resume-tags">
            <span>Data Science</span>
            <span>Problem Solving (DSA)</span>
            <span>Machine Learning</span>
            <span>Software Engineering</span>
          </div>
        </article>

        {/* Resume PDF */}

        <article className="resume-document">

          <div>
            <span>CURRICULUM VITAE / PDF</span>
            <h2>Want the full story?</h2>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open complete resume"
          >
            <ArrowUpRight size={30} />
          </a>

        </article>

      </div>
    </motion.section>
  );
};

export default Resume;