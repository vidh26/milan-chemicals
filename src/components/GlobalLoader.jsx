import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const GlobalLoader = () => {
  const { pathname } = useLocation();
  const [loadedPath, setLoadedPath] = useState(null);
  const loading = loadedPath !== pathname;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadedPath(pathname);
    }, 600);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="global-loader"
          role="status"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <motion.div
            className="loader-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <svg
              className="loader-test-tube"
              viewBox="0 0 120 180"
              role="img"
              aria-label="Test tube with rising blue bubbles"
            >
              <defs>
                <clipPath id="loader-tube-clip">
                  <path d="M47 29h26v59c0 15 23 30 23 48a36 36 0 0 1-72 0c0-18 23-33 23-48V29z" />
                </clipPath>
              </defs>
              <path
                className="loader-tube-glass"
                d="M42 22h36v9h-5v57c0 15 23 30 23 48a36 36 0 0 1-72 0c0-18 23-33 23-48V31h-5z"
              />
              <path className="loader-tube-rim" d="M39 22h42M46 32h28" />
              <path
                className="loader-tube-liquid"
                d="M36 116c13-7 35-7 48 0v19a24 24 0 0 1-48 0z"
                clipPath="url(#loader-tube-clip)"
              />
              <g clipPath="url(#loader-tube-clip)">
                <circle className="loader-bubble bubble-one" cx="48" cy="130" r="4" />
                <circle className="loader-bubble bubble-two" cx="68" cy="138" r="3" />
                <circle className="loader-bubble bubble-three" cx="57" cy="136" r="2.5" />
              </g>
            </svg>
            <span className="loader-label">Loading</span>
          </motion.div>
          <motion.div
            className="loader-progress-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlobalLoader;
