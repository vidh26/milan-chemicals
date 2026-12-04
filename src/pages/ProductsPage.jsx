import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import HeroWave from '../components/HeroWave';
import ProductsSection from '../components/ProductsSection';

const ProductsPage = () => (
  <PageTransition>
    <div className="page-products">
      <section className="products-hero">
        <div className="products-hero-overlay" />
        <div className="products-hero-particles">
          <div className="particle particle-1" />
          <div className="particle particle-2" />
          <div className="particle particle-3" />
        </div>
        <div className="products-hero-content container">
          <motion.h1
            className="products-hero-title"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Our <span className="text-gradient">Products</span>
          </motion.h1>
          <motion.p
            className="products-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Explore our comprehensive range of high-purity chemicals, industrial compounds, and
            specialty formulations engineered for excellence.
          </motion.p>
          <motion.div
            className="products-hero-metrics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <div className="hero-metric">
              <span className="hero-metric-value">9+</span>
              <span className="hero-metric-label">Products</span>
            </div>
            <div className="hero-metric-sep" />
            <div className="hero-metric">
              <span className="hero-metric-value">99.9%</span>
              <span className="hero-metric-label">Max Purity</span>
            </div>
            <div className="hero-metric-sep" />
            <div className="hero-metric">
              <span className="hero-metric-value">12+</span>
              <span className="hero-metric-label">Industries</span>
            </div>
          </motion.div>
        </div>
        <HeroWave />
      </section>

      <ProductsSection compact={false} />

      <section className="products-bottom-cta container">
        <div className="products-cta-card">
          <div className="products-cta-bg-decor" />
          <div className="products-cta-content">
            <h2>Can&apos;t find what you&apos;re looking for?</h2>
            <p>
              Our team of chemical experts can create custom formulations tailored to your exact
              requirements. Get in touch with us today.
            </p>
          </div>
          <div className="products-cta-actions">
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
            <a href="tel:+918141111421" className="btn btn-outline-light">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22 16.92V19.92C22 20.48 21.56 20.94 21 20.98C20.56 21.02 20.11 21.04 19.67 21.04C10.74 21.04 3.5 13.8 3.5 4.87C3.5 4.43 3.52 3.98 3.56 3.54C3.6 2.98 4.06 2.54 4.62 2.54H7.62C8.14 2.54 8.58 2.93 8.64 3.45C8.7 4.02 8.82 4.58 8.99 5.11C9.14 5.59 9.01 6.11 8.64 6.48L7.39 7.73C8.82 10.27 10.88 12.33 13.42 13.76L14.67 12.51C15.04 12.14 15.56 12.01 16.04 12.16C16.57 12.33 17.13 12.45 17.7 12.51C18.22 12.57 18.61 13.01 18.61 13.53V16.92H22Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  </PageTransition>
);

export default ProductsPage;
