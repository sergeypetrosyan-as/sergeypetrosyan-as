import { useState } from 'react';
import { audio } from '../audio/audio';
import { levelOf, SHOP, type ShopItem } from '../game/catalog';
import { director } from '../game/director';
import type { RoomId } from '../models/rooms';
import { formatNumber, t } from '../i18n';
import { game, useGame } from '../state/store';
import { Bank } from './Bank';
import { Button, Icon, Plate } from './kit';

const GROUPS = ['kit', 'upgrade', 'room'] as const;

export function ClinicScreen() {
  const save = useGame((s) => s.save), thumbs = useGame((s) => s.thumbs);
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('kit');
  const level = levelOf(save.xp), { rig } = director.stage;
  const visit = (i: ShopItem) => { if (i.group === 'room') void rig.go(i.id as RoomId, 1.4); };
  const buy = (i: ShopItem) => {
    if (!game().buy(i.id)) return;
    audio.play('coin'); audio.play('fanfare');
    if (i.group === 'room') { audio.play('shutter'); void rig.go(i.id as RoomId, 1.4); director.stage.openRoom(i.id as RoomId); }
    if (i.id === 'foam') { director.stage.clinic.setUpholstery('#2f6b5e'); void rig.go('desk', 1.6); }
  };
  return (
    <div className="screen shop">
      <header className="topline">
        <Button tone="ghost" onClick={() => game().go('menu')}><Icon name="back" />{t('nav.menu')}</Button>
        <Bank />
        <Button tone="cobalt" onClick={() => game().go('patients')}>{t('nav.patients')}</Button>
      </header>
      <Plate className="counter">
        <h2>{t('shop.title')}</h2>
        <div className="tabs" role="tablist">
          {GROUPS.map((g) => <button key={g} type="button" role="tab" aria-selected={g === group} onClick={() => { audio.play('click'); setGroup(g); void rig.go(g === 'room' ? 'overview' : 'desk', 1.6); }}>{t(`shop.${g}`)}</button>)}
        </div>
        <ul className="goods">
          {SHOP.filter((i) => i.group === group).map((i) => {
            const owned = save.owned.includes(i.id), low = level < i.level, short = i.price - save.money;
            return (
              <li key={i.id} className={`good${owned ? ' is-owned' : ''}${low && !owned ? ' is-low' : ''}`} onPointerEnter={(e) => { if (e.pointerType === 'mouse') visit(i); }}>
                {i.icon && <img src={thumbs[i.icon]} alt="" width="76" height="76" />}
                <div className="good__text"><h3>{t(`item.${i.id}.name`)}</h3><p>{t(`item.${i.id}.text`)}</p></div>
                {owned ? <span className="good__state"><Icon name="check" />{t('shop.owned')}</span>
                  : low ? <span className="good__state"><Icon name="lock" />{t('shop.level', { level: i.level })}</span>
                    : <div className="good__buy"><b>{t('bank.money', { amount: formatNumber(i.price) })}</b>{short > 0 ? <small>{t('shop.short', { amount: formatNumber(short) })}</small> : <Button tone="cobalt" onClick={() => buy(i)} aria-label={`${t('shop.buy')}: ${t(`item.${i.id}.name`)}`}>{t('shop.buy')}</Button>}</div>}
              </li>
            );
          })}
        </ul>
      </Plate>
    </div>
  );
}
