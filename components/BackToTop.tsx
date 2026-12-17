import { useEffect, useRef } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { useLenis } from 'lenis/react';

export function BackToTop({ reading }: { reading: boolean }) {
  const lenis = useLenis();
  const button = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = button.current!;
    let range = 1;
    function measure() {
      range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      update();
    }
    function update() {
      const offset = window.scrollY;
      const progress = Math.min(1, Math.max(0, offset / range));
      const hidden = offset < Math.min(350, range / 2);
      if (el.hidden !== hidden) el.hidden = hidden;
      if (!hidden) el.style.setProperty('--scroll', String(progress));
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    }
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', update, { passive: true });
    measure();
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', update);
    };
  }, [reading]);

  function back() {
    const immediate = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis) lenis.scrollTo(0, { immediate, duration: 0.85 });
    else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
    document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
  }

  return (
    <>
      {reading && (
        <div ref={bar} aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-accent dark:bg-dark-accent" />
      )}
      <button ref={button} hidden type="button" aria-label="Back to top" onClick={back}
        className="fixed bottom-4 right-4 z-30 h-11 w-11 rounded-full bg-background shadow-md dark:bg-dark-card sm:bottom-6 sm:right-6">
        <svg aria-hidden="true" viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="2">
          <circle cx="22" cy="22" r="20" stroke="currentColor" opacity=".12" />
          <circle cx="22" cy="22" r="20" stroke="currentColor" className="text-accent dark:text-dark-accent"
            pathLength="1" strokeDasharray="1" strokeDashoffset="calc(1 - var(--scroll))" strokeLinecap="round" />
        </svg>
        <FiArrowUp className="mx-auto" aria-hidden="true" size={19} />
      </button>
    </>
  );
}
