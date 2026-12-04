import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="product-detail-page pt-24 pb-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="separator">/</span>
          <Link to="/products">Products</Link>
          <span className="separator">/</span>
          <span className="current">{product.name}</span>
        </nav>

        <div className="product-detail-content">
          <div className="detail-header">
            <motion.div
              className="detail-image-box"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="image-wrapper">
                <img src={product.image} alt={product.name} />
              </div>
            </motion.div>

            <motion.div
              className="detail-info-box"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="category-tag">{product.category}</span>
              <h1 className="product-title">{product.name}</h1>

              <div className="product-meta">
                {product.abbr && <span className="meta-item badge">{product.abbr}</span>}
                {product.cas !== '—' && (
                  <span className="meta-item">
                    <strong>CAS:</strong> {product.cas}
                  </span>
                )}
                <span className="meta-item">
                  <strong>Formula:</strong> {product.formula}
                </span>
                <span className="meta-item">
                  <strong>Purity:</strong> {product.purity}
                </span>
              </div>

              <p className="product-long-desc">{product.longDescription}</p>

              <div className="action-buttons">
                <Link to="/contact" className="btn-inquire">
                  Inquire Now
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M22 2L11 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 2L15 22L11 13L2 9L22 2Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="specifications-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="section-subtitle">Specifications</h2>
            <div className="table-responsive">
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Appearance</td>
                    <td>{product.appearance}</td>
                  </tr>
                  <tr>
                    <td>Solubility</td>
                    <td>{product.solubility}</td>
                  </tr>
                  <tr>
                    <td>Assay</td>
                    <td>{product.assay}</td>
                  </tr>
                  <tr>
                    <td>Water content by KFR</td>
                    <td>{product.waterContent}</td>
                  </tr>
                  {product.cas !== '—' && (
                    <tr>
                      <td>CAS NO</td>
                      <td>{product.cas}</td>
                    </tr>
                  )}
                  <tr>
                    <td>MF</td>
                    <td>{product.formula}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetailPage;
