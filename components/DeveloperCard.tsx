import { useLayoutEffect, useRef, useState } from 'react';
import { FiMapPin, FiX } from 'react-icons/fi';
import { PROFILE } from '../constants';
import homePortrait from '../assets/home-portrait.jpeg';
import { ProfilePhoto } from './ui/ProfilePhoto';
import { pointerEffects } from './ui/pointerEffects';

function Card({ initialBack = false }) {
  const [back, setBack] = useState(initialBack);
  return (
    <div className="id-card relative aspect-[3/4] w-full" {...pointerEffects}>
      <div className="id-faces absolute inset-0 rounded-2xl" data-back={back}>
        <div aria-hidden={back} className="id-front absolute inset-0">
          <ProfilePhoto variant="hero" src={homePortrait} frameReveal />
        </div>
        <div aria-hidden={!back} className="id-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-card-hover p-6 text-text-primary dark:border-dark-border dark:bg-dark-card dark:text-dark-text-primary">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest">Developer ID</span>
            <span className="font-hand text-3xl text-accent">{PROFILE.initials}</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-3xl leading-tight">{PROFILE.name}</h2>
            <p className="text-sm">{PROFILE.program}<br />{PROFILE.university}</p>
            <p className="text-sm font-medium">{PROFILE.roles[2]}</p>
          </div>
          <span className="flex items-center gap-1.5 text-sm"><FiMapPin />{PROFILE.location}</span>
        </div>
      </div>
      <button type="button" onClick={() => setBack(!back)}
        aria-label={back ? 'Show portrait' : 'Show developer ID'} aria-pressed={back}
        className="glare absolute inset-0 rounded-2xl" />
    </div>
  );
}

export function DeveloperCard({ compact = false }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  if (!compact) return <Card />;
  return (
    <>
      <button type="button" aria-label="Open developer ID" aria-haspopup="dialog"
        className="relative block rounded-2xl" onClick={() => setOpen(true)}>
        <ProfilePhoto variant="avatar" src={homePortrait} frameReveal />
      </button>
      {open && <dialog ref={dialog} data-lenis-prevent aria-label="Developer ID" onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="m-auto w-[min(86vw,300px)] bg-transparent pt-12 backdrop:bg-black/60">
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close developer ID"
          className="absolute right-0 top-0 rounded-full bg-neutral-900 p-2 text-white"><FiX size={20} /></button>
        <Card initialBack />
      </dialog>}
    </>
  );
}
