import { useRef, useEffect, useCallback } from 'react';

const TRAIL_COUNT = 5;

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);
  const mousePos = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
  });
  const ringPos = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
  });
  const trailPositions = useRef(
    Array.from({ length: TRAIL_COUNT }, () => ({
      x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
      y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    }))
  );
  const rafRef = useRef();

  const createRipple = useCallback((x, y) => {
    const ripple = document.createElement('div');
    ripple.className = 'cursor-click-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, []);

  useEffect(() => {
    if (dotRef.current && ringRef.current) {
      dotRef.current.style.opacity = '0';
      ringRef.current.style.opacity = '0';
    }
    trailRefs.current.forEach((el) => {
      if (el) el.style.opacity = '0';
    });

    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (dotRef.current && ringRef.current) {
        dotRef.current.style.opacity = '1';
        ringRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      trailRefs.current.forEach((el) => {
        if (el) el.style.opacity = '1';
      });
    };

    const onClick = (e) => {
      createRipple(e.clientX, e.clientY);
    };

    const animate = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const target = i === 0 ? mousePos.current : trailPositions.current[i - 1];
        const ease = 0.12 - i * 0.015;
        trailPositions.current[i].x += (target.x - trailPositions.current[i].x) * ease;
        trailPositions.current[i].y += (target.y - trailPositions.current[i].y) * ease;
        if (trailRefs.current[i]) {
          trailRefs.current[i].style.transform = `translate3d(${trailPositions.current[i].x}px, ${trailPositions.current[i].y}px, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(rafRef.current);
    };
  }, [createRipple]);

  useEffect(() => {
    const onMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer';

      if (isInteractive) {
        dotRef.current?.classList.add('hovered');
        ringRef.current?.classList.add('hovered');
      } else {
        dotRef.current?.classList.remove('hovered');
        ringRef.current?.classList.remove('hovered');
      }
    };

    const onMouseLeave = () => {
      dotRef.current?.classList.add('hidden');
      ringRef.current?.classList.add('hidden');
      trailRefs.current.forEach((el) => el?.classList.add('hidden'));
    };

    const onMouseEnter = () => {
      dotRef.current?.classList.remove('hidden');
      ringRef.current?.classList.remove('hidden');
      trailRefs.current.forEach((el) => el?.classList.remove('hidden'));
    };

    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={ringRef} className="custom-cursor-ring" />
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="cursor-trail-dot"
          style={{
            opacity: 0,
            width: `${5 - i * 0.6}px`,
            height: `${5 - i * 0.6}px`,
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;
