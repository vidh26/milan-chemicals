import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const progressRadius = 24.25;
const progressCircumference = 2 * Math.PI * progressRadius;

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(() => window.scrollY > 120);
  const previousPathname = useRef(pathname);
  const hasMounted = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const pathChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (!hash && (pathChanged || !hasMounted.current)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    hasMounted.current = true;
  }, [pathname, hash]);

  useEffect(() => {
    let frameId;

    const updateScrollState = () => {
      frameId = undefined;

      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollableHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;

      setScrollProgress(
        scrollableHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollableHeight) * 100)) : 0
      );
      setIsVisible(scrollTop > 120);
    };

    const handleScroll = () => {
      if (frameId === undefined) frameId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-scroll-to-top', isVisible);
    return () => document.body.classList.remove('has-scroll-to-top');
  }, [isVisible]);

  return (
    <button
      type="button"
      className={`scroll-to-top${isVisible ? ' visible' : ''}`}
      onClick={() => {
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth';
        window.scrollTo({ top: 0, left: 0, behavior });
      }}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      <svg className="scroll-to-top-ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle
          cx="26"
          cy="26"
          r={progressRadius}
          fill="none"
          stroke="var(--color-accent)"
          strokeOpacity="0.28"
          strokeWidth="3.5"
        />
        <circle
          className="scroll-to-top-progress"
          cx="26"
          cy="26"
          r={progressRadius}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="3.5"
          strokeDasharray={progressCircumference}
          strokeDashoffset={progressCircumference * (1 - scrollProgress / 100)}
          strokeLinecap="round"
        />
      </svg>
      <span className="scroll-to-top-center">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 19V5m0 0L6 11m6-6 6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
};

export default ScrollToTop;
