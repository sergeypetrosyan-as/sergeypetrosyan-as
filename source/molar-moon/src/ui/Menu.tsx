import { useEffect, useRef, useState } from 'react';
import { t as common } from '../../../../i18n/src';
import { director } from '../game/director';
import { mountLanguageSwitcher, t } from '../i18n';
import { game, useGame } from '../state/store';
import { Bank } from './Bank';
import { Button, Plate } from './kit';

export function LanguageSwitcher({ placement = 'down' }: { placement?: 'down' | 'up' }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => (host.current ? mountLanguageSwitcher(host.current, { variant: 'compact', placement }) : undefined), [placement]);
  return <div ref={host} className="lang" />;
}

export function Menu() {
  const started = useGame((s) => s.save.started);
  const [ask, setAsk] = useState(false);
  const fresh = () => {
    game().newGame();
    director.stage.setRooms([]);
    const first = director.nextCase();
    game().set({ previewCase: first });
    void director.begin(first);
  };
  return (
    <div className="screen menu">
      <header className="topline">
        <a className="btn btn--ghost" href="../../index.html">{common('common:nav.arcadeShort')}</a>
        <LanguageSwitcher />
      </header>
      <div className="menu__sign">
        <div className="logo"><h1 translate="no"><span>Molar</span><span>Moon</span></h1><p>{t('menu.tagline')}</p></div>
      </div>
      <nav className="menu__nav">
        {started && <Button tone="cobalt" big onClick={() => game().go('patients')}>{t('menu.continue')}</Button>}
        <Button tone={started ? 'ivory' : 'cobalt'} big onClick={() => (started ? setAsk(true) : fresh())}>{t('menu.new')}</Button>
        <div className="menu__row">
          {started && <Button onClick={() => game().go('clinic')}>{t('menu.clinic')}</Button>}
          <Button onClick={() => game().go('awards')}>{t('menu.awards')}</Button>
          <Button onClick={() => game().go('settings')}>{t('menu.settings')}</Button>
        </div>
      </nav>
      {started && <Bank />}
      {ask && (
        <div className="veil">
          <Plate className="notice" role="alertdialog" aria-label={t('menu.confirmTitle')}>
            <h2>{t('menu.confirmTitle')}</h2>
            <p>{t('menu.confirmText')}</p>
            <div className="row"><Button tone="cobalt" autoFocus onClick={() => setAsk(false)}>{t('menu.confirmNo')}</Button><Button tone="coral" onClick={fresh}>{t('menu.confirmYes')}</Button></div>
          </Plate>
        </div>
      )}
    </div>
  );
}
