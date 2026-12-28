import { useEffect, useRef, useState } from 'react';
import { audio } from '../audio/audio';
import { FINDING_COLORS } from '../engine/stage';
import { TRAY } from '../game/catalog';
import { director } from '../game/director';
import type { ToolId } from '../game/types';
import { formatClock, formatNumber, patientText, t } from '../i18n';
import { game, ownedTools, useGame, type HudState } from '../state/store';
import { Chart } from './Chart';
import { Cursor } from './Cursor';
import { Bar, Button, Icon, Plate } from './kit';
import { SettingsPanel } from './SettingsScreen';

export function Hud() {
  const hud = useGame((s) => s.hud), spec = useGame((s) => s.activeCase), paused = useGame((s) => s.paused), diagnosis = useGame((s) => s.diagnosis);
  const time = useGame((s) => s.hud?.time ?? 0);
  if (!hud || !spec) return null;
  const mood = hud.comfort > 60 ? 'good' : hud.comfort > 30 ? 'mid' : 'bad';
  return (
    <div className="screen hud">
      <Plate className="vitals" as="aside">
        <h2>{patientText(spec.who, 'name')}</h2>
        <div className={`vitals__comfort is-${mood}`}><span>{t('hud.comfort')}</span><b>{formatNumber(hud.comfort)}</b><Bar value={hud.comfort / 100} tone={mood} label={t('hud.comfort')} /></div>
        <p className="vitals__time"><span>{t('hud.time')}</span><b data-late={time > spec.par}>{formatClock(time)}</b><small>/ {formatClock(spec.par)}</small></p>
      </Plate>
      <Orders hud={hud} />
      <div className="corner">
        <Button onClick={() => game().set({ paused: true })} aria-label={t('hud.pause')} title={t('hud.pause')}><Icon name="pause" /></Button>
        <Button onClick={() => director.hint()}>{t('hud.hint')}</Button>
      </div>
      <Plate className="map" as="aside"><Chart hud={hud} /><Focus /></Plate>
      <Tray want={hud.want} />
      <Speech />
      {!diagnosis && <Toasts />}
      <Coach />
      <Cursor />
      {diagnosis && !paused && <DiagnosisCard />}
      {paused && <Pause />}
    </div>
  );
}

function Orders({ hud }: { hud: HudState }) {
  const exam = hud.phase === 'exam', found = hud.jobs.filter((j) => j.charted);
  const tool = useGame((s) => s.tool), hold = tool ?? hud.want;
  return (
    <Plate className="orders" as="aside" aria-label={t('hud.work')}>
      <h2>{t(exam ? 'hud.exam' : 'hud.treat')}</h2>
      {exam && <p className="orders__count">{t('hud.found', { found: formatNumber(found.length), total: formatNumber(hud.jobs.length) })}</p>}
      <ul>
        {found.map((j) => (
          <li key={j.id} className={`order${j.done ? ' is-done' : ''}${!exam && j.id === hud.active && !j.done ? ' is-active' : ''}`} style={{ ['--c' as string]: FINDING_COLORS[j.kind] }}>
            <button type="button" onClick={() => { audio.play('click'); director.focusJob(j.id); }}>
              <b>{t(`finding.${j.kind}.name`)}</b><small>{j.teeth.map((f) => formatNumber(f)).join(' ')}</small>{j.done && <Icon name="check" />}
            </button>
            {!exam && j.id === hud.active && !j.done && (
              <ol>{j.steps.map((s, i) => <li key={i} className={s.done ? 'is-done' : i === j.step ? 'is-now' : ''}><span>{t(`tool.${s.tool}.name`)}</span>{i === j.step && <Bar value={s.progress} label={t(`tool.${s.tool}.name`)} />}{s.done && <Icon name="check" />}</li>)}</ol>
            )}
          </li>
        ))}
      </ul>
      {hold && <p className="orders__how" key={hold}><b>{t(`tool.${hold}.name`)}</b> {t(`tool.${hold}.how`)}</p>}
    </Plate>
  );
}

function Focus() {
  const focus = useGame((s) => s.focus), xray = useGame((s) => s.xray), imaging = useGame((s) => s.save.owned.includes('imaging'));
  return (
    <div className="focus">
      {(['upper', 'both', 'lower'] as const).map((f) => <button key={f} type="button" aria-pressed={focus === f} onClick={() => { audio.play('click'); if (focus === f) director.setFocus(f); else game().set({ focus: f }); }}>{t(`hud.${f}`)}</button>)}
      <button type="button" className="focus__xray" aria-pressed={xray} disabled={!imaging} title={imaging ? undefined : t('hud.notOwned')} onClick={() => { audio.play('click'); game().set({ xray: !xray }); }}>{!imaging && <Icon name="lock" />}{t('hud.xray')}</button>
    </div>
  );
}

