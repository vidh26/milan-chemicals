import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import HeroWave from '../components/HeroWave';
import ContactSection from '../components/ContactSection';

const ContactPage = () => (
  <PageTransition>
    <div className="page-contact">
      <section className="contact-hero">
        <div className="contact-hero-bg" aria-hidden="true" />
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content container">
          <motion.h1
            className="contact-hero-title"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Get in <span className="text-gradient">Touch</span>
          </motion.h1>
          <motion.p
            className="contact-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Have questions about our chemical solutions? Our team of experts is ready to help you
            find the right formulation and discuss custom synthesis for your needs.
          </motion.p>
        </div>
        <HeroWave />
      </section>

      <ContactSection />
    </div>
  </PageTransition>
);

export default ContactPage;
