import { motion } from 'motion/react';
import {
  Code,
  Database,
  FlaskConical,
  Layers,
  Terminal,
  Sparkle,
} from 'lucide-react';

import './Skills.css';

const skills = [
  {
    title: 'Programming',
    icon: Code,
    number: '01',
    technologies: ['Python', 'C', 'JavaScript', 'TypeScript'],
    theme: 'green',
  },
  {
    title: 'Frontend',
    icon: Layers,
    number: '02',
    technologies: ['React', 'HTML', 'CSS', 'Vite', 'Tailwind CSS'],
    theme: 'cream',
  },
  {
    title: 'Backend & APIs',
    icon: Terminal,
    number: '03',
    technologies: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
    theme: 'cream',
  },
  {
    title: 'Data & Machine Learning',
    icon: FlaskConical,
    number: '04',
    technologies: ['NumPy', 'pandas', 'scikit-learn', 'Recharts'],
    theme: 'orange',
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    number: '05',
    technologies: ['MongoDB', 'Mongoose', 'PyMongo', 'Git', 'GitHub', 'VS Code'],
    theme: 'cream',
  },
];

const Skills = () => {
  return (
    <section className="skills-page">

      <motion.header
        className="skills-heading"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span>03 — MY TECHNICAL TOOLBOX</span>

        <h1>
          Tools of the <em>Trade.</em>
          <Sparkle className="skills-star" />
        </h1>

        <p>
          Technologies I work with, experiment with,
          and continue to learn.
        </p>
      </motion.header>

      <div className="skills-grid">

        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.article
              key={skill.number}
              className={`skill-card skill-${skill.theme}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -6 }}
            >
              <div className="skill-card-header">
                <div className="skill-icon">
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <span className="skill-number">
                  / {skill.number}
                </span>
              </div>

              <h2>{skill.title}</h2>

              <div className="skill-technologies">
                {skill.technologies.map((technology) => (
                  <motion.span
                    key={technology}
                    whileHover={{
                      scale: 1.08,
                      rotate: -3,
                    }}
                  >
                    {technology}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          );
        })}

        <motion.article
          className="skill-learning"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Sparkle size={40} />

          <h2>
            Never stop
            <br />
            <em>learning.</em>
          </h2>

          <p>
            Exploring Data Sciences,
            Software Development and new technologies.
          </p>
        </motion.article>

      </div>

    </section>
  );
};

export default Skills;