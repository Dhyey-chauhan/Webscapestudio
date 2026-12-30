/** Move `rate` of the remaining distance per 60Hz frame, scaled to dt. */
export function approach(current: number, target: number, rate: number, dt: number): number {
  return target + (current - target) * Math.pow(1 - rate, dt / 16.67);
}

export function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}
