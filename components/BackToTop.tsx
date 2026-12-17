import { useEffect, useRef } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { useLenis } from 'lenis/react';

export function BackToTop() {
  const lenis = useLenis();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = button.current!;
    function update() {
      const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / range));
      el.style.setProperty('--scroll', String(progress));
      el.hidden = window.scrollY < Math.min(350, range / 2);
    }
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);

  function back() {
    const immediate = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis) lenis.scrollTo(0, { immediate, duration: 0.85 });
    else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
    document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
  }

  return (
    <button ref={button} hidden type="button" aria-label="Back to top" onClick={back}
      className="fixed bottom-4 right-4 z-30 h-11 w-11 rounded-full bg-background shadow-md dark:bg-dark-card sm:bottom-6 sm:right-6">
      <svg aria-hidden="true" viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="2">
        <circle cx="22" cy="22" r="20" stroke="currentColor" opacity=".12" />
        <circle cx="22" cy="22" r="20" stroke="currentColor" className="text-accent dark:text-dark-accent"
          pathLength="1" strokeDasharray="1" strokeDashoffset="calc(1 - var(--scroll))" strokeLinecap="round" />
      </svg>
      <FiArrowUp className="mx-auto" aria-hidden="true" size={19} />
    </button>
  );
}
