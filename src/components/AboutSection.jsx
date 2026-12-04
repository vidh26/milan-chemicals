import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const useCountUp = (target, duration = 2000, trigger = false) => {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!trigger || startedRef.current) return;
    startedRef.current = true;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration, trigger]);

  return count;
};

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const yearsCount = useCountUp(30, 2000, isInView);

  const contentVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="about-section container" id="about" ref={sectionRef}>
      <div className="about-grid">
        <motion.div
          className="about-visual-wrapper"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="about-visual-panel">
            <img
              className="about-molecule-art"
              src="https://cdn-icons-png.flaticon.com/128/9261/9261193.png"
              srcSet="https://cdn-icons-png.flaticon.com/128/9261/9261193.png 128w, https://cdn-icons-png.flaticon.com/512/9261/9261193.png 512w"
              sizes="(max-width: 600px) 90vw, 390px"
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <div className="about-visual-copy">
              <span className="about-visual-kicker">MILAN CHEMICALS · EST. 1992</span>
              <h3>Science behind every solution</h3>
              <p>Specialty chemicals made with care, consistency, and expertise.</p>
              <a
                className="about-icon-attribution"
                href="https://www.flaticon.com/"
                target="_blank"
                rel="noreferrer"
              >
                Icon by Flaticon
              </a>
            </div>
          </div>
          <motion.div
            className="about-experience-badge"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.65, ease: 'easeOut' }}
          >
            <span className="exp-number">{yearsCount}+</span>
            <span className="exp-text">
              Years of
              <br />
              Excellence
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="about-content"
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.div className="section-tag" variants={itemVariants}>
            About Us
          </motion.div>
          <motion.h2 className="section-title about-title-single-line" variants={itemVariants}>
            Trusted Manufacturing Partner Since 1992
          </motion.h2>
          <motion.p className="about-description" variants={itemVariants}>
            Established in 1992, MILAN CHEMICALS has grown into a reliable manufacturer of
            Specialty Chemicals and Pharmaceutical Intermediates, serving customers across
            diverse industries. With over three decades of experience, we have built our
            reputation on quality, consistency, innovation, and customer trust.
          </motion.p>
          <motion.p className="about-description" variants={itemVariants}>
            Our manufacturing expertise, technical knowledge, and commitment to excellence
            enable us to deliver products that meet the highest industry standards. We
            continuously invest in advanced technologies, process optimization, and quality
            systems to provide dependable solutions to our customers worldwide.
          </motion.p>
          <motion.p className="about-description" variants={itemVariants}>
            At MILAN CHEMICALS, we believe that long-term partnerships are built through
            integrity, reliability and a relentless focus on customer satisfaction.
          </motion.p>
          <motion.p
            className="about-description"
            style={{ fontStyle: 'italic', fontWeight: 600, color: 'var(--color-primary)' }}
            variants={itemVariants}
          >
            &ldquo;Manufacturing Excellence in Specialty Chemicals &amp; Pharmaceutical
            Intermediates Since 1992.&rdquo;
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
