import { useEffect, useRef, useState } from 'react';

const ImageLightbox = () => {
  const [images, setImages] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const closeButtonRef = useRef(null);
  const activeImage = images[activeIndex];

  useEffect(() => {
    const handleImageClick = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      if (!target.alt.trim() || target.closest('a, button, .image-lightbox')) return;

      const pageImages = Array.from(document.querySelectorAll('img')).filter(
        (image) => image.alt.trim() && !image.closest('a, button, .image-lightbox')
      );
      const index = pageImages.indexOf(target);
      if (index < 0) return;

      setImages(
        pageImages.map((image) => ({
          src: image.currentSrc || image.src,
          alt: image.alt,
        }))
      );
      setActiveIndex(index);
      setZoom(1);
    };

    document.addEventListener('click', handleImageClick);
    return () => document.removeEventListener('click', handleImageClick);
  }, []);

  useEffect(() => {
    if (!activeImage) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setImages([]);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
        setZoom(1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % images.length);
        setZoom(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage, images.length]);

  if (!activeImage) return null;

  const changeZoom = (amount) => {
    setZoom((current) => Math.min(3, Math.max(0.5, Number((current + amount).toFixed(2)))));
  };

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
    setZoom(1);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
    setZoom(1);
  };

  return (
    <div
      className="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(event) => {
        if (event.target === event.currentTarget) setImages([]);
      }}
    >
      <div className="image-lightbox-toolbar">
        <p className="image-lightbox-caption" aria-live="polite">
          {activeImage.alt}
          <span>
            {activeIndex + 1} / {images.length}
          </span>
        </p>
        <div className="image-lightbox-controls">
          <button type="button" aria-label="Zoom out" onClick={() => changeZoom(-0.25)}>
            &minus;
          </button>
          <span className="image-lightbox-zoom">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in" onClick={() => changeZoom(0.25)}>
            +
          </button>
          <button type="button" aria-label="Reset zoom" onClick={() => setZoom(1)}>
            Reset
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            className="image-lightbox-close"
            aria-label="Close image viewer"
            onClick={() => setImages([])}
          >
            &times;
          </button>
        </div>
      </div>

      <div className="image-lightbox-stage">
        {images.length > 1 && (
          <button
            type="button"
            className="image-lightbox-arrow image-lightbox-previous"
            aria-label="Previous image"
            onClick={showPrevious}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}
        <img
          className="image-lightbox-image"
          src={activeImage.src}
          alt={activeImage.alt}
          style={{ transform: `scale(${zoom})` }}
        />
        {images.length > 1 && (
          <button
            type="button"
            className="image-lightbox-arrow image-lightbox-next"
            aria-label="Next image"
            onClick={showNext}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        )}
      </div>

      <p className="image-lightbox-hint">Use the arrow keys to browse. Press Esc to close.</p>
    </div>
  );
};

export default ImageLightbox;
