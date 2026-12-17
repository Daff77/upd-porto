import React, { useRef, useState } from 'react';
import { useSwipeable } from 'react-swipeable';
import { pointerEffects } from './ui/pointerEffects';
import { Reveal } from './ui/Reveal';
import { Project } from '../types';
import { AppLink } from './navigation';
import { ProjectCover } from './ProjectCover';
import { Tag } from './ui/Tag';

interface ProjectCardProps {
  project: Project;
  layout?: 'default' | 'wide';
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  layout = 'default',
  className = '',
}) => {
  const isWide = layout === 'wide';
  const visibleStack = project.stack.slice(0, 4);
  const extraCount = project.stack.length - visibleStack.length;
  const count = project.media?.length ?? 0;
  const [slide, setSlide] = useState(0);
  const swiped = useRef(false);
  function step(delta: number) {
    if (count > 1) setSlide(current => (current + delta + count) % count);
  }
  const swipe = useSwipeable({
    delta: 35,
    onSwipedLeft: () => { swiped.current = true; step(1); },
    onSwipedRight: () => { swiped.current = true; step(-1); },
  });

  return (
    <AppLink
      to={`/project/${project.id}`}
      aria-label={`Read case study for ${project.name}`}
      onKeyDown={e => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        step(e.key === 'ArrowRight' ? 1 : -1);
      }}
      onBlur={() => setSlide(0)}
      className={`project-spotlight group block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
        isWide
          ? 'md:grid md:grid-cols-[1.2fr_1fr] md:gap-8 md:items-center space-y-4 md:space-y-0'
          : 'flex flex-col gap-4'
      } ${className}`}
    >
      {/* 16:10 Cover */}
      <div {...swipe} {...pointerEffects}
        onPointerDown={() => { swiped.current = false; }}
        onPointerLeave={e => {
          pointerEffects.onPointerLeave(e);
          if (e.pointerType === 'mouse') setSlide(0);
        }}
        onClick={e => { if (swiped.current && e.detail) e.preventDefault(); }}
        id={`project-card-${project.id}`} style={{ viewTransitionName: `var(--project-media-${project.id}, none)` }}
        className="preview-frame glare relative isolate w-full touch-pan-y aspect-[16/10] rounded-2xl overflow-hidden border border-border-subtle dark:border-dark-border-subtle bg-button-secondary-bg dark:bg-dark-card">
        <Reveal defer className="h-full w-full">
          <div className="project-spotlight-preview h-full w-full">
            <div key={slide} className="preview-slide h-full w-full">
              <ProjectCover project={project} variant="card" slide={slide} />
            </div>
          </div>
        </Reveal>
        {count > 1 && (
          <span aria-hidden="true" className="preview-meter pointer-events-none absolute right-3 top-3 flex gap-1 rounded-full bg-neutral-900/70 p-1.5">
            {project.media?.map((media, i) => (
              <span key={media.src} className="h-[3px] w-3 overflow-hidden rounded-full bg-white/40">
                {i === slide && <span className="preview-timer block h-full bg-white" onAnimationEnd={() => step(1)} />}
              </span>
            ))}
          </span>
        )}
        <span aria-hidden="true" className="project-spotlight-label pointer-events-none absolute bottom-3 left-3 z-20 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-neutral-900 px-2.5 py-1.5 text-xs font-medium text-white">
          {project.name}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-2.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-lg sm:text-xl font-medium tracking-tight text-text-primary dark:text-dark-text-primary group-hover:underline underline-offset-4">
            {project.name}
          </h3>
          {project.stage && <Tag variant="stage">{project.stage}</Tag>}
        </div>

        <p className="font-mono text-xs text-text-secondary dark:text-dark-text-secondary">
          {[project.category, project.context].filter(Boolean).join(' · ')}
        </p>

        <p className="text-sm sm:text-[15px] leading-relaxed text-text-secondary dark:text-dark-text-secondary line-clamp-3">
          {project.summary}
        </p>

        {visibleStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {visibleStack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
            {extraCount > 0 && <Tag>+{extraCount}</Tag>}
          </div>
        )}

        <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-medium text-text-primary dark:text-dark-text-primary">
          <span>Read case study</span>
          <span
            aria-hidden="true"
            className="inline-block text-accent-green dark:text-dark-accent-green transition-transform duration-[300ms] group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </div>
      </div>
    </AppLink>
  );
};