function Tray({ want }: { want: ToolId | null }) {
  const tool = useGame((s) => s.tool), thumbs = useGame((s) => s.thumbs), owned = useGame((s) => s.save.owned);
  const [ghost, setGhost] = useState<{ id: ToolId; x: number; y: number } | null>(null);
  const held = useRef(false);
  const have = ownedTools(), list = TRAY.filter((id) => have.has(id));
  void owned;

  // Instruments can be clicked or dragged off the tray; a picture follows until the real one takes over in 3D.
  useEffect(() => {
    if (!ghost) return;
    const move = (e: PointerEvent) => setGhost((g) => (g ? { ...g, x: e.clientX, y: e.clientY } : g));
    const up = () => setGhost(null);
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, [ghost === null]);

  const over = ghost && document.elementFromPoint(ghost.x, ghost.y)?.id === 'scene';
  return (
    <div className="tray" role="toolbar" aria-label={t('hud.tray')}>
      {list.map((id, i) => (
        <button
          key={id} type="button" className={`tool${tool === id ? ' is-held' : ''}${want === id ? ' is-wanted' : ''}`} aria-pressed={tool === id}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') audio.play('hover'); }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            held.current = tool === id;
            e.currentTarget.releasePointerCapture?.(e.pointerId);
            if (!held.current) game().set({ tool: id });
            setGhost({ id, x: e.clientX, y: e.clientY });
          }}
          onClick={(e) => { if (e.detail === 0) director.pick(id); else if (held.current) { audio.play('drop'); game().set({ tool: null }); } }}
        >
          <img src={thumbs[id]} alt="" width="76" height="76" draggable={false} />
          <span>{t(`tool.${id}.name`)}</span>
          {i < 10 && <kbd>{(i + 1) % 10}</kbd>}
        </button>
      ))}
      {ghost && !over && <img className="ghost" src={thumbs[ghost.id]} alt="" style={{ transform: `translate(${ghost.x - 38}px, ${ghost.y - 60}px)` }} />}
    </div>
  );
}

function Speech() {
  const speech = useGame((s) => s.speech);
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!speech) return; setOpen(true); const id = setTimeout(() => setOpen(false), 2200 + speech.text.length * 45); return () => clearTimeout(id); }, [speech]);
  return speech && open ? <p className="speech" key={speech.at} role="status">{speech.text}</p> : null;
}

function Toasts() {
  const toasts = useGame((s) => s.toasts);
  return <div className="toasts" role="status" aria-live="polite">{toasts.map((q) => <p key={q.id} className={`toast is-${q.tone}`}>{t(q.key)}</p>)}</div>;
}

/** Shown once, on the first appointment. */
function Coach() {
  const seen = useGame((s) => s.save.tutorial), running = useGame((s) => s.tool !== null);
  if (seen || !running) return null;
  return (
    <Plate className="coach" as="aside">
      <h2>{t('coach.title')}</h2>
      <ul>{(['hold', 'look', 'zoom', 'switch'] as const).map((k) => <li key={k}>{t(`coach.${k}`)}</li>)}</ul>
      <Button tone="cobalt" onClick={() => game().updateSave({ tutorial: true })}>{t('coach.ok')}</Button>
    </Plate>
  );
}

function DiagnosisCard() {
  const d = useGame((s) => s.diagnosis);
  if (!d) return null;
  return (
    <div className="diagnosis" role="dialog" aria-label={t('diagnosis.title', { fdi: d.fdi })}>
      <Plate as="div">
        <h2>{t('diagnosis.title', { fdi: d.fdi })}</h2>
        <div className="diagnosis__options">
          {d.options.map((o) => (
            <button key={o} type="button" className="finding" disabled={d.wrong.includes(o)} style={{ ['--c' as string]: FINDING_COLORS[o] }} onClick={() => director.answer(o)}>
              <b>{t(`finding.${o}.name`)}</b><small>{t(`finding.${o}.text`)}</small>
            </button>
          ))}
        </div>
        <Button tone="ghost" onClick={() => director.dismissDiagnosis()}><Icon name="eye" />{t('diagnosis.later')}</Button>
      </Plate>
    </div>
  );
}

function Pause() {
  const [settings, setSettings] = useState(false);
  return (
    <div className="veil">
      {settings ? <SettingsPanel onBack={() => setSettings(false)} /> : (
        <Plate className="notice pause" role="dialog" aria-label={t('pause.title')}>
          <h2>{t('pause.title')}</h2>
          <Button tone="cobalt" big autoFocus onClick={() => game().set({ paused: false })}>{t('pause.resume')}</Button>
          <Button onClick={() => setSettings(true)}>{t('menu.settings')}</Button>
          <Button onClick={() => director.restart()}>{t('pause.restart')}</Button>
          <Button tone="coral" onClick={() => director.abandon()}>{t('pause.leave')}</Button>
        </Plate>
      )}
    </div>
  );
}
