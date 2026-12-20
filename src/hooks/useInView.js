import { useEffect, useRef, useState } from 'react';

/**
 * Observe when an element approaches or enters the viewport.
 * Supports lazy mounting and scroll-triggered reveal animations.
 * @param {{ threshold?: number, rootMargin?: string, triggerOnce?: boolean }} [options]
 */
export function useInView({
  threshold = 0.08,
  rootMargin = '120px 0px',
  triggerOnce = true,
} = {}) {
  const elementRef = useRef(null);
  const [isInView, setIsInView] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const targetNode = elementRef.current;
    if (!targetNode || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return undefined;
    }

    if (triggerOnce && isInView) {
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.unobserve(targetNode);
          }
          return;
        }
        if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(targetNode);
    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, isInView]);

  return { ref: elementRef, isInView };
}
