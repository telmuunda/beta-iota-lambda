import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  crossedFields,
  crossedFieldsSummary,
  kineticEnergy,
  makeGas,
  maxwell2d,
  missingOrders,
  slitIntensity,
  stepGas,
  temperature,
} from '../src/sims/physics.ts';

const near = (a: number, b: number, rel = 1e-6, abs = 1e-12) => assert.ok(Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b)), `${a} ≠ ${b}`);

test('crossed fields: the closed form agrees with stepping Newton’s law', () => {
  const f = { E: 1000, B: 0.01, qm: 9.58e7, v0: 0.4e5 };
  const { period } = crossedFieldsSummary(f);
  const n = 20000;
  const h = period / n;
  let [x, y, vx, vy] = [0, 0, f.v0, 0];
  const acc = (vx: number, vy: number) => [f.qm * vy * f.B, f.qm * (f.E - vx * f.B)];
  for (let i = 0; i < 0.7 * n; i++) {
    const [ax, ay] = acc(vx, vy);
    const [bx, by] = acc(vx + (ax * h) / 2, vy + (ay * h) / 2);
    x += h * (vx + (ax * h) / 2);
    y += h * (vy + (ay * h) / 2);
    vx += h * bx;
    vy += h * by;
  }
  const s = crossedFields(f, 0.7 * period);
  near(s.x, x, 1e-4);
  near(s.y, y, 1e-4);
  near(s.vx, vx, 1e-4);
  near(s.vy, vy, 1e-4);
});

test('crossed fields: problem 8 (released from rest) and the velocity selector', () => {
  const f = { E: 1000, B: 0.01, qm: 1.6e-19 / 1.67e-27, v0: 0 };
  const { vmax, period } = crossedFieldsSummary(f);
  near(vmax, 2e5);
  near(crossedFields(f, period / 2).y, 0.209, 0.005);
  const straight = crossedFields({ ...f, v0: 1e5 }, period / 3);
  near(straight.y, 0);
  near(straight.vx, 1e5);
});

test('slits: maxima, zeros and missing orders', () => {
  const s = { N: 4, d: 100e-6, a: 25e-6, lambda: 500e-9 };
  near(slitIntensity(s, 0), 1);
  // maximum at sin θ = λ/d, reduced by the envelope at a quarter of its first zero
  near(slitIntensity(s, s.lambda / s.d), (Math.sin(Math.PI / 4) / (Math.PI / 4)) ** 2);
  // N − 1 = 3 zeros between neighbouring maxima
  for (const k of [1, 2, 3]) near(slitIntensity(s, (k * s.lambda) / (4 * s.d)), 0);
  assert.deepEqual(missingOrders(s, 9), [4, 8]);
  assert.deepEqual(missingOrders({ ...s, a: 40e-6 }, 9), [5]);
  // two slits: the cos² law
  const two = { ...s, N: 2, a: 1e-12 };
  near(slitIntensity(two, 1e-3), Math.cos((Math.PI * two.d * 1e-3) / two.lambda) ** 2);
});

test('gas: energy is conserved and collisions share it equally between light and heavy', () => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const g = makeGas(200, 100, 5, 1, 1.4, 1, 0.012, random);
  near(temperature(g), 1);
  const mean = (heavy: boolean) => {
    const kind = g.discs.filter((d) => d.m > 1 === heavy);
    return kind.reduce((s, d) => s + kineticEnergy(d), 0) / kind.length;
  };
  near(mean(true) / mean(false), 5); // same speeds at the start: heavy ones carry 5 times more

  const dt = 0.002;
  for (let i = 0; i < 2000; i++) stepGas(g, dt);
  g.impulse = 0;
  let light = 0;
  let heavy = 0;
  let slow = 0;
  const steps = 4000;
  for (let i = 0; i < steps; i++) {
    stepGas(g, dt);
    light += mean(false) / steps;
    heavy += mean(true) / steps;
    slow += g.discs.filter((d) => d.m === 1 && Math.hypot(d.vx, d.vy) < 1).length / 100 / steps;
  }
  near(temperature(g), 1, 1e-9);
  near(heavy / light, 1, 0.12);
  near(slow, 1 - Math.exp(-0.5), 0.08); // Maxwell: P(v < 1) for m = T = 1

  // pressure from wall hits. Points give p·A = N·T; for discs covering a share η of the box theory gives
  // 1/(1 − η)² = 1.14 times more, and the walls keep the centres in a slightly smaller box (≈ 4%)
  const pA = (g.impulse / (steps * dt) / (2 * (g.w + g.h))) * g.w * g.h;
  assert.ok(pA / 200 > 1.1 && pA / 200 < 1.27, `pA/NT = ${pA / 200}`);
});

test('gas: the two-dimensional Maxwell distribution is normalised with mean energy T', () => {
  let norm = 0;
  let energy = 0;
  const h = 1e-3;
  for (let v = h / 2; v < 12; v += h) {
    norm += maxwell2d(v, 2, 1.5) * h;
    energy += 0.5 * 2 * v * v * maxwell2d(v, 2, 1.5) * h;
  }
  near(norm, 1, 1e-4);
  near(energy, 1.5, 1e-4);
});
