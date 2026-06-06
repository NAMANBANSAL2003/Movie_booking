import { useEffect, useRef } from 'react';

export default function AutoSlider({ children, className = '', speed = 1, pauseOnHover = false }) {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const directionRef = useRef(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let lastTime = performance.now();

    function step(now) {
      const elapsed = now - lastTime;
      lastTime = now;
      // pixels per second (speed * 30 px/s)
      const pxPerSec = 30 * speed;
      const delta = (pxPerSec * elapsed) / 1000 * directionRef.current;

      // Apply scroll
      el.scrollLeft += delta;

      // When reaching the end, wrap back to start to create continuous loop
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 1) {
        // small jump back to start
        el.scrollLeft = 0;
      }

      rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);

    let isPaused = false;
    function onMouseEnter() {
      if (!pauseOnHover) return;
      isPaused = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    }
    function onMouseLeave() {
      if (!pauseOnHover) return;
      if (isPaused) {
        lastTime = performance.now();
        rafRef.current = requestAnimationFrame(step);
        isPaused = false;
      }
    }

    if (pauseOnHover) {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (pauseOnHover) {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, [speed, pauseOnHover]);

  return (
    <div
      ref={ref}
      className={`${className} overflow-x-auto whitespace-nowrap scroll-smooth`}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {children}
    </div>
  );
}
