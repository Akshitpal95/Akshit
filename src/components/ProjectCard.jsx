import { motion, useReducedMotion } from 'motion/react';
import { Code, ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, offset, onSelect }) => {
  const isActive = offset === 0;
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={`glass-project-card ${isActive ? 'active' : ''}`}
      initial={false}
      animate={{
        x: `${offset * 86}%`,
        y: Math.abs(offset) * 20,
        rotateY: reducedMotion ? 0 : offset * -20,
        scale: isActive ? 1 : 0.82,
        opacity: Math.abs(offset) > 2 ? 0 : 1,
        zIndex: 10 - Math.abs(offset),
      }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              type: 'spring',
              stiffness: 180,
              damping: 25,
            }
      }
      onClick={() => !isActive && onSelect()}
      style={{
        pointerEvents: Math.abs(offset) > 2 ? 'none' : 'auto',
      }}
    >
      {/* Card header */}

      <div className="glass-card-top">
        <span>PROJECT / {project.id}</span>
        <span className="glass-indicator" />
      </div>

      {/* Project preview */}

      <div
        className={`glass-preview ${
          project.composite ? 'composite-preview' : ''
        }`}
        style={{
          backgroundImage: `url("${project.image}")`,
          backgroundPosition: project.position || 'center',
          backgroundSize:
            project.previewSize ||
            (project.composite ? '300% 100%' : 'cover'),
          backgroundRepeat: 'no-repeat',
        }}
        role="img"
        aria-label={`${project.title} project preview`}
      />

      {/* Project information */}

      <div className="glass-card-content">
        <span className="glass-category">
          {project.category}
        </span>

        <h2>{project.title}</h2>

        <p>{project.tagline}</p>

        {/* Repository button */}

        {isActive && project.github && (
          <motion.a
            className="repository-button"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(event) => event.stopPropagation()}
          >
            <Code size={19} />
            View repository
            <ArrowUpRight size={16} />
          </motion.a>
        )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;