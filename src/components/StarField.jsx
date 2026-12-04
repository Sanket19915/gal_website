import { useEffect, useRef } from 'react';

const stars = Array.from({ length: 190 }, (_, index) => {
  const noise = (offset) => {
    const value = Math.sin((index + 1) * 127.1 + offset * 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  return {
    x: noise(1),
    y: noise(2),
    size: 0.7 + noise(3) * 0.9,
    opacity: 0.25 + noise(4) * 0.25,
    depth: 0.04 + noise(5) * 0.1,
    sparkle: index % 6 === 0,
    phase: noise(6) * Math.PI * 2,
    twinkleSpeed: 0.7 + noise(7) * 0.6,
  };
});

export default function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let lastDraw = -Infinity;
    let started = false;
    let idleCallback = 0;
    let startTimer = 0;

    function render(time) {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const nextRatio = Math.min(window.devicePixelRatio || 1, nextWidth <= 680 ? 1.5 : 2);

      if (width !== nextWidth || height !== nextHeight || pixelRatio !== nextRatio) {
        width = nextWidth;
        height = nextHeight;
        pixelRatio = nextRatio;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const count = Math.min(stars.length, Math.max(38, Math.round(width * height / 9600)));
      const scroll = reducedMotion.matches ? 0 : window.scrollY;

      stars.slice(0, count).forEach((star) => {
        const x = star.x * width;
        const y = ((star.y * height - scroll * star.depth) % height + height) % height;
        const light = reducedMotion.matches ? 0.65 : 0.5 + 0.5 * Math.sin(time * 0.001 * star.twinkleSpeed + star.phase);
        const size = star.sparkle ? star.size * (2.9 + light * 0.6) : star.size;
        const opacity = star.sparkle ? Math.min(0.85, star.opacity + light * 0.35) : star.opacity;

        if (star.sparkle) {
          const glow = context.createRadialGradient(x, y, 0, x, y, size * 3);
          glow.addColorStop(0, `rgba(59, 161, 209, ${0.1 + light * 0.16})`);
          glow.addColorStop(1, 'rgba(59, 161, 209, 0)');
          context.fillStyle = glow;
          context.beginPath();
          context.arc(x, y, size * 3, 0, Math.PI * 2);
          context.fill();
        }

        context.fillStyle = `rgba(20, 125, 169, ${opacity})`;
        context.beginPath();

        if (star.sparkle) {
          // Four-point stars read clearly without covering nearby text.
          context.moveTo(x, y - size);
          context.quadraticCurveTo(x + size * 0.15, y - size * 0.15, x + size, y);
          context.quadraticCurveTo(x + size * 0.15, y + size * 0.15, x, y + size);
          context.quadraticCurveTo(x - size * 0.15, y + size * 0.15, x - size, y);
          context.quadraticCurveTo(x - size * 0.15, y - size * 0.15, x, y - size);
        } else {
          context.arc(x, y, size, 0, Math.PI * 2);
        }

        context.fill();
      });
    }

    function draw(time) {
      frame = 0;
      if (document.hidden) return;

      // Decorative motion uses less work on mobile and starts after the page is ready.
      const interval = 1000 / (width <= 680 ? 18 : 30);
      if (time - lastDraw >= interval || reducedMotion.matches) {
        render(time);
        lastDraw = time;
      }

      if (!reducedMotion.matches) frame = window.requestAnimationFrame(draw);
    }

    function scheduleDraw() {
      if (started && !frame) frame = window.requestAnimationFrame(draw);
    }

    function handleScroll() {
      if (!reducedMotion.matches) scheduleDraw();
    }

    function handleMotionChange() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastDraw = -Infinity;
      scheduleDraw();
    }

    function handleVisibility() {
      if (document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else {
        lastDraw = -Infinity;
        scheduleDraw();
      }
    }

    function start() {
      if (started) return;
      started = true;
      scheduleDraw();
    }

    function scheduleStart() {
      if ('requestIdleCallback' in window) idleCallback = window.requestIdleCallback(start, { timeout: 1200 });
      else startTimer = window.setTimeout(start, 300);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleDraw);
    reducedMotion.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibility);
    if (document.readyState === 'complete') scheduleStart();
    else window.addEventListener('load', scheduleStart, { once: true });

    return () => {
      window.cancelAnimationFrame(frame);
      if (idleCallback) window.cancelIdleCallback(idleCallback);
      window.clearTimeout(startTimer);
      window.removeEventListener('load', scheduleStart);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleDraw);
      reducedMotion.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="star-field" aria-hidden="true" />;
}
