import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkle,
} from 'lucide-react';

import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import './Work.css';

const Work = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef(null);
  const scrollTime = useRef(0);
  const touchStart = useRef(0);

  const next = () => {
    setActiveIndex((index) =>
      Math.min(index + 1, projects.length - 1)
    );
  };

  const previous = () => {
    setActiveIndex((index) => Math.max(index - 1, 0));
  };

  // Scroll navigation

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const handleWheel = (event) => {
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      if (Math.abs(delta) < 10) return;

      if (delta > 0 && activeIndex === projects.length - 1)
        return;

      if (delta < 0 && activeIndex === 0)
        return;

      event.preventDefault();

      const now = Date.now();

      if (now - scrollTime.current < 650) return;

      scrollTime.current = now;

      delta > 0 ? next() : previous();
    };

    stage.addEventListener('wheel', handleWheel, {
      passive: false,
    });

    return () =>
      stage.removeEventListener('wheel', handleWheel);
  }, [activeIndex]);

  // Mobile swipe navigation

  const handleTouchEnd = (event) => {
    const difference =
      touchStart.current - event.changedTouches[0].clientX;

    if (difference > 50) next();
    if (difference < -50) previous();
  };

  return (
    <section className="work-page">

      <motion.header
        className="gallery-heading"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="gallery-eyebrow">
          02 — THE THINGS I BUILD
        </span>

        <h1>
          Selected <em>Work.</em>
          <Sparkle className="gallery-star" />
        </h1>

        <p>
          Ideas, experiments and meaningful digital experiences.
        </p>
      </motion.header>

      <div
        className="gallery-stage"
        ref={stageRef}
        onTouchStart={(event) =>
          (touchStart.current = event.touches[0].clientX)
        }
        onTouchEnd={handleTouchEnd}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') next();
          if (event.key === 'ArrowLeft') previous();
        }}
        tabIndex={0}
        aria-label="Project carousel"
      >

        <div className="gallery-glow glow-one" />
        <div className="gallery-glow glow-two" />

        <div className="coverflow">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              offset={index - activeIndex}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>

      </div>

      <div className="gallery-navigation">

        <button
          onClick={previous}
          disabled={activeIndex === 0}
          aria-label="Previous project"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="gallery-counter">
          {String(activeIndex + 1).padStart(2, '0')}
          <span> / </span>
          {String(projects.length).padStart(2, '0')}
        </div>

        <button
          onClick={next}
          disabled={activeIndex === projects.length - 1}
          aria-label="Next project"
        >
          <ChevronRight size={22} />
        </button>

      </div>

      <div className="gallery-dots">
        {projects.map((project, index) => (
          <button
            key={project.id}
            className={
              index === activeIndex ? 'selected' : ''
            }
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${project.title}`}
          />
        ))}
      </div>

      <p className="gallery-hint">
        ← Scroll or swipe to explore →
      </p>

    </section>
  );
};

export default Work;