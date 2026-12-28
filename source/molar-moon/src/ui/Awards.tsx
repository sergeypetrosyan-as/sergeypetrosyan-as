import { ACHIEVEMENTS } from '../game/catalog';
import { formatNumber, t } from '../i18n';
import { game, useGame } from '../state/store';
import { Button, Icon, Plate } from './kit';

export function Awards() {
  const save = useGame((s) => s.save), { tally } = save;
  const stars = Object.values(save.records).reduce((a, r) => a + r.stars, 0);
  const rows: [string, number][] = [['treated', tally.treated], ['stars', stars], ['cavities', tally.cavities], ['extractions', tally.extractions], ['canals', tally.canals], ['implants', tally.implants]];
  return (
    <div className="screen awards">
      <header className="topline"><Button tone="ghost" onClick={() => game().go('menu')}><Icon name="back" />{t('nav.menu')}</Button></header>
      <Plate className="wall">
        <h2>{t('awards.title')}</h2>
        <dl className="tally">{rows.map(([k, v]) => <div key={k}><dd>{formatNumber(v)}</dd><dt>{t(`awards.${k}`)}</dt></div>)}</dl>
        <ul className="certs">
          {ACHIEVEMENTS.map((a) => {
            const on = save.achievements.includes(a);
            return <li key={a} className={on ? 'cert is-on' : 'cert'}><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" /><path d="M13 14c0-4 4-4 7-2.6 3-1.4 7-1.4 7 2.6 0 3-1.3 4.6-1.8 7.5-.5 3.2-.7 6.5-2.2 6.5-1.7 0-1-5-3-5s-1.3 5-3 5c-1.5 0-1.7-3.3-2.2-6.500C14.3 18.6 13 17 13 14z" /></svg><div><h3>{t(`award.${a}.name`)}</h3><p>{t(`award.${a}.text`)}</p>{!on && <span className="sr">{t('awards.locked')}</span>}</div></li>;
          })}
        </ul>
      </Plate>
    </div>
  );
}
