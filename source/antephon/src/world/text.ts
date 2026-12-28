import * as THREE from 'three';
/** Ink and enamel lettering drawn to a texture. */
export function sign(lines: (string | { t: string; s?: number; c?: string; i?: boolean })[], w: number, h: number, o: { bg?: string; fg?: string; size?: number; align?: CanvasTextAlign; border?: boolean; stain?: boolean; draw?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  g.fillStyle = o.bg ?? '#e9e2d0'; g.fillRect(0, 0, w, h); const fg = o.fg ?? '#1c1316'; g.strokeStyle = g.fillStyle = fg;
  if (o.border) { g.lineWidth = 5; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 1.5; g.strokeRect(23, 23, w - 46, h - 46); }
  o.draw?.(g, w, h); g.fillStyle = fg; g.textAlign = o.align ?? 'center'; g.textBaseline = 'middle';
  const S = o.size ?? 30, ls = lines.map((l) => (typeof l === 'string' ? { t: l } : l)), tot = ls.reduce((s, l) => s + (l.s ?? S) * 1.32, 0); let y = (h - tot) / 2;
  for (const l of ls) { const s = l.s ?? S; y += s * 0.66; g.fillStyle = l.c ?? fg; g.font = `${l.i ? 'italic ' : ''}${s}px "IM Fell English", Georgia, serif`; g.fillText(l.t, g.textAlign === 'left' ? 44 : w / 2, y); y += s * 0.66; }
  if (o.stain !== false) for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(70,35,20,${Math.random() * 0.06})`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, Math.random() * 70, Math.random() * 50, Math.random() * 3, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
