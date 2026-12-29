type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  for (const c of children) if (c) el.append(c);
  return el;
}

export function button(label: string | Node, onClick: () => void, cls = 'btn', disabled = false): HTMLButtonElement {
  const b = h('button', cls, label);
  b.type = 'button';
  b.disabled = disabled;
  b.addEventListener('click', onClick);
  return b;
}

/** Writes text only when it changed, so the HUD does not churn the DOM every frame. */
export function setText(el: Element, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}
