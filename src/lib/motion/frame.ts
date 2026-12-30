// One frame loop shared by the page. It stops when nobody uses it.
type Tick = (dt: number) => void;

const ticks = new Set<Tick>();
let raf = 0;
let last = 0;

function loop(now: number) {
  const dt = Math.min(64, now - last); // no jump after a sleeping tab
  last = now;
  ticks.forEach((tick) => tick(dt));
  raf = ticks.size ? requestAnimationFrame(loop) : 0;
}

export function onFrame(tick: Tick): () => void {
  ticks.add(tick);
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  return () => {
    ticks.delete(tick);
  };
}
