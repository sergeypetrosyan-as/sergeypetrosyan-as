import { useEffect, useMemo } from 'react';
import { SHOP } from '../game/catalog';
import { director } from '../game/director';
import { dailyGoal, dayKey } from '../game/generator';
import { PATIENTS } from '../game/patients';
import type { CaseSpec } from '../game/types';
import { formatClock, formatNumber, patientText, t } from '../i18n';
import { game, ownedTools, useGame } from '../state/store';
import { Bank } from './Bank';
import { Button, Icon, Plate, Stars } from './kit';

type Lock = { kind: 'order' } | { kind: 'gear'; items: string[] } | null;

/** Kits that would supply the instruments a patient needs. */
function lockOf(spec: CaseSpec, index: number, records: Record<string, unknown>, tools: ReadonlySet<string>): Lock {
  if (records[spec.id]) return null;
  if (index > 0 && !records[PATIENTS[index - 1].id]) return { kind: 'order' };
  const missing = new Set(spec.needs.filter((n) => !tools.has(n)));
  if (!missing.size) return null;
  const items: string[] = [];
  for (const kit of SHOP) if (kit.group === 'kit' && kit.tools?.some((q) => missing.has(q))) { items.push(kit.id); kit.tools.forEach((q) => missing.delete(q)); }
  return { kind: 'gear', items };
}

export function PatientsScreen() {
  const save = useGame((s) => s.save), chosen = useGame((s) => s.previewCase);
  const tools = useMemo(() => ownedTools(), [save.owned]);
  const daily = useMemo(() => director.daily(), [save.owned, save.xp]);
  const walkin = useMemo(() => director.walkin(), [save.owned, save.xp, save.walkins]);
  const open = Object.keys(save.records).length >= 2;
  const current = chosen && (chosen.id === daily.id || chosen.id === walkin.id || PATIENTS.some((p) => p.id === chosen.id)) ? chosen : null;
  useEffect(() => { if (!current) void director.preview(director.nextCase()); }, [current]);
  const spec = current ?? director.nextCase();
  const index = PATIENTS.findIndex((p) => p.id === spec.id), record = save.records[spec.id];
  const lock = index >= 0 ? lockOf(spec, index, save.records, tools) : null;
  const isDaily = spec.id === daily.id, goal = dailyGoal();

  return (
    <div className="screen patients">
      <header className="topline">
        <Button tone="ghost" onClick={() => game().go('menu')}><Icon name="back" />{t('nav.menu')}</Button>
        <Bank />
        <Button onClick={() => game().go('clinic')}>{t('menu.clinic')}</Button>
      </header>
      <Plate className="book">
        <h2>{t('book.title')}</h2>
        <ol className="book__list">
          {open && [daily, walkin].map((c) => (
            <li key={c.id}>
              <button type="button" className="entry entry--special" aria-pressed={c.id === spec.id} onClick={() => void director.preview(c)}>
                <span className="entry__no">{c.id === daily.id ? '☾' : '+'}</span>
                <span className="entry__who"><b>{t(c.id === daily.id ? 'book.daily' : 'book.walkin')}</b><small>{patientText(c.who, 'name')}, {patientText(c.who, 'trade')}</small></span>
                {c.id === daily.id && save.daily.last === dayKey() && <Icon name="check" />}
              </button>
            </li>
          ))}
          {PATIENTS.map((p, i) => {
            const l = lockOf(p, i, save.records, tools), r = save.records[p.id];
            return (
              <li key={p.id}>
                <button type="button" className={`entry${l ? ' is-locked' : ''}`} aria-pressed={p.id === spec.id} onClick={() => void director.preview(p)}>
                  <span className="entry__no">{formatNumber(i + 1)}</span>
                  <span className="entry__who"><b>{patientText(p.who, 'name')}</b><small>{patientText(p.who, 'trade')}</small></span>
                  {r ? <Stars value={r.stars} label={t('results.stars', { count: r.stars })} /> : l ? <Icon name="lock" /> : null}
                </button>
              </li>
            );
          })}
        </ol>
      </Plate>
      <Plate className="card" key={spec.id}>
        <h2>{patientText(spec.who, 'name')}</h2>
        <p className="card__trade">{patientText(spec.who, 'trade')}</p>
        <p className="card__note">{patientText(spec.who, 'note')}</p>
        <dl className="facts">
          <div><dt>{t('book.difficulty')}</dt><dd><span className="pips">{Array.from({ length: 5 }, (_, i) => <i key={i} data-on={i < spec.difficulty} />)}</span></dd></div>
          <div><dt>{t('book.nerves')}</dt><dd>{t(spec.nerves < 0.85 ? 'book.calm' : spec.nerves < 1.15 ? 'book.uneasy' : 'book.anxious')}</dd></div>
          <div><dt>{t('book.fee')}</dt><dd>{t('bank.money', { amount: formatNumber(spec.fee) })}</dd></div>
          <div><dt>{t('book.par')}</dt><dd>{formatClock(spec.par)}</dd></div>
        </dl>
        {record && <p className="card__best">{t('book.best', { score: formatNumber(record.score) })}</p>}
        {isDaily && <p className="card__best">{save.daily.last === dayKey() ? t('book.dailyDone') : t(goal === 'swift' ? 'book.goalSwift' : goal === 'gentle' ? 'book.goalGentle' : 'book.goalExact')}{save.daily.streak > 0 && <> · {t('book.streak', { count: save.daily.streak })}</>}</p>}
        {lock ? (
          <div className="card__lock">
            <p><Icon name="lock" />{lock.kind === 'order' ? t('book.locked') : t('book.needs', { items: lock.items.map((q) => t(`item.${q}.name`)).join(', ') })}</p>
            {lock.kind === 'gear' && <Button tone="cobalt" big onClick={() => game().go('clinic')}>{t('book.toShop')}</Button>}
          </div>
        ) : <Button tone="cobalt" big quiet onClick={() => void director.begin(spec)}>{t(record ? 'book.again' : 'book.begin')}</Button>}
      </Plate>
    </div>
  );
}
