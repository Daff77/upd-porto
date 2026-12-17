import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FiSearch, FiTerminal, FiX } from 'react-icons/fi';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../constants';
import { useGo } from './navigation';

export function CommandPalette({ toggleTheme }: { toggleTheme: () => void }) {
  const go = useGo();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);

  function open() {
    setQuery('');
    setIndex(0);
    setOpen(true);
  }

  useLayoutEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    input.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k' || e.repeat) return;
      if (!dialog.current?.open && document.querySelector('dialog[open]')) return;
      e.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else open();
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  useEffect(() => {
    dialog.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
  }, [index, query]);

  const trigger = (
    <button type="button" onClick={open} aria-label="Open command palette" title="Search (Ctrl / ⌘ + K)"
      aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" className="flex h-8 w-7 items-center justify-center gap-2 hover:text-accent sm:w-9 lg:w-auto">
      <FiSearch aria-hidden="true" size={17} />
      <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[11px] dark:border-dark-border lg:block">
        {/Mac/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}
      </kbd>
    </button>
  );
  if (!isOpen) return trigger;

  const terms = query.trim().toLowerCase().split(/\s+/);
  const commands = [
    ...NAV_ITEMS.map(item => ({
      label: item.id === 'contact' ? 'Contact Daffa' : item.name,
      keywords: 'page',
      run: () => go(item.href),
    })),
    { label: 'Search projects', keywords: 'find', run: () => {
      setQuery('project ');
      setIndex(0);
      input.current?.focus();
    }, keepOpen: true },
    { label: 'Download CV', keywords: 'resume', run: () => {
      const link = document.createElement('a');
      link.href = PROFILE.cvUrl;
      link.download = '';
      link.click();
    }},
    { label: 'Open GitHub', keywords: 'source', run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer') },
    { label: 'Toggle theme', keywords: 'light dark', run: toggleTheme },
    ...PROJECTS.map(project => ({
      label: project.name,
      keywords: [project.id, project.category, ...project.stack].join(' '),
      project: true,
      run: () => go('/project/' + project.id),
    })),
  ].filter(command => terms.every(word => {
    if (word === 'project' && terms[0] === word) return 'project' in command;
    return (command.label + ' ' + command.keywords).toLowerCase().includes(word);
  }));

  function choose(i: number) {
    const command = commands[i];
    if (!command) return;
    if (!('keepOpen' in command)) dialog.current?.close();
    command.run();
  }

  return (
    <>
      {trigger}
      <dialog ref={dialog} data-lenis-prevent aria-label="Command palette" onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="command-palette m-auto w-[min(92vw,32rem)] rounded-2xl bg-background text-text-primary shadow-2xl backdrop:bg-black/45 dark:bg-dark-card dark:text-dark-text-primary">
        <div className="flex max-h-[75dvh] flex-col font-mono text-sm">
          <div className="flex items-center gap-3 border-b border-border p-4 dark:border-dark-border">
            <FiTerminal className="text-accent" size={19} />
            <input ref={input} role="combobox" aria-label="Search commands and projects" autoComplete="off"
              aria-controls="command-results" aria-expanded="true"
              aria-activedescendant={commands.length ? 'command-' + index : undefined}
              placeholder="Search commands or projects" className="min-w-0 flex-1 bg-transparent text-base outline-none sm:text-sm"
              value={query} onChange={e => { setQuery(e.target.value); setIndex(0); }}
              onKeyDown={e => {
                if (e.nativeEvent.isComposing || !commands.length) return;
                if (e.key === 'Enter') choose(index);
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  setIndex((index + (e.key === 'ArrowDown' ? 1 : -1) + commands.length) % commands.length);
                }
              }} />
            <button type="button" aria-label="Close commands" onClick={() => dialog.current?.close()}><FiX size={18} /></button>
          </div>
          <ul id="command-results" role="listbox" aria-label="Commands" className="max-h-[45dvh] overflow-auto p-2">
            {commands.map((command, i) => (
              <li key={command.label} id={'command-' + i} role="option" aria-selected={index === i}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 hover:underline aria-selected:bg-accent/15"
                onClick={() => choose(i)}>
                {command.label}
                {'project' in command && <small className="opacity-60">project</small>}
              </li>
            ))}
          </ul>
          {!commands.length && <p className="px-5 pb-4" role="status">No matches found.</p>}
          <p className="hidden border-t border-border p-4 text-xs opacity-75 dark:border-dark-border sm:block">↑ ↓ Navigate · Enter Select · Esc Close</p>
        </div>
      </dialog>
    </>
  );
}
