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
            <div className="loader-molecule">
              <div className="molecule-center" />
              <div className="molecule-orbit orbit-1">
                <div className="molecule-electron" />
              </div>
              <div className="molecule-orbit orbit-2">
                <div className="molecule-electron" />
              </div>
              <div className="molecule-orbit orbit-3">
                <div className="molecule-electron" />
              </div>
            </div>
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
