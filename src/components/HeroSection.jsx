import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroWave from './HeroWave';

const HeroSection = () => {
  const navigate = useNavigate();

  const line1 = ['Precision Chemicals'];
  const line2 = ['Built for', 'Tomorrow'];

  const titleVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  const handleScrollClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      aboutEl.scrollIntoView({ behavior });
    }
  };

  return (
    <div className="hero-section">
      <img
        className="hero-background-image"
        src="/hero.webp"
        alt=""
        aria-hidden="true"
      />
      <div className="hero-content container">
        <motion.div
          className="hero-kicker"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Welcome to Milan Chemicals
        </motion.div>
        <motion.h1
          className="hero-title"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          {line1.map((word, idx) => (
            <motion.span key={idx} variants={wordVariants} className="hero-word">
              {word}
            </motion.span>
          ))}
          <br />
          {line2.map((word, idx) => (
            <motion.span
              key={`h-${idx}`}
              variants={wordVariants}
              className="hero-word text-gradient"
            >
              {word}{' '}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, delay: 0.8, ease: 'easeOut' },
            },
          }}
          initial="hidden"
          animate="visible"
        >
          Advanced specialty chemicals and pharmaceutical intermediates,
          <br />
          manufactured with uncompromising quality and consistency.
        </motion.p>

        <motion.div
          className="hero-actions"
          variants={{
            hidden: { opacity: 0, y: 18, scale: 0.98 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.65, delay: 1.1, ease: 'easeOut' },
            },
          }}
          initial="hidden"
          animate="visible"
        >
          <button
            type="button"
            className="btn btn-primary hero-btn"
            onClick={() => navigate('/products')}
          >
            <span>View our products</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="12,5 19,12 12,19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>

      <HeroWave />

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        onClick={handleScrollClick}
        style={{ cursor: 'pointer' }}
      >
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line">
          <div className="scroll-dot" />
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
