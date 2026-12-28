import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { audio } from '../audio/audio';

type Tone = 'cobalt' | 'ivory' | 'coral' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { tone?: Tone; big?: boolean; quiet?: boolean }

/** Every pressable plate: enamel look, hover clink, press click. */
export function Button({ tone = 'ivory', big, quiet, className = '', onClick, onPointerEnter, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button" className={`btn btn--${tone}${big ? ' btn--big' : ''} ${className}`} {...rest}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !rest.disabled) audio.play('hover'); onPointerEnter?.(e); }}
      onClick={(e) => { if (!quiet) audio.play('click'); onClick?.(e); }}
    >{children}</button>
  );
}

export function Plate({ className = '', children, as: Tag = 'section', ...rest }: { className?: string; children: ReactNode; as?: 'section' | 'div' | 'aside'; [k: `aria-${string}`]: string | undefined; role?: string }) {
  return <Tag className={`plate ${className}`} {...rest}>{children}</Tag>;
}

export function Stars({ value, label, max = 5 }: { value: number; label?: string; max?: number }) {
  return (
    <span className="stars" role="img" aria-label={label ?? `${value}/${max}`}>
      {Array.from({ length: max }, (_, i) => <Moon key={i} on={i < value} />)}
    </span>
  );
}
/** Ratings are moons: full ones are earned. */
function Moon({ on }: { on: boolean }) {
  return <svg viewBox="0 0 20 20" className={on ? 'moon is-on' : 'moon'} aria-hidden="true"><circle cx="10" cy="10" r="8" /><path d="M7 5.2a5.4 5.4 0 0 0 0 9.6M12 7.4a1.6 1.6 0 1 0 .1 0M13.4 12.6a1 1 0 1 0 .1 0" /></svg>;
}

export function Bar({ value, tone = 'cobalt', label }: { value: number; tone?: string; label?: string }) {
  return <span className={`bar bar--${tone}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)} aria-label={label}><i style={{ transform: `scaleX(${Math.max(0, Math.min(1, value))})` }} /></span>;
}

const PATHS = {
  back: 'M12.5 4 6 10l6.5 6', pause: 'M7 4.5v11M13 4.5v11', check: 'M4 10.5 8.3 15 16 5.5', lock: 'M6 9V6.8a4 4 0 0 1 8 0V9M4.8 9h10.4v7.2H4.8z',
  eye: 'M2.5 10S5.5 5 10 5s7.5 5 7.5 5-3 5-7.5 5-7.5-5-7.5-5zM10 12.200a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.400z', close: 'M5 5l10 10M15 5 5 15',
} as const;
export function Icon({ name }: { name: keyof typeof PATHS }) { return <svg className="icon" viewBox="0 0 20 20" aria-hidden="true"><path d={PATHS[name]} /></svg>; }
