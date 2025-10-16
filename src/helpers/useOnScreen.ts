import { useEffect, useState, RefObject } from 'react';

interface UseOnScreenOptions {
  threshold?: number;
  root?: Element | null;
  rootMargin?: string;
}

const useOnScreen = (
  ref: RefObject<HTMLElement | null>,
  options: UseOnScreenOptions = {}
): boolean => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      {
        threshold: options.threshold || 0.75,
        root: options.root || null,
        rootMargin: options.rootMargin || '0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref, options.threshold, options.root, options.rootMargin]);

  return isIntersecting;
};

export default useOnScreen;

