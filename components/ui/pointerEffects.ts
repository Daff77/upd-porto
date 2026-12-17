import type { PointerEvent } from 'react';

export const pointerEffects = {
  onPointerMove({ currentTarget: el, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
    if (pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', String((clientX - rect.left) / rect.width - 0.5));
    el.style.setProperty('--my', String((clientY - rect.top) / rect.height - 0.5));
  },
  onPointerLeave({ currentTarget: el }: PointerEvent<HTMLElement>) {
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  },
};
