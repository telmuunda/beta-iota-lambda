import { useEffect, useRef, useState } from 'react';
import { useLang, type Lang } from '../lib/i18n';
import { Slider } from '../components/Control';
import { autoplay, fit, ink, useFrame } from './canvas';
import { kineticEnergy, makeGas, maxwell2d, setTemperature, stepGas, type Gas } from './physics';

const W = 1;
const H = 0.9;
const R = 0.011;
const SPEED = 0.45; // box units per second for v = 1
const DT = 0.0016;
const BINS = 24;

const L: Record<Lang, Record<string, string>> = {
  en: {
    n: 'Number of discs',
    ratio: 'Heavy mass / light mass',
    T: 'Temperature T',
    light: 'light',
    heavy: 'heavy',
    dist: 'share of discs against speed v',
    mean: 'Mean kinetic energy',
    ideal: 'pA / NkT',
    restart: 'Same speed again',
    keyCurve: 'Maxwell’s curve for each kind',
    caption:
      'Half of the discs are light, half are heavy, and at the start all of them have the same speed. Nobody tells them about Maxwell’s distribution: collisions alone build it within seconds. The heavy discs end up slower, but the mean kinetic energies become equal — that is what “the same temperature” means. The box is two-dimensional, so the curve is v·exp(−mv²/2kT), with v in front instead of v². The pressure comes out above NkT/A, by about 20% for 200 discs, because the discs are not points: a real gas does the same when it is compressed.',
  },
  mn: {
    n: 'Дискийн тоо',
    ratio: 'Хүнд масс / хөнгөн масс',
    T: 'Температур T',
    light: 'хөнгөн',
    heavy: 'хүнд',
    dist: 'дискийн эзлэх хувь ба хурд v',
    mean: 'Дундаж кинетик энерги',
    ideal: 'pA / NkT',
    restart: 'Дахин ижил хурдаас',
    keyCurve: 'төрөл бүрийн Максвеллийн муруй',
    caption:
      'Дискүүдийн тал нь хөнгөн, тал нь хүнд бөгөөд эхэндээ бүгд ижил хурдтай. Тэдэнд Максвеллийн тархалтыг хэн ч заагаагүй: зөвхөн мөргөлтүүд хэдхэн секундэд түүнийг бий болгоно. Хүнд дискүүд удаан болох боловч дундаж кинетик энергиуд тэнцэнэ — «ижил температуртай» гэдгийн утга энэ. Хайрцаг хоёр хэмжээст тул муруй нь v·exp(−mv²/2kT): өмнө нь v² биш, v байна. Дискүүд цэг биш учраас даралт NkT/A-аас их, 200 дискийн үед ойролцоогоор 20%-иар их гарна: шахагдсан бодит хий ч мөн ийм.',
  },
};

interface Run {
  gas: Gas;
  /** smoothed share of each kind per speed bin */
  hist: [Float64Array, Float64Array];
  /** smoothed read-outs */
  light: number;
  heavy: number;
  pressure: number;
  time: number;
}

