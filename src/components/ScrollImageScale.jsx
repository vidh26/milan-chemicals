import { useEffect } from 'react';

const imageSelector = 'img:not(.navbar-logo-img):not(.footer-logo-img)';

const ScrollImageScale = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const container = document.querySelector('.app-container');
    if (!container) return undefined;

    let images = [];
    let frameId = null;

    const updateScales = () => {
      frameId = null;
      const viewportCenter = window.innerHeight / 2;

      images.forEach((image) => {
        const bounds = image.getBoundingClientRect();
        const maxDistance = (window.innerHeight + bounds.height) / 2;
        const distance = Math.abs(bounds.top + bounds.height / 2 - viewportCenter);
        const visibility = Math.max(0, Math.min(1, 1 - distance / maxDistance));
        const easedVisibility = visibility * visibility * (3 - 2 * visibility);
        image.style.setProperty('--scroll-image-scale', (0.96 + easedVisibility * 0.04).toFixed(4));
      });
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateScales);
    };

    const refreshImages = () => {
      images = Array.from(container.querySelectorAll(imageSelector));
      scheduleUpdate();
    };

    const mutationObserver = new MutationObserver(refreshImages);
    mutationObserver.observe(container, { childList: true, subtree: true });
    container.addEventListener('load', scheduleUpdate, true);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    refreshImages();

    return () => {
      mutationObserver.disconnect();
      container.removeEventListener('load', scheduleUpdate, true);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      images.forEach((image) => image.style.removeProperty('--scroll-image-scale'));
    };
  }, []);

  return null;
};

export default ScrollImageScale;
