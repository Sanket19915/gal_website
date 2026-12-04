import { useEffect } from 'react';

export default function useScrollReveal() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

    const animations = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);

        // Content stays visible by default, even if animation is unavailable.
        if (motionPreference.matches || target.contains(document.activeElement)) return;

        const animation = target.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 500, easing: 'cubic-bezier(.2, .7, .2, 1)' },
        );
        animations.set(target, animation);
        const forgetAnimation = () => animations.delete(target);
        animation.finished.then(forgetAnimation, forgetAnimation);
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

    function stopForReducedMotion() {
      if (!motionPreference.matches) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    }

    function revealFocusedContent(event) {
      animations.forEach((animation, element) => {
        if (element.contains(event.target)) animation.cancel();
      });
    }

    motionPreference.addEventListener('change', stopForReducedMotion);
    document.addEventListener('focusin', revealFocusedContent);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      motionPreference.removeEventListener('change', stopForReducedMotion);
      document.removeEventListener('focusin', revealFocusedContent);
    };
  }, []);
}
