import { motion } from 'motion/react';
import {
  Atom,
  Code,
  BookOpen,
  Globe,
  Sparkle,
  Brain,
} from 'lucide-react';

import './Interests.css';

const interests = [
  {
    title: 'Data Science',
    description: 'Exploring how computation and machine learning can accelerate materials discovery.',
    icon: Atom,
  },
  {
    title: 'Web Development',
    description: 'Building responsive and interactive websites using modern technologies.',
    icon: Code,
  },
  {
    title: 'Artificial Intelligence',
    description: 'Understanding intelligent systems and their practical applications.',
    icon: Brain,
  },
  {
    title: 'Research & Reading',
    description: 'Discovering new perspectives through research papers, books and independent learning.',
    icon: BookOpen,
  },
  {
    title: 'Global Cultures',
    description: 'Exploring different cultures, perspectives and opportunities across the world.',
    icon: Globe,
  },
];

const Interests = () => {
  return (
    <section className="interests-page">

      <motion.header
        className="interests-heading"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span>05 — BEYOND MY DESK</span>

        <h1>
          Stay <em>Curious.</em>
          <Sparkle className="interests-star" />
        </h1>

        <p>
          Ideas, subjects and experiences that inspire me.
        </p>
      </motion.header>

      <div className="interests-grid">

        {interests.map((interest, index) => {
          const Icon = interest.icon;

          return (
            <motion.article
              key={interest.title}
              className="interest-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Icon size={55} strokeWidth={1.2} />

              <span className="interest-number">
                0{index + 1}
              </span>

              <h2>{interest.title}</h2>

              <p>{interest.description}</p>
            </motion.article>
          );
        })}

        <article className="interest-quote">
          <Sparkle size={40} />

          <h2>
            The world is too interesting
            to stop learning.
          </h2>
        </article>

      </div>

    </section>
  );
};

export default Interests;