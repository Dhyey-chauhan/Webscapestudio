// The loader adds `curtain` to <html> before first paint and fires `curtainup`
// when it lifts. Scenes that wait for it call onCurtainUp.
export function onCurtainUp(cb: () => void): () => void {
  if (!document.documentElement.classList.contains('curtain')) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  addEventListener('curtainup', handler, { once: true });
  return () => removeEventListener('curtainup', handler);
}
