import { motion } from 'framer-motion';

const partners = [
  { name: 'ChemCorp', shape: 'circle', image: null },
  { name: 'BioSynthetics', shape: 'square', image: null },
  { name: 'AeroDynamics', shape: 'triangle', image: null },
  { name: 'PolymerTech', shape: 'diamond', image: null },
  { name: 'NextGen Labs', shape: 'hexagon', image: null },
];

const LogosSection = () => (
  <section className="logos-section container" id="clients">
    <motion.p
      className="logos-title"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
    >
      Trusted by innovative chemical companies worldwide
    </motion.p>

    <motion.div
      className="logos-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
    >
      {partners.map((partner) => (
        <motion.div
          key={partner.name}
          className="logo-item"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 0.7,
              y: 0,
              transition: { type: 'spring', damping: 20, stiffness: 100 },
            },
          }}
        >
          {partner.image ? (
            <img src={partner.image} alt={partner.name} className="logo-image" />
          ) : (
            <div className={`logo-shape shape-${partner.shape}`} />
          )}
          <span className="logo-name">{partner.name}</span>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

export default LogosSection;
