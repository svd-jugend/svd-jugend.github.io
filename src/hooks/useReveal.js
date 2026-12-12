import { useEffect, useRef } from 'react';

/**
 * useReveal — IntersectionObserver-basierter Scroll-Reveal Hook
 * Fügt der referenzierten DOM-Node die Klasse 'visible' hinzu,
 * sobald sie in den Viewport scrollt.
 *
 * @param {object} options - IntersectionObserver Optionen
 * @returns {React.RefObject} ref — an das zu animierende Element binden
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el); // Einmalig — kein Flackern beim Zurückscrollen
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
        ...options,
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * useRevealGroup — Gibt ein Array von Refs zurück für staggered reveals
 * auf mehreren Elementen einer Gruppe.
 *
 * @param {number} count - Anzahl der zu animierenden Elemente
 * @returns {React.RefObject[]} refs
 */
export function useRevealGroup(count) {
  const refs = Array.from({ length: count }, () => useRef(null));

  useEffect(() => {
    const observers = refs.map((ref, i) => {
      const el = ref.current;
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add('visible'), i * 80);
            observer.unobserve(el);
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return refs;
}
