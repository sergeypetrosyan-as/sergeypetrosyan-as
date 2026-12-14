import type { AudioManager } from '../audio/AudioManager';
import type { NpcSystem } from '../npc/NpcSystem';
import type { HudApi } from '../ui/UiApi';
import { t, type Params } from '../i18n';

/** One spoken line: who says it and what. `cast` ids animate the speaker. */
export interface Line {
  /** Proper name shown as the speaker; omitted for the player character ("You"). */
  speaker?: string;
  /** Translation key of the line (translated when it is shown). */
  text: string;
  params?: Params;
  /** Cast id of the speaker, when they are a named character in the scene. */
  cast?: string;
}

/** Shorthand for a line spoken by the player character. */
export const you = (text: string): Line => ({ text });

interface Queue {
  lines: readonly Line[];
  index: number;
  left: number;
  done: (() => void) | null;
}

/**
 * Plays scripted dialogue as subtitles with voice blips, one line at a time.
 * Lines advance on their own and can be skipped; whoever queued them is told
 * when the exchange ends.
 */
export class Director {
  private queue: Queue | null = null;
  private speaking: string | null = null;
  /** Player setting: when off, lines still play (voice, animation) but no text is shown. */
  subtitles = true;

  constructor(private readonly hud: HudApi, private readonly audio: AudioManager, private readonly npcs: NpcSystem, private readonly pitchOf: (cast: string) => number) {}

  get busy(): boolean {
    return this.queue !== null;
  }

  say(lines: readonly Line[], done: (() => void) | null = null): void {
    if (!lines.length) {
      done?.();
      return;
    }
    this.stopTalking();
    this.queue = { lines, index: -1, left: 0, done };
    this.next();
  }

  /** Jumps to the next line (interact / fire while a line is showing). */
  skip(): void {
    if (this.queue) this.next();
  }

  private next(): void {
    const q = this.queue!;
    q.index++;
    this.stopTalking();
    if (q.index >= q.lines.length) {
      this.queue = null;
      this.hud.clearSubtitle();
      q.done?.();
      return;
    }
    const l = q.lines[q.index];
    const text = t(l.text, l.params);
    // Reading time follows the line actually shown (translations differ in length).
    q.left = 1.5 + text.length * 0.052;
    if (this.subtitles) this.hud.subtitle(l.speaker ?? t('dialogue.you'), text, q.left + 0.3);
    this.audio.talk(l.cast ? this.pitchOf(l.cast) : 1);
    if (l.cast) {
      this.speaking = l.cast;
      this.npcs.castById(l.cast).talking = true;
    }
  }

  private stopTalking(): void {
    if (this.speaking) this.npcs.castById(this.speaking).talking = false;
    this.speaking = null;
  }

  update(dt: number): void {
    const q = this.queue;
    if (!q) return;
    q.left -= dt;
    if (q.left <= 0) this.next();
  }

  /** Drops any dialogue in progress without calling its completion. */
  cancel(): void {
    this.stopTalking();
    this.queue = null;
    this.hud.clearSubtitle();
  }
}
