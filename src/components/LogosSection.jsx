import { motion, useReducedMotion } from 'framer-motion';

const partners = [
  { name: 'Sun Pharma', image: '/client-logos/sun-pharma.png' },
  { name: 'Zydus', image: '/client-logos/zydus.png' },
  { name: 'Cadila Pharmaceuticals Limited', image: '/client-logos/cadila-pharmaceuticals.png' },
  {
    name: 'Harihar Pharma Chem',
    image: '/client-logos/harihar-pharma-chem.png',
    cardClass: 'logo-item-harihar',
  },
];

const cardHoverVariants = [
  { y: -7, scale: 1.025, transition: { duration: 0.3 } },
  { y: -4, rotate: 0.8, transition: { duration: 0.3 } },
  { y: -6, scale: 1.02, transition: { duration: 0.3 } },
  { y: -5, rotate: -0.8, transition: { duration: 0.3 } },
];

const LogosSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="logos-section container" id="clients">
    <motion.div
      className="logos-intro"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
    >
      <span className="section-tag">Our clients</span>
      <h2 className="logos-title">Built on trusted partnerships</h2>
      <p className="logos-description">
        We are proud to work with established names across the pharmaceutical industry.
        Strong relationships are built on consistent quality, dependable supply, and trust.
      </p>
    </motion.div>

    <motion.div
      className="logos-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 } },
      }}
    >
      {partners.map((partner, index) => (
        <motion.div
          key={partner.name}
          className={`logo-item ${partner.cardClass || ''}`}
          custom={index}
          whileHover={shouldReduceMotion ? undefined : cardHoverVariants[index]}
          variants={{
            hidden: (cardIndex) =>
              shouldReduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: cardIndex % 2 === 0 ? -14 : 14,
                    y: cardIndex % 2 === 0 ? 10 : 18,
                    rotate: cardIndex % 2 === 0 ? -0.6 : 0.6,
                    scale: 0.97,
                  },
            visible: {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              transition: shouldReduceMotion
                ? { duration: 0.15 }
                : { type: 'spring', damping: 20, stiffness: 100 },
            },
          }}
        >
          <img src={partner.image} alt={`${partner.name} logo`} className="logo-image" />
          <span className="logo-name">{partner.name}</span>
        </motion.div>
      ))}
    </motion.div>
    </section>
  );
};

export default LogosSection;
