import { useEffect } from 'react';
import { TRAY } from '../game/catalog';
import { director } from '../game/director';
import { t, useLang } from '../i18n';
import { game, ownedTools, useGame } from '../state/store';
import { Awards } from './Awards';
import { ClinicScreen } from './ClinicScreen';
import { Hud } from './Hud';
import { Button, Plate } from './kit';
import { LanguageSwitcher, Menu } from './Menu';
import { PatientsScreen } from './PatientsScreen';
import { Results } from './Results';
import { SettingsScreen } from './SettingsScreen';

/** Keyboard shortcuts while treating a patient. */
function onKey(e: KeyboardEvent): void {
  const g = game(), { screen, paused } = g;
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') {
    if (screen === 'treatment') {
      if (g.diagnosis) director.dismissDiagnosis();
      else g.set({ paused: !paused });
    } else if (screen === 'settings') g.go(g.from);
    else if (screen === 'patients' || screen === 'clinic' || screen === 'awards') g.go('menu');
    return;
  }
  if (screen !== 'treatment' || paused || !director.tools.enabled || g.diagnosis) return;
  const k = e.key.toLowerCase(), n = '1234567890'.indexOf(e.key);
  const tools = TRAY.filter((id) => ownedTools().has(id));
  if (n >= 0 && tools[n]) director.pick(tools[n]);
  else if (k === 'x' && g.save.owned.includes('imaging')) g.set({ xray: !g.xray });
  else if (k === 'h') director.hint();
  else if (k === 'q') g.set({ focus: 'upper' });
  else if (k === 'w') g.set({ focus: 'both' });
  else if (k === 'e') g.set({ focus: 'lower' });
}

export function App() {
  useLang();
  const screen = useGame((s) => s.screen), fatal = useGame((s) => s.fatal);
  useEffect(() => { addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey); }, []);
  if (fatal) return (
    <div className="screen screen--centre screen--dark"><div className="corner"><LanguageSwitcher /></div><Plate className="notice" role="alert"><p>{t(fatal)}</p><Button tone="cobalt" onClick={() => location.reload()}>{t('loading.retry')}</Button></Plate></div>
  );
  return (
    <>
      {screen === 'loading' && <Loading />}
      {screen === 'menu' && <Menu />}
      {screen === 'patients' && <PatientsScreen />}
      {screen === 'clinic' && <ClinicScreen />}
      {screen === 'awards' && <Awards />}
      {screen === 'settings' && <SettingsScreen onBack={() => game().go(game().from)} />}
      {screen === 'treatment' && <Hud />}
      {screen === 'results' && <Results />}
      <div className="curtain" data-open={screen !== 'loading'} aria-hidden="true" />
    </>
  );
}

function Loading() {
  const v = useGame((s) => s.loading);
  return (
    <div className="screen screen--centre loading">
      <div className="corner"><LanguageSwitcher /></div>
      <svg viewBox="0 0 120 120" className="loading__moon" aria-hidden="true">
        <circle cx="60" cy="60" r="46" /><circle cx={60 + v * 100} cy="60" r="46" className="shade" />
      </svg>
      <p className="loading__name">MOLAR MOON</p>
      <p role="status">{t('loading.label')}</p>
    </div>
  );
}
