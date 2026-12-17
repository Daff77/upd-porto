import React, { useState } from 'react';
import { PROJECTS, SKILL_GROUPS, SKILL_INFO } from '../constants';
import { AppLink } from './navigation';
import { Reveal } from './ui/Reveal';
import { TechIcon } from './ui/TechTag';

interface SkillsMatrixProps {
  compact?: boolean;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ compact = false }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const related = PROJECTS.filter(p => selected && p.stack.includes(selected));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
        {SKILL_GROUPS.map((group, index) => (
          <Reveal
            key={group.title}
            delay={(index % 3) * 85}
            className="skills-group relative border-t border-border-subtle dark:border-dark-border-subtle pt-4 space-y-3"
          >
            <h3 className="text-xs font-medium text-text-secondary dark:text-dark-text-secondary">
              {group.title}
            </h3>
            <ul className="space-y-1.5 text-sm">
              {[...group.used, ...(compact ? [] : group.explored)].map(item => (
                <li key={item}>
                  <button type="button" aria-expanded={selected === item}
                    onClick={() => setSelected(selected === item ? null : item)}
                    className={`skill flex min-h-6 w-full items-center gap-2.5 text-left hover:underline underline-offset-4 ${
                      group.used.includes(item) ? 'font-medium' : 'text-text-secondary dark:text-dark-text-secondary'
                    }`}>
                    <TechIcon name={item} className="h-4 w-4 shrink-0" />
                    {item}
                    <span aria-hidden="true" className="ml-auto text-xs opacity-60">{selected === item ? '−' : '+'}</span>
                  </button>
                  {selected === item && (
                    <div className="architecture-detail space-y-1 py-2 pl-6 text-xs leading-relaxed text-text-secondary dark:text-dark-text-secondary">
                      <p>{SKILL_INFO[item]}</p>
                      {related.map(p => (
                        <AppLink key={p.id} to={'/project/' + p.id} className="block underline underline-offset-2">
                          {p.name} &rarr;
                        </AppLink>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
        Select a technology to see what it does and find related projects.
      </p>
    </div>
  );
};
