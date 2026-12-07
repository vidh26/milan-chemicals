import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ContactSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ fullName: '', email: '', company: '', message: '' });
  };

  return (
    <>
      <section className="contact-content-section container" id="contact">
        <div className="section-header" style={{ marginBottom: '3rem' }}>
          <div className="section-tag">Contact Us</div>
          <h2 className="section-title">Let&apos;s Start a Conversation</h2>
          <p className="section-subtitle">
            We are dedicated to providing world-class customer service and rapid response times
            to our global partners.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-wrapper">
            <div className="contact-info-cards">
              <motion.div
                className="contact-info-card"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: shouldReduceMotion ? 0.15 : 0.55 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.25 } }
                }
              >
                <div className="contact-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h4>Global Headquarters</h4>
                  <p>
                    Milan Chemicals,
                    <br />
                    PLOT NO. 4801/A/7, GIDC, ANKLESHWAR- 393002.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="contact-info-card"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.55,
                  delay: shouldReduceMotion ? 0 : 0.1,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { scale: 1.015, transition: { duration: 0.25 } }
                }
              >
                <div className="contact-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 6l-10 7L2 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h4>Email Us</h4>
                  <p>
                    <a href="mailto:milanchemicalsank@gmail.com">milanchemicalsank@gmail.com</a>
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="contact-info-card"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.55,
                  delay: shouldReduceMotion ? 0 : 0.2,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, rotate: 0.25, transition: { duration: 0.25 } }
                }
              >
                <div className="contact-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h4>Call Us</h4>
                  <p>
                    <a href="tel:+918141111421">+91 8141111421</a>
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-full-name">Full Name</label>
                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  className="form-control"
                  placeholder="Akash Raval"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="akash.email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-company">Company / Organization</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  className="form-control"
                  placeholder="Your Company Ltd."
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-control"
                  placeholder="Tell us about your chemical requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {submitted && (
                <p
                  role="status"
                  style={{
                    color: '#16a34a',
                    backgroundColor: '#16a34a14',
                    border: '1px solid #16a34a33',
                    borderRadius: '8px',
                    padding: '0.75rem 1rem',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                  }}
                >
                  Thank you for your message! Our team will get back to you shortly.
                </p>
              )}

              <button type="submit" className="btn btn-primary contact-submit-btn">
                Send Message
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginLeft: '8px' }}
                >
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
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-map-section" style={{ width: '100%', lineHeight: 0 }}>
        <iframe
          src="https://maps.google.com/maps?q=PLOT%20NO.%204801/A/7,%20GIDC,%20ANKLESHWAR-%20393002&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="450"
          style={{ border: 0, display: 'block' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Our Location"
        />
      </section>
    </>
  );
};

export default ContactSection;
