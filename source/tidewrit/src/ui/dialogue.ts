import type { DialogueView, GameApi } from '../game/api.ts';
import { firmName, num, onLangChange, t } from '../i18n.ts';
import { clear, h, meter, reducedMotion, sfx } from './dom.ts';

/** Conversation sheet: speaker, typed-on text, numbered replies, and how they feel about you. */

export interface Dialogue {
  readonly open: boolean;
  /** Returns true when the key was used. */
  key(e: KeyboardEvent): boolean;
}

export function createDialogue(api: GameApi, root: HTMLElement, onOpenChange: () => void): Dialogue {
  const name = h('div', { class: 'dl-name' });
  const role = h('div', { class: 'dl-role' });
  const mood = h('div', { class: 'dl-mood' });
  const text = h('p', { class: 'dl-text' });
  const opts = h('div', { class: 'dl-opts' });
  const box = h('div', { class: 'dialogue' }, h('div', { class: 'dl-sheet sheet' }, h('header', { class: 'dl-head' }, h('div', null, name, role), mood), text, opts));
  root.append(box);

  let view: DialogueView | null = null;
  let typer = 0;

  const finishTyping = (): void => {
    if (!typer || !view) return;
    window.clearInterval(typer);
    typer = 0;
    text.textContent = view.text;
  };

  const render = (v: DialogueView, instant = false): void => {
    name.textContent = v.speaker;
    role.textContent = v.role;
    clear(mood);
    if (v.agentId >= 0) {
      const a = api.sim.s.agents[v.agentId];
      if (a) {
        const firm = api.sim.firm(a.firm);
        mood.append(
          h('span', { class: 'dl-m' }, h('span', { class: 'cap', text: t('people.thinksOfYou') }), meter(a.opinion / 100, { centred: true, title: t('people.opinionOf', { value: num(Math.round(a.opinion)) }) })),
          h('span', { class: 'dl-m' }, h('span', { class: 'cap', text: t('people.gettingBy') }), meter(a.wellbeing, { tone: a.wellbeing < 0.5 ? 'is-bad' : 'is-good' })),
          h('span', { class: 'dl-m cap', text: firm ? firmName(firm) : t('people.outOfWork') }),
        );
      }
    }
    window.clearInterval(typer);
    typer = 0;
    if (instant || reducedMotion() || v.text.length < 4) text.textContent = v.text;
    else {
      let i = 0;
      text.textContent = '';
      typer = window.setInterval(() => {
        i += 3;
        text.textContent = v.text.slice(0, i);
        if (i >= v.text.length) finishTyping();
      }, 16);
    }
    clear(opts);
    v.options.forEach((o, i) => {
      opts.append(
        h('button', {
          class: 'dl-opt', type: 'button', disabled: o.disabled,
          onclick: () => {
            sfx('ui_click');
            api.choose(o.id);
          },
          onmouseenter: () => sfx('ui_hover'),
        }, h('kbd', { class: 'key', text: String(i + 1) }), h('span', { class: 'dl-o-l', text: o.label }), o.hint ? h('span', { class: 'dl-o-h num', text: o.hint }) : null),
      );
    });
    if (!v.options.length) opts.append(h('button', { class: 'dl-opt', type: 'button', onclick: () => api.closeDialogue() }, h('kbd', { class: 'key', text: 'Esc' }), h('span', { class: 'dl-o-l', text: t('dlg.common.leaveItThere') })));
  };
  // The open conversation re-reads its (lazy) texts in the new language, without retyping.
  onLangChange(() => {
    if (view) render(view, true);
  });

  api.events.on('dialogue', ({ view: v }) => {
    const was = !!view;
    view = v;
    box.classList.toggle('on', !!v);
    if (v) render(v);
    else finishTyping();
    if (was !== !!v) {
      sfx(v ? 'paper' : 'ui_close');
      onOpenChange();
    }
  });
  box.addEventListener('click', (e) => {
    if (e.target === text) finishTyping();
  });

  return {
    get open(): boolean {
      return !!view;
    },
    key(e: KeyboardEvent): boolean {
      if (!view) return false;
      if (e.key === 'Escape') {
        api.closeDialogue();
        return true;
      }
      if (/^[1-9]$/.test(e.key)) {
        if (typer) {
          finishTyping();
          return true;
        }
        const o = view.options[Number(e.key) - 1];
        if (o && !o.disabled) {
          sfx('ui_click');
          api.choose(o.id);
        }
        return true;
      }
      return false;
    },
  };
}
