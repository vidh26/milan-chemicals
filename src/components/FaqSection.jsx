import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const faqs = [
  {
    question: 'What industries do you primarily serve?',
    answer:
      'We serve a wide range of industries including pharmaceuticals, agriculture, textiles, coatings, adhesives, and electronics. Our versatile production lines allow us to synthesize compounds tailored to the strict regulatory and performance standards of each sector.',
  },
  {
    question: 'Can you handle custom synthesis requests?',
    answer:
      'Yes, our R&D team specializes in custom synthesis and contract manufacturing. Whether you need a novel catalyst or a specific polymer blend, we can scale from lab-scale milligram batches to full commercial metric ton production.',
  },
  {
    question: 'What quality control standards do you follow?',
    answer:
      'We operate under strict ISO 9001:2015 and ISO 14001 certifications. Every batch undergoes rigorous analytical testing—including NMR, HPLC, and GC-MS—to ensure 99.9% purity and consistency before leaving our facility.',
  },
  {
    question: 'Do you offer international shipping?',
    answer:
      'Absolutely. We have a robust global logistics network that handles complex international shipping requirements, including hazmat transport, cold chain logistics, and customs clearance for over 50 countries.',
  },
  {
    question: 'What information do you need to start a new project?',
    answer:
      'To start a new project, we typically need to understand your specific chemical requirements, desired volumes, timeline, and any regulatory constraints.',
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container faq-grid">
        <motion.div
          className="faq-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Chemical Manufacturing FAQs</div>
          <h2 className="section-title">Everything You Need to Know</h2>
          <p className="faq-description">
            Find answers to the most common questions about our capabilities, quality control
            processes, and global operations.
          </p>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.article
                key={idx}
                className={`faq-card ${isOpen ? 'active' : ''}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: idx % 2 === 0 ? -14 : 14,
                        y: 10,
                        scale: 0.99,
                      }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  duration: shouldReduceMotion ? 0.15 : 0.65,
                }}
              >
                <motion.div
                  className="faq-progress-border"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />

                <button
                  type="button"
                  className="faq-question"
                  id={`faq-question-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="faq-number">{String(idx + 1).padStart(2, '0')}</div>
                  <h3>{faq.question}</h3>
                  <div className={`faq-icon-wrapper ${isOpen ? 'active' : ''}`}>
                    <span className="faq-icon-line horizontal" />
                    <span className="faq-icon-line vertical" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.32, ease: 'easeInOut' },
                        opacity: { duration: 0.2 },
                      }}
                      className="faq-answer-motion"
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`faq-question-${idx}`}
                    >
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
