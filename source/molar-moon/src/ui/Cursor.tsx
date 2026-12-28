import { useEffect, useRef } from 'react';
import { director } from '../game/director';
import { formatNumber, t } from '../i18n';
import { game } from '../state/store';

/**
 * The dial that follows the pointer, plus the tooth number under it. Updated by hand every frame:
 * going through React sixty times a second would be wasted work.
 */
export function Cursor() {
  const box = useRef<HTMLDivElement>(null), fill = useRef<HTMLElement>(null), zone = useRef<HTMLElement>(null), dial = useRef<HTMLDivElement>(null), name = useRef<HTMLSpanElement>(null), tooth = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let id = 0, label = '';
    const tick = () => {
      id = requestAnimationFrame(tick);
      const { tools } = director, b = box.current;
      if (!b || !fill.current || !zone.current || !dial.current || !name.current || !tooth.current) return;
      const { gauge, hover, pointer } = tools, show = tools.enabled && pointer.inside && !game().diagnosis;
      b.style.opacity = show ? '1' : '0';
      const flip = pointer.x > innerWidth - 230;
      b.style.transform = `translate(${pointer.x + (flip ? -188 : 34)}px, ${pointer.y - 14}px)`;
      const text = hover && hover.kind !== 'tongue' ? t('hud.tooth', { fdi: hover.fdi }) : '';
      if (tooth.current.textContent !== text) tooth.current.textContent = text;
      tooth.current.hidden = !text;
      dial.current.hidden = !gauge;
      if (!gauge) return;
      const words = `${t(`gauge.${gauge.label}`)} ${gauge.lo === undefined ? `${formatNumber(Math.round(gauge.value * 100))}%` : ''}`;
      if (words !== label) { label = words; name.current.textContent = words; }
      fill.current.style.transform = `scaleX(${Math.max(0, Math.min(1, gauge.value))})`;
      zone.current.hidden = gauge.lo === undefined;
      if (gauge.lo !== undefined && gauge.hi !== undefined) { zone.current.style.left = `${gauge.lo * 100}%`; zone.current.style.width = `${(gauge.hi - gauge.lo) * 100}%`; }
      const good = gauge.lo !== undefined && gauge.hi !== undefined && gauge.value >= gauge.lo && gauge.value <= gauge.hi;
      dial.current.dataset.state = gauge.warn ? 'warn' : good ? 'good' : '';
    };
    tick();
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="cursor" ref={box} aria-hidden="true">
      <span className="cursor__tooth" ref={tooth} />
      <div className="cursor__dial" ref={dial}><span ref={name} /><div className="cursor__track"><i className="zone" ref={zone} /><i className="fill" ref={fill} /></div></div>
    </div>
  );
}
