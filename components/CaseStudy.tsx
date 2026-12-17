import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiArrowRight, FiBookOpen } from 'react-icons/fi';
import type { Project } from '../types';
import { NOTES } from '../content/notes';
import { AppLink } from './navigation';

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${fraction})`;
    }
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);
  return createPortal(
    <div
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-accent dark:bg-dark-accent"
    />,
    document.body,
  );
}

const section = 'space-y-5 border-t border-border-subtle pt-8 dark:border-dark-border-subtle';
const title = 'text-xl font-medium tracking-tight';
const body = 'max-w-[64ch] leading-relaxed text-text-secondary dark:text-dark-text-secondary';

export function CaseStudy({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const { study, architecture } = project;
  if (!study) return null;
  const current = architecture[active];
  const note = NOTES.find((item) => item.project === project.id);
  return (
    <>
      <section className={section}>
        <h2 className={title}>Challenges &amp; solutions</h2>
        {[
          ['Challenge', study.challenge],
          ['Solution', study.solution],
          ['Result', study.result],
        ].map(([label, text]) => (
          <div className="grid gap-1 sm:grid-cols-[6rem_1fr]" key={label}>
            <h3 className="font-medium leading-relaxed">{label}</h3>
            <p className={body}>{text}</p>
          </div>
        ))}
      </section>
      <section className={section}>
        <h2 className={title}>System architecture</h2>
        <div className="overflow-hidden rounded-2xl border border-border dark:border-dark-border">
          <div
            className="flex flex-col items-stretch gap-1 bg-card-hover p-4 dark:bg-dark-card sm:flex-row sm:gap-2 sm:p-5"
            style={{
              backgroundImage: 'radial-gradient(#8883 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
            role="group"
            aria-label="Select a component to see how it works"
          >
            {architecture.map((node, i) => (
              <div key={node.label} className="contents">
                {i > 0 && (
                  <span aria-hidden="true" data-linked={i === active || i === active + 1}
                    className="flow-arrow relative shrink-0 rotate-90 self-center sm:rotate-0"
                    style={{ animationDelay: (i - 1) * 420 + 'ms' }}>
                    <FiArrowRight size={20} />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className="min-w-0 flex-1 rounded-xl border border-border bg-white px-2 py-3 text-sm font-medium hover:border-accent aria-pressed:border-black aria-pressed:bg-neutral-900 aria-pressed:text-white dark:border-dark-border dark:bg-neutral-800 dark:hover:border-dark-accent dark:aria-pressed:bg-white dark:aria-pressed:text-black"
                >
                  {node.label}
                  <span className="mt-1 block break-words text-xs opacity-80">{node.detail}</span>
                </button>
              </div>
            ))}
          </div>
          <div className="p-5" aria-live="polite" aria-atomic="true">
            <div key={current.label} className="architecture-detail space-y-1">
              <h3 className="font-medium">{current.label}</h3>
              <p className={body}>{current.description}</p>
            </div>
          </div>
        </div>
        {study.schema && (
          <details className="rounded-xl border border-border p-4 dark:border-dark-border">
            <summary className="cursor-pointer font-medium">Database relationships</summary>
            <ul className="mt-4 space-y-2">
              {study.schema.map(([from, relation, to]) => (
                <li
                  key={from + to}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-xs sm:text-sm"
                >
                  <code className="break-all rounded-md bg-card-hover p-2 dark:bg-dark-card">{from}</code>
                  <span className="text-text-secondary dark:text-dark-text-secondary">{relation}</span>
                  <code className="break-all rounded-md bg-card-hover p-2 dark:bg-dark-card">{to}</code>
                </li>
              ))}
            </ul>
          </details>
        )}
        {note && (
          <AppLink
            to={`/writing/${note.slug}`}
            className="flex items-center gap-3 font-medium underline decoration-current/40 underline-offset-4 hover:decoration-accent"
          >
            <FiBookOpen className="shrink-0" aria-hidden="true" /> {note.title}
          </AppLink>
        )}
      </section>
    </>
  );
}

export function ProjectTimeline({ study }: { study: NonNullable<Project['study']> }) {
  return (
    <section className="space-y-4">
      <h2 className="font-medium">Repository timeline</h2>
      <ol className="scroll-timeline relative ml-1 space-y-5 border-l border-border pl-5 dark:border-dark-border">
        {study.milestones.map(({ when, event }) => (
          <li key={when} className="relative text-sm">
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent"
            />
            <h3 className="font-medium">{when}</h3>
            <p className="mt-1 leading-relaxed text-text-secondary dark:text-dark-text-secondary">{event}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
