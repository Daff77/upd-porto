import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  as?: 'div' | 'section' | 'article';
  className?: string;
  delay?: number;
  /** Mount expensive content near the viewport. The wrapper must reserve its height. */
  defer?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  defer = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(!defer);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || (reduced && !defer)) {
      setMounted(true);
      setIsVisible(true);
      return;
    }

    const reveal = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      reveal.disconnect();
    }, { threshold: 0.15 });
    const preload = defer && new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setMounted(true);
      if (reduced) setIsVisible(true);
      else reveal.observe(el);
    }, { rootMargin: '400px 0px' });

    (preload || reveal).observe(el);
    return () => {
      if (preload) preload.disconnect();
      reveal.disconnect();
    };
  }, [defer]);

  const sharedProps = {
    ref: ref as React.RefObject<never>,
    className: `reveal ${isVisible ? 'is-visible' : ''} ${className}`,
    style: delay ? { transitionDelay: `${delay}ms` } : undefined,
  };

  return <Tag {...sharedProps}>{mounted && children}</Tag>;
};
