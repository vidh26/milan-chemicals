import { motion, useReducedMotion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import HeroWave from '../components/HeroWave';
import Reveal from '../components/Reveal';
import AboutSection from '../components/AboutSection';
import BottomCta from '../components/BottomCta';

const capabilities = [
  {
    title: 'Modern Manufacturing Units',
    desc: 'Equipped with advanced reaction and processing systems ensuring scalable production capabilities.',
  },
  {
    title: 'Quality Control & Assurance',
    desc: 'Stringent in-process quality controls to maintain the highest product consistency and safety standards.',
  },
  {
    title: 'Warehousing & Logistics',
    desc: 'Efficient packaging, inventory management, and dispatch systems guaranteeing on-time deliveries.',
  },
  {
    title: 'Research & Development',
    desc: 'Dedicated support for innovation, process optimization, and evolving customer requirements.',
  },
  {
    title: 'Safe Infrastructure',
    desc: 'Safe handling and storage infrastructure coupled with environmentally responsible manufacturing practices.',
  },
  {
    title: 'Skilled Team',
    desc: 'A dedicated team of technical and production experts supporting seamless operations.',
  },
];

const missionVision = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Our Mission',
    desc: 'To manufacture and supply high-quality specialty chemicals and pharmaceutical intermediates through innovation, operational excellence and sustainable practices while creating lasting value for our customers, employees and stakeholders.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 6v6l4 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Our Vision',
    desc: 'To become a globally recognized leader in specialty chemicals and pharmaceutical intermediates by delivering innovative products, maintaining the highest quality standards and fostering sustainable growth.',
  },
];

const differentiators = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: '30+ Years of Experience',
    desc: 'Established in 1992 with a proven track record of excellence.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Quality You Can Trust',
    desc: 'Rigorous quality control procedures ensure consistent product performance.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="m8 4 3-3 6 6-3 3-6-6zM11 10l5 5m-2-2a5 5 0 006 7m-2 0v2H7m-3 0h16M8 17h7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Technical Expertise',
    desc: 'Deep industry knowledge in specialty chemicals and pharmaceutical intermediates.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Reliable Supply Chain',
    desc: 'Efficient manufacturing and logistics for on-time deliveries.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Customer-Focused Approach',
    desc: 'Responsive support and customized solutions to meet specific requirements.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 6v6l4 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Advanced Manufacturing',
    desc: 'Modern facilities equipped for precision and scalability.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Commitment to Innovation',
    desc: 'Continuous improvement through technology and process optimization.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Long-Term Partnerships',
    desc: 'Building trust through integrity, consistency and dependable service.',
  },
];

const AboutPage = () => {
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = {
    hidden: (idx) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: idx % 3 === 1 ? 14 : idx % 3 === 2 ? -14 : 0,
            y: idx % 3 === 0 ? 26 : 16,
            rotate: idx % 2 === 0 ? -0.45 : 0.45,
            scale: 0.98,
          },
    visible: (idx) => ({
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        delay: shouldReduceMotion ? 0 : idx * 0.1,
        duration: shouldReduceMotion ? 0.15 : 0.65,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const cardHoverVariants = [
    { y: -5, rotate: -0.25, transition: { duration: 0.3 } },
    { y: -4, scale: 1.015, transition: { duration: 0.3 } },
    { y: -5, rotate: 0.25, transition: { duration: 0.3 } },
    { y: -4, scale: 1.02, transition: { duration: 0.3 } },
  ];

  return (
    <PageTransition>
      <div className="page-about">
        <section className="about-hero">
          <div className="about-hero-bg" />
          <div className="about-hero-overlay" />
          <div className="about-hero-content container">
            <motion.h1
              className="about-hero-title"
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              About <span className="text-gradient">Milan Chemicals</span>
            </motion.h1>
            <motion.p
              className="about-hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              A legacy of excellence in chemical manufacturing. We combine advanced research with
              industrial-scale production to deliver chemistry that transforms industries.
            </motion.p>
          </div>
          <HeroWave />
        </section>

        <Reveal yOffset={40}>
          <AboutSection />
        </Reveal>

        <Reveal yOffset={40}>
          <section className="capabilities-section container">
            <div className="cap-header text-center">
              <div className="section-tag" style={{ margin: '0 auto 1rem' }}>
                Infrastructure
              </div>
              <h2 className="section-title text-center">
                Built on Technology, Quality &amp; Reliability
              </h2>
              <p className="about-description text-center cap-desc">
                MILAN CHEMICALS has developed a strong infrastructure that supports seamless
                operations from procurement to delivery. Our modern manufacturing facility is
                designed to ensure efficiency, safety and product consistency across every batch.
              </p>
            </div>

            <div className="cap-grid">
              {capabilities.map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="cap-card"
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : cardHoverVariants[idx % cardHoverVariants.length]
                  }
                >
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center" style={{ marginTop: '3rem' }}>
              <p
                className="about-description cap-desc"
                style={{ fontStyle: 'italic', margin: '0 auto' }}
              >
                &ldquo;Our integrated infrastructure enables us to maintain consistency,
                reliability, and timely deliveries.&rdquo;
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal yOffset={40}>
          <section className="mission-vision-section">
            <div className="container">
              <div className="text-center cap-header">
                <h2 className="section-title text-center">Our Mission and Vision</h2>
                <p className="about-description text-center cap-desc">
                  Guiding principles that drive our commitment to excellence and sustainable
                  growth in the chemical industry.
                </p>
              </div>
              <div className="mission-vision-grid">
                {missionVision.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    className="mv-card"
                    custom={idx}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : cardHoverVariants[idx % cardHoverVariants.length]
                    }
                  >
                    <div className="mv-icon">{item.icon}</div>
                    <h3 className="mv-title">{item.title}</h3>
                    <p className="mv-desc">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal yOffset={40}>
          <section className="differentiators-section container">
            <div className="cap-header text-center">
              <div className="section-tag" style={{ margin: '0 auto 1rem' }}>
                Why Choose MILAN CHEMICALS?
              </div>
              <h2 className="section-title text-center">
                Your Reliable Partner in Chemical Manufacturing
              </h2>
            </div>

            <div className="diff-grid">
              {differentiators.map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="diff-item"
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : cardHoverVariants[idx % cardHoverVariants.length]
                  }
                >
                  <div className="diff-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal yOffset={40}>
          <BottomCta />
        </Reveal>
      </div>
    </PageTransition>
  );
};

export default AboutPage;
