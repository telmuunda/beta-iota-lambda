/*
 * The physics behind the figures, kept apart from the drawing so it can be tested
 * (tests/physics.test.ts). SI units unless a comment says otherwise.
 */

/* ---------- a charge in crossed fields: E along +y, B along +z ---------- */

export interface CrossedFields {
  E: number;
  B: number;
  /** charge / mass, C/kg */
  qm: number;
  /** launch velocity along +x */
  v0: number;
}

/**
 * Exact position and velocity at time t, starting from the origin. In the frame drifting at u = E/B
 * along +x the electric force vanishes, so the motion there is a uniform circle.
 */
export function crossedFields({ E, B, qm, v0 }: CrossedFields, t: number) {
  const u = E / B;
  const w = qm * B;
  const v = v0 - u; // velocity left over in the drifting frame
  const c = Math.cos(w * t);
  const s = Math.sin(w * t);
  return { x: u * t + (v / w) * s, y: (v / w) * (c - 1), vx: u + v * c, vy: -v * s };
}

export function crossedFieldsSummary({ E, B, qm, v0 }: CrossedFields) {
  const u = E / B;
  const w = qm * B;
  return { drift: u, period: (2 * Math.PI) / w, radius: Math.abs(v0 - u) / w, vmax: u + Math.abs(v0 - u) };
}

/* ---------- interference from N equal slits ---------- */

export interface Slits {
  N: number;
  /** distance between neighbouring slits */
  d: number;
  /** width of each slit */
  a: number;
  lambda: number;
}

const sinc = (x: number) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x);

/** Phase difference between the waves from neighbouring slits. */
export const slitPhase = ({ d, lambda }: Slits, sin: number) => (2 * Math.PI * d * sin) / lambda;

/** Intensity from one slit alone, relative to its value straight ahead. */
export const slitEnvelope = ({ a, lambda }: Slits, sin: number) => sinc((Math.PI * a * sin) / lambda) ** 2;

/** Intensity in the direction sin θ, relative to the central maximum (= 1). */
export function slitIntensity(s: Slits, sin: number) {
  const half = slitPhase(s, sin) / 2;
  const below = Math.sin(half);
  const array = Math.abs(below) < 1e-9 ? 1 : Math.sin(s.N * half) / (s.N * below);
  return array * array * slitEnvelope(s, sin);
}

/** Orders of maxima that fall on a zero of the single-slit envelope: m = k·d/a. */
export function missingOrders({ d, a }: Slits, upTo: number) {
  const out: number[] = [];
  for (let m = 1; m <= upTo; m++) {
    const k = (m * a) / d;
    if (k > 0.5 && Math.abs(k - Math.round(k)) < 1e-6) out.push(m);
  }
  return out;
}

/* ---------- a two-dimensional gas of hard discs (units with k = 1, light mass = 1) ---------- */

export interface Disc {
  x: number;
  y: number;
  vx: number;
  vy: number;
  m: number;
  r: number;
}

export interface Gas {
  discs: Disc[];
  w: number;
  h: number;
  /** momentum given to the walls since the last time it was read */
  impulse: number;
  collisions: number;
}

/** Discs on a grid, all with the same speed for their kind, in random directions: far from equilibrium. */
export function makeGas(n: number, heavy: number, massRatio: number, T: number, w: number, h: number, r: number, random = Math.random): Gas {
  const cols = Math.ceil(Math.sqrt((n * w) / h));
  const rows = Math.ceil(n / cols);
  const cells = Array.from({ length: cols * rows }, (_, i) => i);
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  const discs = cells.slice(0, n).map((cell, i): Disc => {
    const m = i < heavy ? massRatio : 1;
    // every disc starts with the speed of a light one, so the heavy kind begins too "hot"
    const v = 1;
    const a = 2 * Math.PI * random();
    return { x: ((cell % cols) + 0.5) * (w / cols), y: (Math.floor(cell / cols) + 0.5) * (h / rows), vx: v * Math.cos(a), vy: v * Math.sin(a), m, r };
  });
  const gas = { discs, w, h, impulse: 0, collisions: 0 };
  setTemperature(gas, T);
  return gas;
}

export const kineticEnergy = (d: Disc) => 0.5 * d.m * (d.vx * d.vx + d.vy * d.vy);

/** In two dimensions the mean kinetic energy per disc is kT. */
export const temperature = (g: Gas) => g.discs.reduce((s, d) => s + kineticEnergy(d), 0) / g.discs.length;

export function setTemperature(g: Gas, T: number) {
  const f = Math.sqrt(T / temperature(g));
  for (const d of g.discs) {
    d.vx *= f;
    d.vy *= f;
  }
}

/** Advance by dt: straight lines, elastic walls, elastic collisions. */
export function stepGas(g: Gas, dt: number) {
  const { discs, w, h } = g;
  for (const d of discs) {
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    if ((d.x < d.r && d.vx < 0) || (d.x > w - d.r && d.vx > 0)) {
      g.impulse += 2 * d.m * Math.abs(d.vx);
      d.vx = -d.vx;
    }
    if ((d.y < d.r && d.vy < 0) || (d.y > h - d.r && d.vy > 0)) {
      g.impulse += 2 * d.m * Math.abs(d.vy);
      d.vy = -d.vy;
    }
  }
  for (let i = 0; i < discs.length; i++) {
    const a = discs[i];
    for (let j = i + 1; j < discs.length; j++) {
      const b = discs[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const reach = a.r + b.r;
      const dist2 = dx * dx + dy * dy;
      if (dist2 >= reach * reach || dist2 === 0) continue;
      const approach = (b.vx - a.vx) * dx + (b.vy - a.vy) * dy;
      if (approach >= 0) continue; // already separating
      const p = (2 * approach) / ((a.m + b.m) * dist2);
      a.vx += p * b.m * dx;
      a.vy += p * b.m * dy;
      b.vx -= p * a.m * dx;
      b.vy -= p * a.m * dy;
      g.collisions++;
    }
  }
}

/** Maxwell's distribution of speeds in two dimensions (note: v, not v², in front). */
export const maxwell2d = (v: number, m: number, T: number) => ((m * v) / T) * Math.exp((-m * v * v) / (2 * T));
