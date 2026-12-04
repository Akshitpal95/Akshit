import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import profile from '../assets/images/profile.png';
import './Home.css';

const Home = () => {
  return (
    <section className="hero">

      <motion.div
        className="hero-heading"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="hero-eyebrow">HEY THERE, I'M AKSHIT PAL</p>

        <h1>
          SOFTWARE &
          <span>DEVELOPER</span>
        </h1>
      </motion.div>

      <motion.img
        className="hero-portrait"
        src={profile}
        alt="Akshit Pal"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      {/* Decorative shapes */}

      <motion.div
        className="sphere sphere-one"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        className="sphere sphere-two"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="decorative-ring"
        animate={{ rotate: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="hero-intro">
        <ArrowDownRight size={48} strokeWidth={1} />

        <p>
          Building at the intersection of code,
          science and creativity.
        </p>

        <Link to="/work" className="hero-btn">
          MY PORTFOLIO
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="hero-signature">
        <h3>AKSHIT PAL</h3>
        <p>Developer · Research Enthusiast</p>
      </div>

    </section>
  );
};

export default Home;