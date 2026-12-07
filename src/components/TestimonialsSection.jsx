import { motion, useReducedMotion } from 'framer-motion';

const partnerships = [
  {
    title: 'Flexible service',
    message:
      'Attentive order support and dependable dispatch to meet changing specialty chemical requirements.',
    company: 'Harihar Pharma Pvt. Ltd.',
  },
  {
    title: 'Responsive support',
    message:
      'Clear communication and responsive technical coordination from initial enquiry through delivery.',
    company: 'Zydus',
  },
  {
    title: 'Quality-first supply',
    message:
      'High-purity specialty chemicals, supported by careful quality checks and consistent batch standards.',
    company: 'Sun Pharma',
  },
  {
    title: 'Dependable planning',
    message:
      'Thoughtful supply planning and timely updates help keep product requirements moving smoothly.',
    company: 'Cadila Pharmaceuticals Limited',
  },
];

const cardHoverVariants = [
  { y: -6, rotate: -0.25, transition: { duration: 0.3 } },
  { y: -4, scale: 1.015, transition: { duration: 0.3 } },
  { y: -5, rotate: 0.25, transition: { duration: 0.3 } },
  { y: -7, scale: 1.01, transition: { duration: 0.3 } },
];

const TestimonialsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = {
    hidden: (idx) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: idx % 2 === 0 ? -14 : 14,
            y: idx % 2 === 0 ? 26 : 18,
            rotate: idx % 2 === 0 ? -0.4 : 0.4,
            scale: 0.98,
          },
    visible: (idx) => ({
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        delay: shouldReduceMotion ? 0 : idx * 0.15,
        duration: shouldReduceMotion ? 0.15 : 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section className="testimonials-section container" id="testimonials">
      <div className="section-header">
        <div className="section-tag">Our clients</div>
        <h2 className="section-title">Partnerships built on trust</h2>
        <p className="section-subtitle">
          We focus on quality, clear communication, and dependable supply in every client
          relationship.
        </p>
      </div>

      <div className="testimonials-grid">
        {partnerships.map((item, idx) => (
          <motion.div
            key={item.company}
            className="testimonial-card"
            custom={idx}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            whileHover={shouldReduceMotion ? undefined : cardHoverVariants[idx]}
          >
            <span className="partnership-title">{item.title}</span>
            <p className="testimonial-quote">{item.message}</p>
            <div className="testimonial-author">
              <div className="author-info">
                <h4>{item.company}</h4>
                <p>Client partner</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
