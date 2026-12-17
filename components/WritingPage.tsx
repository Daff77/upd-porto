import { useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import { NOTES } from '../content/notes';
import { getProject } from '../content/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { AppLink } from './navigation';
import { ReadingProgress } from './CaseStudy';

const heading =
  'max-w-[22ch] text-balance font-display text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.08] tracking-tight';
const muted = 'leading-relaxed text-text-secondary dark:text-dark-text-secondary';

export function NotesList({ limit }: { limit?: number }) {
  return (
    <ul className="divide-y divide-border-subtle dark:divide-dark-border-subtle">
      {NOTES.slice(0, limit).map((note) => (
        <li key={note.slug}>
          <AppLink
            to={`/writing/${note.slug}`}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2 py-6 md:grid-cols-[11rem_1fr_auto]"
          >
            <span className={`col-span-2 text-sm md:col-span-1 ${muted}`}>{note.topic}</span>
            <div className="space-y-1.5">
              <h3 className="text-xl font-medium leading-tight tracking-tight group-hover:underline underline-offset-4">
                {note.title}
              </h3>
              <p className={`max-w-[62ch] ${muted}`}>{note.summary}</p>
            </div>
            <FiArrowUpRight aria-hidden="true" className="self-center text-xl group-hover:text-accent" />
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

export function WritingPage() {
  const { slug } = useParams();
  const note = NOTES.find((item) => item.slug === slug);
  const project = getProject(note?.project);
  const title = note?.title ?? (slug ? 'Note not found' : 'Engineering notes');
  const intro =
    'Notes from building mobile apps, managing camera services and testing machine learning models.';
  usePageMeta(`${title} · Daffa Danendra Fairuzza`, note?.summary ?? intro);
  if (!slug)
    return (
      <div className="mx-auto max-w-4xl">
        <header className="space-y-4 border-b border-border pb-8 dark:border-dark-border">
          <h1 className={heading}>{title}</h1>
          <p className={`max-w-[55ch] text-lg ${muted}`}>{intro}</p>
        </header>
        <NotesList />
      </div>
    );
  return (
    <article className="mx-auto max-w-[68ch] space-y-10">
      <ReadingProgress />
      <AppLink to="/writing" className="inline-flex items-center gap-2 text-sm hover:underline">
        <FiArrowLeft /> All notes
      </AppLink>
      <header className="space-y-4">
        <h1 className={heading}>{title}</h1>
        {note && <p className={`text-xl ${muted}`}>{note.summary}</p>}
      </header>
      {note?.sections.map((section) => (
        <section className="space-y-3" key={section.heading}>
          <h2 className="text-2xl font-medium tracking-tight">{section.heading}</h2>
          <p className="text-lg leading-[1.75]">{section.text}</p>
          {section.example && (
            <pre
              className="overflow-x-auto rounded-xl bg-card-hover p-5 text-sm leading-loose dark:bg-dark-card"
              tabIndex={0}
            >
              <code>{section.example}</code>
            </pre>
          )}
        </section>
      ))}
      {project && (
        <AppLink
          className="block border-t border-border py-6 font-medium underline underline-offset-4 dark:border-dark-border"
          to={`/project/${project.id}`}
        >
          Explore {project.name} &rarr;
        </AppLink>
      )}
    </article>
  );
}
