import { useEffect, useRef, useCallback } from 'react';

// useReveal returns a ref callback that can be attached to multiple elements.
// When an element becomes visible it receives the `reveal--visible` class.
// Options: { threshold, rootMargin, once }
export default function useReveal(options = {}) {
  const observerRef = useRef(null);
  const nodesRef = useRef(new Set());

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // Immediately show everything for reduced-motion users
      nodesRef.current.forEach((n) => n.classList.add('reveal--visible'));
      return;
    }

    const { threshold = 0.06, rootMargin = '0px 0px -8% 0px', once = true } = options;

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          if (once && observerRef.current) observerRef.current.unobserve(entry.target);
        }
      });
    }, { threshold, rootMargin });

    // observe already-registered nodes
    nodesRef.current.forEach((n) => observerRef.current.observe(n));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, [options]);

  // ref callback that can be used for multiple elements
  const ref = useCallback((node) => {
    if (!node) return;
    // mark base class if missing (developer should also add 'reveal' class via markup)
    if (!node.classList.contains('reveal')) node.classList.add('reveal');
    nodesRef.current.add(node);
    if (observerRef.current) observerRef.current.observe(node);
  }, []);

  return ref;
}
