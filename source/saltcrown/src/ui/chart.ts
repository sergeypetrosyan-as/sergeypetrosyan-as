/** The sea chart, inked on parchment. North is up. */
import { t } from '../i18n.ts';
import { PORTS, QUESTS } from '../sim/economy.ts';
import { dist2d } from '../sim/math.ts';
import type { Game } from '../sim/types.ts';
import { ISLANDS, WORLD_RADIUS, island, islandHeight } from '../sim/world.ts';

export function drawChart(canvas: HTMLCanvasElement, g: Game): void {
  const S = 900;
  canvas.width = canvas.height = S;
  const c = canvas.getContext('2d')!;
  const k = (S / 2 - 30) / (WORLD_RADIUS * 0.82);
  const X = (x: number): number => S / 2 + x * k;
  const Y = (z: number): number => S / 2 + z * k;
  c.fillStyle = '#cdb98c';
  c.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    c.fillStyle = `rgba(90,62,30,${(i % 9) / 130})`;
    c.fillRect((i * 373) % S, (i * 719) % S, 2 + (i % 4), 2);
  }
  c.strokeStyle = 'rgba(80,55,28,.22)';
  for (let i = 0; i <= S; i += 90) {
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i, S);
    c.moveTo(0, i);
    c.lineTo(S, i);
    c.stroke();
  }
  c.textAlign = 'center';
  for (const isle of ISLANDS) {
    const known = g.profile.discovered.includes(isle.id);
    c.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      let r = isle.r * 1.5;
      while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < 0) r -= 12;
      c.lineTo(X(isle.x + Math.cos(a) * r), Y(isle.z + Math.sin(a) * r));
    }
    c.fillStyle = known ? '#8d7a4a' : 'rgba(141,122,74,.35)';
    c.fill();
    c.strokeStyle = '#4a3418';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = '#2e1f0d';
    c.font = '17px Rye, Georgia, serif';
    c.fillText(known ? t(`isle.${isle.id}`) : '?', X(isle.x), Y(isle.z) - isle.r * k - 8);
  }
  c.fillStyle = '#6e1c18';
  c.font = '22px Georgia, serif';
  for (const port of PORTS) c.fillText('⚓\uFE0E', X(port.x), Y(port.z) + 7);
  const q = QUESTS[g.profile.quest.step];
  if (q?.islandId) {
    const isle = island(q.islandId);
    c.strokeStyle = '#a0231b';
    c.setLineDash([10, 8]);
    c.lineWidth = 3;
    c.beginPath();
    c.arc(X(isle.x), Y(isle.z), isle.r * k * 1.7 + 6, 0, 7);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#a0231b';
    c.font = '17px Rye, Georgia, serif';
    c.fillText(t('chart.objective'), X(isle.x), Y(isle.z) + isle.r * k * 1.7 + 26);
  }
  c.fillStyle = '#a0231b';
  c.font = 'bold 30px Georgia, serif';
  for (const m of g.profile.maps) c.fillText('✕', X(m.x), Y(m.z) + 10);
  const arrow = (x: number, z: number, heading: number, colour: string, size: number): void => {
    c.save();
    c.translate(X(x), Y(z));
    c.rotate(Math.atan2(Math.cos(heading), Math.sin(heading)));
    c.fillStyle = colour;
    c.beginPath();
    c.moveTo(size, 0);
    c.lineTo(-size * 0.7, size * 0.6);
    c.lineTo(-size * 0.7, -size * 0.6);
    c.fill();
    c.restore();
  };
  for (const s of g.ships) if (s !== g.player && s.sinking === 0 && dist2d(s.x, s.z, g.player.x, g.player.z) < 1500) arrow(s.x, s.z, s.heading, s.ai.hostile ? '#8a1c14' : '#3d4a5c', 9);
  arrow(g.player.x, g.player.z, g.player.heading, '#10261f', 16);
  c.fillStyle = '#10261f';
  c.font = '17px Rye, Georgia, serif';
  c.fillText(t('chart.you'), X(g.player.x), Y(g.player.z) + 34);
  // Wind rose.
  c.save();
  c.translate(S - 80, S - 80);
  c.strokeStyle = c.fillStyle = '#2e1f0d';
  c.beginPath();
  c.arc(0, 0, 40, 0, 7);
  c.stroke();
  c.rotate(Math.atan2(Math.cos(g.weather.windHeading), Math.sin(g.weather.windHeading)));
  c.font = '44px Georgia, serif';
  c.textBaseline = 'middle';
  c.fillText('➤', 0, 0);
  c.restore();
}
