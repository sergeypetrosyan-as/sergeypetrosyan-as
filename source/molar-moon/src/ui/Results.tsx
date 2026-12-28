import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';
import { audio } from '../audio/audio';
import { director } from '../game/director';
import { formatClock, formatNumber, patientText, t } from '../i18n';
import { game, useGame } from '../state/store';
import { Bar, Button, Plate, Stars } from './kit';

const METERS = ['accuracy', 'speed', 'technique', 'quality', 'comfort'] as const;

/** Counts up from one value to another. */
function Count({ from = 0, to, delay = 0 }: { from?: number; to: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const o = { v: from }, el = ref.current;
    if (!el) return;
    const show = () => { el.textContent = formatNumber(Math.round(o.v)); };
    show();
    const tween = gsap.to(o, { v: to, delay, duration: game().settings.calm ? 0 : 1.1, ease: 'power2.out', onUpdate: show, onComplete: show });
    return () => { tween.kill(); };
  }, [from, to, delay]);
  return <span ref={ref} />;
}

export function Results() {
  const r = useGame((s) => s.result), spec = useGame((s) => s.activeCase), speech = useGame((s) => s.speech);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!r || !root.current || game().settings.calm) return;
    const ctx = gsap.context(() => { gsap.from('.moon.is-on', { scale: 0, rotate: -120, duration: 0.5, stagger: 0.16, delay: 0.5, ease: 'back.out(2)', transformOrigin: '50% 50%', onStart: () => audio.play('coin') }); gsap.from('.rise', { y: 16, opacity: 0, stagger: 0.07, delay: 0.25, duration: 0.45, ease: 'power2.out' }); }, root);
    return () => ctx.revert();
  }, [r]);
  if (!r || !spec) return null;
  const earned = r.pay + r.tip + r.bonus;
  return (
    <div className="screen results" ref={root}>
      {speech && <p className="speech speech--result">{speech.text}</p>}
      <Plate className="report">
        <h2>{t(r.failed ? 'results.failed' : 'results.title')}</h2>
        <p className="report__who">{patientText(r.who, 'name')}{r.best && <em>{t('results.best')}</em>}</p>
        {r.failed ? <p>{t('results.failedText')}</p> : <div className="report__stars"><Stars value={r.stars} label={t('results.stars', { count: r.stars })} /><b><Count to={r.overall} delay={0.4} /></b></div>}
        <div className="health rise">
          <span>{t('results.health')}</span>
          <div><small>{t('results.before')}</small><b>{formatNumber(r.before)}</b></div>
          <Bar value={r.after / 100} tone={r.after > 75 ? 'good' : 'mid'} label={t('results.health')} />
          <div><small>{t('results.after')}</small><b><Count from={r.before} to={r.after} delay={0.6} /></b></div>
        </div>
        {!r.failed && <dl className="meters">
          {METERS.map((k) => <div key={k} className="rise"><dt>{t(`results.${k}`)}{k === 'speed' && <small> {formatClock(r.time)}</small>}</dt><dd><Bar value={r[k] / 100} label={t(`results.${k}`)} /><b>{formatNumber(r[k])}</b></dd></div>)}
        </dl>}
        <dl className="pay rise">
          <div><dt>{t('results.pay')}</dt><dd>{formatNumber(r.pay)}</dd></div>
          <div><dt>{t('results.tip')}</dt><dd>{formatNumber(r.tip)}</dd></div>
          {r.bonus > 0 && <div><dt>{t('results.bonus')}</dt><dd>{formatNumber(r.bonus)}</dd></div>}
          <div className="pay__total"><dt>{t('results.total')}</dt><dd>{t('bank.money', { amount: formatNumber(earned) })}</dd></div>
          <div><dt>{t('results.xp')}</dt><dd><bdi dir="ltr">+{formatNumber(r.xp)}</bdi></dd></div>
        </dl>
        {r.levelAfter > r.levelBefore && <p className="ribbon rise">{t('results.levelUp', { level: r.levelAfter })}</p>}
        {r.achievements.map((a) => <p key={a} className="ribbon ribbon--cert rise"><small>{t('results.certificate')}</small> {t(`award.${a}.name`)}</p>)}
        <div className="row">
          <Button tone="cobalt" big onClick={() => { const n = director.nextCase(); game().set({ previewCase: null }); game().go('patients'); void director.preview(n); }}>{t('results.next')}</Button>
          <Button onClick={() => void director.begin(spec)}>{t('results.again')}</Button>
          <Button onClick={() => game().go('clinic')}>{t('menu.clinic')}</Button>
        </div>
      </Plate>
    </div>
  );
}