export default function GasSim() {
  const { lang, t } = useLang();
  const s = L[lang];
  const [n, setN] = useState(200);
  const [ratio, setRatio] = useState(4);
  const [T, setT] = useState(1);
  const [running, setRunning] = useState(autoplay);
  const [shown, setShown] = useState({ light: 0, heavy: 0, ideal: NaN });
  const left = useRef<HTMLCanvasElement>(null);
  const right = useRef<HTMLCanvasElement>(null);
  const run = useRef<Run | null>(null);
  const sinceShown = useRef(1);

  const energies = (g: Gas) => {
    let light = 0,
      heavy = 0;
    const half = g.discs.length / 2;
    g.discs.forEach((d, i) => (i < half ? (heavy += kineticEnergy(d)) : (light += kineticEnergy(d))));
    return [light / half, heavy / half];
  };
  // the speed axis is fixed by T = 3, so heating visibly pushes the curve to the right
  const vMax = 6;
  const share = (g: Gas, which: 0 | 1) => {
    const h = new Float64Array(BINS);
    const half = g.discs.length / 2;
    g.discs.forEach((d, i) => {
      if (i < half !== (which === 1)) return;
      const b = Math.floor((Math.hypot(d.vx, d.vy) / vMax) * BINS);
      if (b < BINS) h[b] += 1 / half;
    });
    return h;
  };
  const restart = () => {
    const gas = makeGas(n, n / 2, ratio, T, W, H, R);
    const [light, heavy] = energies(gas);
    run.current = { gas, hist: [share(gas, 0), share(gas, 1)], light, heavy, pressure: NaN, time: 0 };
    sinceShown.current = 1;
  };
  useEffect(restart, [n, ratio]);
  useEffect(() => {
    const r = run.current;
    if (!r) return;
    setTemperature(r.gas, T);
    [r.light, r.heavy] = energies(r.gas);
    r.pressure = NaN;
  }, [T]);

  useFrame((dt) => {
    const r = run.current;
    if (!r) return;
    const { gas } = r;
    if (running) {
      const steps = Math.max(1, Math.round((dt * SPEED) / DT));
      gas.impulse = 0;
      for (let i = 0; i < steps; i++) stepGas(gas, DT);
      // average over about a second: one snapshot of 100 discs is too noisy to compare with a curve
      const mix = 1 - Math.exp(-dt / 1.2);
      ([0, 1] as const).forEach((k) => {
        const now = share(gas, k);
        for (let b = 0; b < BINS; b++) r.hist[k][b] += (now[b] - r.hist[k][b]) * mix;
      });
      const [light, heavy] = energies(gas);
      r.light += (light - r.light) * mix;
      r.heavy += (heavy - r.heavy) * mix;
      const p = ((gas.impulse / (steps * DT) / (2 * (W + H))) * W * H) / (n * T);
      r.time += dt;
      const slow = Math.max(dt / r.time, 1 - Math.exp(-dt / 5));
      r.pressure = Number.isNaN(r.pressure) ? p : r.pressure + (p - r.pressure) * slow;
    }
    sinceShown.current += dt;
    if (sinceShown.current > 0.3) {
      sinceShown.current = 0;
      setShown({ light: r.light, heavy: r.heavy, ideal: r.time > 1 ? r.pressure : NaN });
    }

    const C = ink();
    const colour = [C.blue, C.red];
    if (left.current) {
      const { ctx, w } = fit(left.current, H / W);
      const half = gas.discs.length / 2;
      gas.discs.forEach((d, i) => {
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * w, d.r * w, 0, 2 * Math.PI);
        if (i < half) {
          ctx.fillStyle = C.red;
          ctx.fill();
        } else {
          ctx.strokeStyle = C.blue;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      });
    }

    if (right.current) {
      const { ctx, w, h } = fit(right.current, H / W);
      const pad = 16,
        base = h - 26,
        high = base - 34;
      const width = (w - 2 * pad) / BINS;
      const bin = vMax / BINS;
      const peak = Math.max(maxwell2d(Math.sqrt(T / ratio), ratio, T), maxwell2d(Math.sqrt(T), 1, T)) * bin;
      const Y = (share: number) => base - Math.min(1.12, share / (peak * 1.25)) * high * 0.88;
      ctx.font = C.sans;
      ctx.fillStyle = C.ink2;
      ctx.fillText(s.dist, pad, 18);
      ([0, 1] as const).forEach((k) => {
        ctx.fillStyle = colour[k];
        ctx.strokeStyle = colour[k];
        for (let b = 0; b < BINS; b++) {
          const x = pad + b * width;
          const y = Y(r.hist[k][b]);
          ctx.globalAlpha = 0.22;
          ctx.fillRect(x, y, width - 1, base - y);
          ctx.globalAlpha = 1;
        }
        const m = k ? ratio : 1;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
          const v = (i / 200) * vMax;
          const y = Y(maxwell2d(v, m, T) * bin);
          i ? ctx.lineTo(pad + (v / vMax) * (w - 2 * pad), y) : ctx.moveTo(pad, y);
        }
        ctx.stroke();
      });
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad, base);
      ctx.lineTo(w - pad, base);
      ctx.stroke();
      ctx.font = C.mono;
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'center';
      for (let v = 0; v <= vMax; v += 2) ctx.fillText(String(v), pad + (v / vMax) * (w - 2 * pad), base + 16);
      ctx.textAlign = 'left';
    }
  });

  return (
    <figure className="figure">
      <div className="figure-grid">
        <div>
          <div className="canvas-frame canvas-pair">
            <div>
              <canvas ref={left} role="img" aria-label={`${s.light}, ${s.heavy}`} />
            </div>
            <div>
              <canvas ref={right} role="img" aria-label={s.dist} />
            </div>
          </div>
          <div className="key">
            <span className="blue">{s.light}</span>
            <span className="red">{s.heavy}</span>
            <span>{s.keyCurve}</span>
          </div>
        </div>
        <div className="controls">
          <Slider label={s.n} value={n} min={40} max={300} step={20} onChange={setN} />
          <Slider label={s.ratio} value={ratio} min={1} max={10} step={0.5} onChange={setRatio} format={(v) => `${v}×`} />
          <Slider label={s.T} value={T} min={0.3} max={3} step={0.1} onChange={setT} format={(v) => v.toFixed(1)} />
          <div className="btn-row" style={{ marginTop: '0.8rem', flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => setRunning((r) => !r)}>
              {running ? t.pause : t.play}
            </button>
            <button className="btn ghost" onClick={restart}>
              {s.restart}
            </button>
          </div>
          <table className="readout">
            <thead>
              <tr>
                <th></th>
                <th>{s.light}</th>
                <th>{s.heavy}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>{s.mean}</th>
                <td>{shown.light.toFixed(2)}</td>
                <td>{shown.heavy.toFixed(2)}</td>
              </tr>
              <tr>
                <th>{s.ideal}</th>
                <td colSpan={2}>{Number.isNaN(shown.ideal) ? '—' : shown.ideal.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}
