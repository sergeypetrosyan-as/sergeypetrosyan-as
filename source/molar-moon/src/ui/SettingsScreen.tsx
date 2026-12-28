import { audio } from '../audio/audio';
import { t } from '../i18n';
import { useGame } from '../state/store';
import type { Settings } from '../state/save';
import { Button, Icon, Plate } from './kit';
import { LanguageSwitcher } from './Menu';

type Num = 'master' | 'music' | 'effects' | 'voices' | 'sensitivity';
type Flag = 'calm' | 'invertY' | 'leftHanded' | 'hints';

export function SettingsPanel({ onBack }: { onBack: () => void }) {
  const s = useGame((g) => g.settings), update = useGame((g) => g.updateSettings);
  const slider = (k: Num, min = 0, max = 1) => (
    <label className="field" key={k}><span>{t(`settings.${k}`)}</span>
      <input type="range" min={min} max={max} step={0.05} value={s[k]} style={{ ['--v' as string]: `${((s[k] - min) / (max - min)) * 100}%` }} onChange={(e) => update({ [k]: Number(e.target.value) } as Partial<Settings>)} onPointerUp={() => audio.play(k === 'voices' ? 'tick' : 'click')} />
    </label>
  );
  const flag = (k: Flag) => (
    <label className="field field--flag" key={k}><span>{t(`settings.${k}`)}</span><input type="checkbox" checked={s[k]} onChange={(e) => { audio.play('click'); update({ [k]: e.target.checked } as Partial<Settings>); }} /></label>
  );
  return (
    <Plate className="settings">
      <div className="settings__head"><h2>{t('settings.title')}</h2><Button tone="cobalt" onClick={onBack}><Icon name="back" />{t('nav.back')}</Button></div>
      <div className="settings__grid">
        <fieldset><legend>{t('settings.sound')}</legend>{slider('master')}{slider('music')}{slider('effects')}{slider('voices')}</fieldset>
        <fieldset><legend>{t('settings.picture')}</legend>
          <div className="field"><span>{t('settings.quality')}</span>
            <div className="choice" role="radiogroup" aria-label={t('settings.quality')}>
              {(['auto', 'low', 'medium', 'high'] as const).map((q) => <button key={q} type="button" role="radio" aria-checked={s.quality === q} onClick={() => { audio.play('click'); update({ quality: q }); }}>{t(`settings.${q}`)}</button>)}
            </div>
          </div>
          {flag('calm')}
          <div className="field"><span>{t('settings.language')}</span><LanguageSwitcher /></div>
        </fieldset>
        <fieldset><legend>{t('settings.hands')}</legend>{slider('sensitivity', 0.4, 2)}{flag('invertY')}{flag('leftHanded')}{flag('hints')}</fieldset>
      </div>
    </Plate>
  );
}
export function SettingsScreen({ onBack }: { onBack: () => void }) { return <div className="screen screen--centre"><SettingsPanel onBack={onBack} /></div>; }
