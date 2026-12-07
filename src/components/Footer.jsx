import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    window.scrollTo({ top: 0, left: 0, behavior });
  };

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-top"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.div className="footer-brand" variants={itemVariants}>
            <Link to="/" className="footer-logo-link" aria-label="Milan Chemicals home">
              <img
                src="/MILAN CHEM LOGO_PNG_W.png"
                alt="Milan Chemicals Logo"
                className="footer-logo-img"
              />
            </Link>
          </motion.div>

          <motion.nav className="footer-col footer-quick-links" variants={itemVariants} aria-label="Quick links">
            <h2>Quick Links</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </motion.nav>

          <motion.div className="footer-col footer-contact" variants={itemVariants}>
            <h2>Contact</h2>
            <a href="mailto:milanchemicalsank@gmail.com">milanchemicalsank@gmail.com</a>
            <a href="tel:+918141111421">+91 8141111421</a>
          </motion.div>

          <motion.div className="footer-col footer-address" variants={itemVariants}>
            <h2>Address</h2>
            <p>
              PLOT NO. 4801/A/7, GIDC,
              <br />
              ANKLESHWAR- 393002.
            </p>
          </motion.div>
        </motion.div>

        <div className="footer-bottom">
          <p>
            <span className="copy-template">Milan Chemicals &copy; 2026</span>
            <span> | All Rights Reserved</span>
            <span> | Developed by </span>
            <a
              className="footer-credit-link"
              href="https://www.camel-communication.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Camel Communication
            </a>
          </p>
          <button type="button" className="footer-back-to-top" onClick={scrollToTop}>
            Back to top
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 19V5m0 0L6 11m6-6 6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
