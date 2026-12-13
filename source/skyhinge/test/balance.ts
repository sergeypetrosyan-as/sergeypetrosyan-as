/**
 * Balance simulations: `npm run sim`. Plays AI-vs-AI matches across every deck
 * pairing and prints win rates, how nights end, and first-player advantage.
 */
import { chooseAction, type Level } from '../src/ai/ai.ts';
import { STARTER_DECKS } from '../src/engine/decks.ts';
import { applyAction, createMatch } from '../src/engine/engine.ts';
import { Rng } from '../src/engine/rng.ts';
import type { CardId, GameState } from '../src/engine/types.ts';

export function playMatch(seed: number, decks: [CardId[], CardId[]], levels: [Level, Level], first?: 0 | 1): GameState {
  let s = createMatch({ seed, decks, first });
  const rng = new Rng(seed ^ 0x5bd1e995);
  let guard = 0;
  while (s.winner === null) {
    if (++guard > 400) throw new Error('Match did not end');
    s = applyAction(s, chooseAction(s, levels[s.active], rng)).state;
  }
  return s;
}

if (process.argv[1]?.endsWith('balance.ts')) {
  const N = Number(process.argv[2] ?? 40);
  const level = (process.argv[3] ?? 'medium') as Level;
  const t0 = Date.now();
  const wins: Record<string, number> = {};
  const games: Record<string, number> = {};
  let firstWins = 0;
  let total = 0;
  let instant = 0;
  let draws = 0;
  let turns = 0;
  let margin = 0;
  console.log(`Deck matchups (${level} vs ${level}, ${N} nights each, row = win rate vs column)`);
  for (const a of STARTER_DECKS) {
    const row: string[] = [];
    for (const b of STARTER_DECKS) {
      let w = 0;
      for (let i = 0; i < N; i++) {
        const first = (i % 2) as 0 | 1;
        const s = playMatch(1000 + i * 7919 + a.id.length * 31 + b.id.length, [a.cards, b.cards], [level, level], first);
        total++;
        turns += s.turn;
        margin += Math.abs(s.sky);
        if (s.reason !== 'reckoning') instant++;
        if (s.winner === 'draw') draws++;
        else if (s.winner === first) firstWins++;
        if (s.winner === 0) w++;
        if (s.winner === 'draw') w += 0.5;
      }
      wins[a.id] = (wins[a.id] ?? 0) + w;
      games[a.id] = (games[a.id] ?? 0) + N;
      wins[b.id] = (wins[b.id] ?? 0) + (N - w);
      games[b.id] = (games[b.id] ?? 0) + N;
      row.push(((w / N) * 100).toFixed(0).padStart(4) + '%');
    }
    console.log(a.id.padEnd(8), row.join(' '));
  }
  console.log('Overall:', Object.keys(wins).map((k) => `${k} ${((wins[k] / games[k]) * 100).toFixed(1)}%`).join('  '));
  console.log(
    `First player wins ${((firstWins / (total - draws)) * 100).toFixed(1)}%  |  ended early ${((instant / total) * 100).toFixed(1)}%  |  draws ${draws}  |  avg turns ${(turns / total).toFixed(1)}  |  avg final |sky| ${(margin / total).toFixed(1)}`,
  );

  for (const [x, y] of [['hard', 'medium'], ['medium', 'easy'], ['hard', 'easy']] as [Level, Level][]) {
    let w = 0;
    let n = 0;
    for (let i = 0; i < N; i++) {
      for (const d of STARTER_DECKS) {
        const seat = (i % 2) as 0 | 1;
        const lv: [Level, Level] = seat === 0 ? [x, y] : [y, x];
        const s = playMatch(50000 + i * 104729 + d.id.length, [d.cards, d.cards], lv, ((i >> 1) % 2) as 0 | 1);
        n++;
        if (s.winner === seat) w++;
        else if (s.winner === 'draw') w += 0.5;
      }
    }
    console.log(`${x} beats ${y}: ${((w / n) * 100).toFixed(1)}% of ${n} mirror matches`);
  }
  console.log(`${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
