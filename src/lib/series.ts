/** Deterministic pseudo-random series for ILLUSTRATIVE charts (never presented as real prices). */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Candle = { o: number; h: number; l: number; c: number };

export function makeCandles(n: number, start: number, vol: number, seed = 7, drift = 0.15): Candle[] {
  const r = seeded(seed);
  const out: Candle[] = [];
  let p = start;
  for (let i = 0; i < n; i++) {
    const o = p;
    const c = o + (r() - 0.5 + drift * 0.2) * vol;
    const h = Math.max(o, c) + r() * vol * 0.5;
    const l = Math.min(o, c) - r() * vol * 0.5;
    out.push({ o, h, l, c });
    p = c;
  }
  return out;
}

export function slugSeed(slug: string) {
  let h = 2166136261;
  for (const ch of slug) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
