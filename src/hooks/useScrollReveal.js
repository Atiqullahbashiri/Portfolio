import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

export const useScrollReveal = (threshold = 0.1) => {
  const [ref, inView] = useInView({
    threshold,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView && ref.current) {
      ref.current.classList.add('animate-fade-in');
    }
  }, [inView, ref]);

  return ref;
};