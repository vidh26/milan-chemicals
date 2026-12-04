import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { products } from '../data/products';

const ProductsSection = ({ compact = true }) => {
  const shouldReduceMotion = useReducedMotion();
  const displayedProducts = compact ? products.slice(0, 3) : products;
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState(products[0]?.id ?? '');
  const selectedProduct = products.find((product) => product.id === rfqProduct);
  const [rfqForm, setRfqForm] = useState({ name: '', phone: '', email: '', quantityKg: '' });
  const [rfqSubmitting, setRfqSubmitting] = useState(false);
  const [rfqMessage, setRfqMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!rfqOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !rfqSubmitting) setRfqOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [rfqOpen, rfqSubmitting]);

  const openRfq = (productId) => {
    setRfqProduct(productId);
    setRfqForm({ name: '', phone: '', email: '', quantityKg: '' });
    setRfqMessage({ type: '', text: '' });
    setRfqOpen(true);
  };

  const handleRfqSubmit = async (event) => {
    event.preventDefault();
    setRfqSubmitting(true);
    setRfqMessage({ type: '', text: '' });

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/rfq.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...rfqForm, quantityKg: Number(rfqForm.quantityKg), productId: rfqProduct }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.error || 'Unable to send your request. Please try again.');
      }

      setRfqMessage({
        type: 'success',
        text: 'Your quote request has been sent. Our team will contact you shortly.',
      });
      setRfqForm({ name: '', phone: '', email: '', quantityKg: '' });
    } catch (error) {
      setRfqMessage({
        type: 'error',
        text: error.message || 'Unable to send your request. Please try again.',
      });
    } finally {
      setRfqSubmitting(false);
    }
  };

  const gridVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
    },
  };

  const cardVariants = {
    hidden: (index) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: index % 3 === 1 ? 18 : index % 3 === 2 ? -18 : 0,
            y: index % 3 === 0 ? 28 : 14,
            rotate: index % 2 === 0 ? -0.5 : 0.5,
            scale: 0.97,
          },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.15 : 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="products-section container" id="product">
      <div className="products-header">
        <div className="products-header-text">
          <motion.div
            className="section-tag"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            Our products
          </motion.div>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            All-In-One Chemical Solutions
          </motion.h2>
          <motion.p
            className="section-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            From pharmaceutical intermediates to specialty chemicals, we offer high-purity
            compounds engineered for excellence.
          </motion.p>
        </div>
      </div>

      <motion.div
        className={`products-grid ${compact ? 'products-grid-compact' : ''}`}
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {displayedProducts.map((product, index) => (
          <motion.div
            key={product.cas + product.abbr}
            custom={index}
            variants={cardVariants}
          >
            <div className="product-card">
              <div className="product-card-glow" />
              <div className="product-image-container">
                <div className="product-category-badge">{product.category}</div>
                <img src={product.image} alt={product.name} className="product-img" />
              </div>

              <div className="product-info">
                <div className="product-name-row">
                  <h3 className="product-name">{product.name}</h3>
                  <span className="product-abbr">{product.abbr}</span>
                </div>

                <div className="product-meta-row">
                  <span className="product-formula">{product.formula}</span>
                  <div className="purity-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <polyline
                        points="22,4 12,14.01 9,11.01"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{product.purity}</span>
                  </div>
                </div>

                <p className="product-desc">{product.description}</p>

                <div className="product-applications">
                  {product.applications.map((app) => (
                    <span key={app} className="application-tag">
                      {app}
                    </span>
                  ))}
                </div>

                <div className="product-card-index" aria-hidden="true">
                  <span className="product-card-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="product-card-index-line" />
                </div>

                <div className="product-actions">
                  <Link
                    to={`/product/${product.id}`}
                    className="product-detail-link"
                  >
                    <span>View Details</span>
                    <span className="product-detail-arrow" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <polyline points="12,5 19,12 12,19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </Link>
                  <div className="product-actions-meta">
                    <button
                      type="button"
                      className="btn-quote"
                      onClick={() => openRfq(product.id)}
                    >
                      <span>Request Quote</span>
                    </button>
                    {product.cas !== '—' && (
                      <span className="product-cas">CAS: {product.cas}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {compact && (
        <motion.div
          className="products-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.3 }}
        >
          <Link to="/products" className="btn btn-primary products-view-all">
            View All Products
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="12,5 19,12 12,19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      )}

      {!compact && (
        <motion.div
          className="products-stats-banner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="stat-banner-item">
            <span className="stat-banner-number text-gradient">9</span>
            <span className="stat-banner-label">Chemical Products</span>
          </div>
          <div className="stat-banner-divider" />
          <div className="stat-banner-item">
            <span className="stat-banner-number text-gradient">99.5%</span>
            <span className="stat-banner-label">Maximum Purity</span>
          </div>
          <div className="stat-banner-divider" />
          <div className="stat-banner-item">
            <span className="stat-banner-number text-gradient">ISO</span>
            <span className="stat-banner-label">Certified Quality</span>
          </div>
          <div className="stat-banner-divider" />
          <div className="stat-banner-item">
            <span className="stat-banner-number text-gradient">24/7</span>
            <span className="stat-banner-label">Technical Support</span>
          </div>
        </motion.div>
      )}

      {rfqOpen && (
        <div
          className="rfq-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !rfqSubmitting) setRfqOpen(false);
          }}
        >
          <div
            className="rfq-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rfq-modal-title"
          >
            <div className="rfq-modal-header">
              <div>
                <span className="section-tag">Request for quotation</span>
                <h2 id="rfq-modal-title">Tell us what you need</h2>
              </div>
              <button
                type="button"
                className="rfq-close-btn"
                aria-label="Close quote request"
                onClick={() => setRfqOpen(false)}
                disabled={rfqSubmitting}
              >
                &times;
              </button>
            </div>

            <form className="rfq-form" onSubmit={handleRfqSubmit}>
              <div className="form-group">
                <label htmlFor="rfq-name">Name</label>
                <input
                  id="rfq-name"
                  className="form-control"
                  type="text"
                  autoComplete="name"
                  maxLength="100"
                  value={rfqForm.name}
                  onChange={(event) => setRfqForm({ ...rfqForm, name: event.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rfq-phone">Phone number</label>
                <input
                  id="rfq-phone"
                  className="form-control"
                  type="tel"
                  autoComplete="tel"
                  maxLength="30"
                  value={rfqForm.phone}
                  onChange={(event) => setRfqForm({ ...rfqForm, phone: event.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rfq-email">Email address</label>
                <input
                  id="rfq-email"
                  className="form-control"
                  type="email"
                  autoComplete="email"
                  maxLength="254"
                  value={rfqForm.email}
                  onChange={(event) => setRfqForm({ ...rfqForm, email: event.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rfq-product-name">Chemical</label>
                <input
                  id="rfq-product-name"
                  className="form-control"
                  type="text"
                  value={selectedProduct?.name || ''}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label htmlFor="rfq-quantity">Quantity required (kg)</label>
                <input
                  id="rfq-quantity"
                  className="form-control"
                  type="number"
                  min="0.1"
                  max="1000000"
                  step="0.001"
                  value={rfqForm.quantityKg}
                  onChange={(event) =>
                    setRfqForm({ ...rfqForm, quantityKg: event.target.value })
                  }
                  required
                />
              </div>

              {rfqMessage.text && (
                <p className={`rfq-status rfq-status-${rfqMessage.type}`} role="status">
                  {rfqMessage.text}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary rfq-submit-btn"
                disabled={rfqSubmitting}
              >
                {rfqSubmitting ? 'Sending...' : 'Send quote request'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductsSection;
