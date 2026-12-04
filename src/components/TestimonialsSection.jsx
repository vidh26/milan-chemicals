import { motion } from 'framer-motion';

const testimonials = [
  {
    quote:
      'Milan Chemicals has completely transformed our manufacturing pipeline. Their high-purity industrial compounds are reliable and their delivery times are unmatched. Highly recommended for any large-scale operations.',
    name: 'Rajesh Sharma',
    position: 'Procurement Head',
    company: 'Apex Pharmaceuticals',
  },
  {
    quote:
      'Finding a partner that understands the nuances of custom synthesis is rare. Milan Chemicals delivered exactly what we needed with precision, allowing us to accelerate our R&D processes significantly.',
    name: 'Dr. Ananya Desai',
    position: 'Lead Researcher',
    company: 'BioSynthetics Lab',
  },
  {
    quote:
      "We've been working with Milan Chemicals for over five years. Their consistency in quality and commitment to safety and compliance gives us the peace of mind we need in our supply chain.",
    name: 'Vikram Mehta',
    position: 'Director of Operations',
    company: 'Global AgriTech',
  },
];

const TestimonialsSection = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      transition: { delay: idx * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section className="testimonials-section container">
      <div className="section-header">
        <div className="section-tag">Testimonials</div>
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">
          Don&apos;t just take our word for it. Hear from the partners who rely on our chemical
          excellence everyday.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, idx) => (
          <motion.div
            key={idx}
            className="testimonial-card"
            custom={idx}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
          >
            <div className="quote-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 11H6C6 8.23858 8.23858 6 11 6V4C7.13401 4 4 7.13401 4 11V19H10V11Z" fill="currentColor" />
                <path d="M20 11H16C16 8.23858 18.2386 6 21 6V4C17.134 4 14 7.13401 14 11V19H20V11Z" fill="currentColor" />
              </svg>
            </div>
            <div className="quote-watermark">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 11H6C6 8.23858 8.23858 6 11 6V4C7.13401 4 4 7.13401 4 11V19H10V11Z" fill="currentColor" />
                <path d="M20 11H16C16 8.23858 18.2386 6 21 6V4C17.134 4 14 7.13401 14 11V19H20V11Z" fill="currentColor" />
              </svg>
            </div>

            <div className="testimonial-stars">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <svg key={starIdx} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              ))}
            </div>

            <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>

            <div className="testimonial-author">
              <div className="author-avatar">{item.name.charAt(0)}</div>
              <div className="author-info">
                <h4>{item.name}</h4>
                <p>
                  {item.position}, {item.company}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
