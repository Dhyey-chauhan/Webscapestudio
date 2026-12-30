// Buttons lean up to 8px towards a mouse pointer within 150px.
// One pointermove listener for the page, not one per button.
const RANGE = 150;
const PULL = 8;

const magnets = new Set<HTMLElement>();
let listening = false;
let pending: PointerEvent | null = null;
let raf = 0;

function apply() {
  raf = 0;
  const e = pending;
  if (!e) return;
  magnets.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    // distance from the pointer to the nearest edge of the button
    const nx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
    const ny = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
    const near = Math.hypot(nx, ny);
    if (near > RANGE) {
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
      el.dataset.magnet = 'off';
      return;
    }
    const t = 1 - near / RANGE;
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2 + RANGE);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2 + RANGE);
    el.style.setProperty('--mx', `${(dx * PULL * t).toFixed(2)}px`);
    el.style.setProperty('--my', `${(dy * PULL * t).toFixed(2)}px`);
    el.dataset.magnet = 'on';
  });
}

function onMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return;
  pending = e;
  if (!raf) raf = requestAnimationFrame(apply);
}

function canUse() {
  return (
    matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function addMagnet(el: HTMLElement): () => void {
  if (!canUse()) return () => {};
  magnets.add(el);
  if (!listening) {
    addEventListener('pointermove', onMove, { passive: true });
    listening = true;
  }
  return () => {
    magnets.delete(el);
    if (!magnets.size && listening) {
      removeEventListener('pointermove', onMove);
      listening = false;
    }
  };
}
