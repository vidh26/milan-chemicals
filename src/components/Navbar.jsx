import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHeroPage =
    location.pathname === '/' ||
    location.pathname === '/products' ||
    location.pathname === '/about' ||
    location.pathname === '/contact';

  const [navbarTransparent, setNavbarTransparent] = useState(
    () => isHeroPage && window.scrollY < 50
  );
  const [activeNavKey, setActiveNavKey] = useState(() => {
    if (location.pathname === '/products' || location.pathname.startsWith('/product/')) {
      return 'products';
    }
    if (location.pathname === '/about') return 'about';
    if (location.pathname === '/contact') return 'contact';
    return 'home';
  });
  const [openForPath, setOpenForPath] = useState(null);
  const mobileMenuOpen = openForPath === location.pathname;

  const setMobileMenuOpen = (open) => {
    setOpenForPath(open ? location.pathname : null);
  };

  const navItems = [
    { key: 'home', to: '/', label: 'Home', activePath: '/' },
    { key: 'about', to: '/about', label: 'About Us', targetId: 'about', activePath: '/about' },
    {
      key: 'products',
      to: '/products',
      label: 'Products',
      targetId: 'product',
      activePath: '/products',
    },
    { key: 'faqs', to: '/#faq', label: 'FAQs', targetId: 'faq' },
    { key: 'clients', to: '/#clients', label: 'Our Clients', targetId: 'clients' },
    {
      key: 'contact',
      to: '/contact',
      label: 'Contact Us',
      targetId: 'contact',
      activePath: '/contact',
    },
  ];

  useEffect(() => {
    let frameId = null;

    const updateNavigation = () => {
      frameId = null;

      const hero = document.querySelector(
        '.hero-section, .products-hero, .about-hero, .contact-hero'
      );
      setNavbarTransparent(
        Boolean(isHeroPage && hero && hero.getBoundingClientRect().bottom > 110)
      );

      if (location.pathname !== '/') return;

      const activationLine = Math.min(180, window.innerHeight * 0.25);
      let currentKey = 'home';
      const sections = [
        ['about', 'about'],
        ['product', 'products'],
        ['faq', 'faqs'],
        ['clients', 'clients'],
        ['contact', 'contact'],
      ];

      sections.forEach(([id, key]) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentKey = key;
        }
      });

      setActiveNavKey(currentKey);
    };

    const scheduleNavigationUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateNavigation);
    };

    updateNavigation();
    window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
    window.addEventListener('resize', scheduleNavigationUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleNavigationUpdate);
      window.removeEventListener('resize', scheduleNavigationUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [isHeroPage, location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenForPath(null);
    };
    const handleResize = () => {
      if (window.innerWidth > 1024) setOpenForPath(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isHomeHero = location.pathname === '/' && navbarTransparent;
  const navClass = `navbar ${navbarTransparent ? 'navbar-transparent' : 'navbar-scrolled'}${isHomeHero ? ' navbar-home-hero' : ''}`;

  const handleNavClick = (event, item) => {
    setMobileMenuOpen(false);

    if (item.to === '/' && location.pathname === '/') {
      event.preventDefault();
      if (location.hash) navigate('/', { replace: true });
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      window.scrollTo({ top: 0, behavior });
      return;
    }

    if (['faqs', 'clients'].includes(item.key) && location.pathname === '/') {
      event.preventDefault();
      if (location.hash !== `#${item.targetId}`) {
        navigate(`/#${item.targetId}`);
        return;
      }

      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      document.getElementById(item.targetId)?.scrollIntoView({
        behavior,
        block: 'start',
      });
      return;
    }

    if (item.targetId && item.activePath === location.pathname) {
      event.preventDefault();
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      document.getElementById(item.targetId)?.scrollIntoView({
        behavior,
        block: 'start',
      });
    }
  };

  const currentNavKey =
    location.pathname === '/products' || location.pathname.startsWith('/product/')
      ? 'products'
      : location.pathname === '/about'
        ? 'about'
        : location.pathname === '/contact'
          ? 'contact'
          : activeNavKey;

  const isItemActive = (item) => item.key === currentNavKey;

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: { x: 0, transition: { type: 'spring', damping: 25, stiffness: 200 } },
    exit: { x: '100%', transition: { duration: 0.3, ease: 'easeInOut' } },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.1 + index * 0.08, duration: 0.4, ease: 'easeOut' },
    }),
  };

  return (
    <>
      <motion.nav
        className={navClass}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar-container">
          <div className="navbar-logo">
            <Link to="/" className="navbar-brand">
              <motion.img
                src={isHomeHero ? '/MILAN CHEM LOGO_PNG_W.png' : '/MILAN CHEM LOGO_PNG_BLUE.png'}
                alt="Milan Chemicals Logo"
                className="navbar-logo-img"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
            </Link>
          </div>

          <div className="navbar-right">
            <div className="navbar-links">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-link${isItemActive(item) ? ' active' : ''}${item.key === 'contact' ? ' nav-link-cta' : ''}`}
                  onClick={(event) => handleNavClick(event, item)}
                >
                  {item.label}
                  {isItemActive(item) && (
                    <motion.span
                      className="nav-active-indicator"
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="hamburger-line line-1" />
            <span className="hamburger-line line-2" />
            <span className="hamburger-line line-3" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              className="mobile-drawer"
              id="mobile-navigation"
              aria-label="Mobile navigation"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="mobile-drawer-header">
                <button
                  type="button"
                  className="mobile-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div className="mobile-drawer-content">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    custom={idx}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      to={item.to}
                      className={`mobile-nav-link${isItemActive(item) ? ' active' : ''}`}
                      onClick={(event) => handleNavClick(event, item)}
                    >
                      <span className="mobile-link-text">{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
