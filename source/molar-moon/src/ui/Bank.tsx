import { levelOf, rankOf, xpFor } from '../game/catalog';
import { formatNumber, t } from '../i18n';
import { useGame } from '../state/store';
import { Bar } from './kit';

/** Rank, experience and money. */
export function Bank() {
  const { money, xp } = useGame((s) => s.save);
  const level = levelOf(xp), lo = xpFor(level), hi = xpFor(level + 1);
  return (
    <div className="bank">
      <div className="bank__rank">
        <b>{t(`rank.${rankOf(level)}`)}</b>
        <span>{t('bank.level', { level })} · {t('bank.xp', { have: formatNumber(xp - lo), need: formatNumber(hi - lo) })}</span>
        <Bar value={(xp - lo) / (hi - lo)} tone="brass" label={t('bank.level', { level })} />
      </div>
      <span className="bank__money">{t('bank.money', { amount: formatNumber(money) })}</span>
    </div>
  );
}
