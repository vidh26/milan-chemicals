import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BottomCta = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    const contactSection = document.querySelector('.contact-content-section');
    if (contactSection) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      contactSection.scrollIntoView({ behavior });
    } else {
      navigate('/contact');
    }
  };

  return (
    <section className="bottom-cta-section container">
      <motion.div
        className="bottom-cta-box"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="bottom-cta-content">
          <motion.h2
            className="bottom-cta-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.65 }}
          >
            Optimize Your Chemical
            <br />
            Processes With Us
          </motion.h2>
          <motion.p
            className="bottom-cta-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.65 }}
          >
            Connect with our specialists to explore how our advanced chemical
            <br />
            manufacturing solutions can enhance product quality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.65 }}
          >
            <button type="button" className="bottom-cta-btn" onClick={handleClick}>
              Reach out today
            </button>
          </motion.div>
        </div>

        <motion.div
          className="bottom-cta-images"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img
            src="/bcta-chemical-icon.png"
            alt="White chemical drum icon"
            className="bcta-img-1"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BottomCta;
