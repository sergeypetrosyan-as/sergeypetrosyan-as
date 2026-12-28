import { FINDING_COLORS } from '../engine/stage';
import { director } from '../game/director';
import { t } from '../i18n';
import { SLOTS } from '../models/anatomy';
import type { HudState } from '../state/store';

/** Both arches seen from inside the dentist's chair: tooth outlines come from the same data as the 3D teeth. */
export function Chart({ hud }: { hud: HudState }) {
  return (
    <svg className="chart" viewBox="-4.3 -0.7 8.6 12.7" role="group" aria-label={t('hud.chart')}>
      {SLOTS.map((s) => {
        const upper = s.arch === 'upper';
        // As on a dentist's card: upper teeth curve over the top, lower teeth under the bottom, patient's right on the left.
        const x = s.neck.x * 1.18, y = upper ? 0.1 - s.neck.z * 1.05 : 11.2 + s.neck.z * 1.05;
        const a = (Math.atan2(s.out.x, s.out.z) * 180) / Math.PI * (upper ? 1 : -1);
        const jobs = hud.jobs.filter((j) => j.charted && j.teeth.includes(s.fdi)), open = jobs.find((j) => !j.done), active = hud.phase === 'treat' && hud.jobs[hud.active]?.teeth.includes(s.fdi) && !hud.jobs[hud.active].done;
        const cls = ['chart__tooth', open && 'has-job', !open && jobs.length && 'is-done', active && 'is-active', hud.seen.includes(s.fdi) && 'is-seen'].filter(Boolean).join(' ');
        return (
          <g key={s.fdi} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(1)})`} className={cls} style={open ? { ['--c' as string]: FINDING_COLORS[open.kind] } : undefined}
            role="button" aria-label={t('hud.tooth', { fdi: s.fdi })} onClick={() => director.focusTooth(s.fdi)}>
            <title>{t('hud.tooth', { fdi: s.fdi })}</title>
            <rect x={-s.spec.w * 0.53} y={-s.spec.d * 0.46} width={s.spec.w * 1.06} height={s.spec.d * 0.92} rx={Math.min(s.spec.w, s.spec.d) * 0.36} />
          </g>
        );
      })}
    </svg>
  );
}
