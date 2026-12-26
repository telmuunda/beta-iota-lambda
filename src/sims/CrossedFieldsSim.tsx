import { useEffect, useRef, useState } from 'react';
import { useLang, type Lang } from '../lib/i18n';
import { Check, Slider } from '../components/Control';
import { arrow, autoplay, fit, fmt, ink, niceStep, useFrame } from './canvas';
import { crossedFields, crossedFieldsSummary } from './physics';

const QM = 1.602e-19 / 1.673e-27; // proton
const TURNS = 3;
const SLOW = 2.2e-6; // seconds of motion shown per second of watching

const L: Record<Lang, Record<string, string>> = {
  en: {
    E: 'Electric field E (up)',
    B: 'Magnetic field B (towards you)',
    v0: 'Launch speed v₀ →',
    moving: 'Ride along with the drift',
    parts: 'Split the velocity',
    drift: 'Drift speed E/B',
    radius: 'Radius of the circle',
    period: 'Period 2πm/qB',
    vmax: 'Greatest speed',
    keyPath: 'path of the proton',
    keyU: 'drift u = E/B',
    keyC: 'circular part',
    keyV: 'velocity',
    rest: 'From rest',
    straight: 'Straight line',
    caption:
      'A proton in an electric field (up) and a magnetic field (out of the page). It does not fly along E: it drifts sideways at u = E/B while circling. Tick “Ride along” to move with the drift; there the electric force is gone and only a circle is left. Launched at exactly v₀ = E/B the proton goes straight, which is how a velocity selector works.',
  },
  mn: {
    E: 'Цахилгаан орон E (дээш)',
    B: 'Соронзон орон B (тан руу)',
    v0: 'Анхны хурд v₀ →',
    moving: 'Дрейфтэй хамт хөдлөх',
    parts: 'Хурдыг задлах',
    drift: 'Дрейфийн хурд E/B',
    radius: 'Тойргийн радиус',
    period: 'Үе 2πm/qB',
    vmax: 'Хамгийн их хурд',
    keyPath: 'протоны зам',
    keyU: 'дрейф u = E/B',
    keyC: 'тойрог хөдөлгөөн',
    keyV: 'хурд',
    rest: 'Тайван байдлаас',
    straight: 'Шулуун зам',
    caption:
      'Цахилгаан орон (дээш) ба соронзон орон (хуудаснаас гадагш) дахь протон. Тэр E-ийн дагуу нисэхгүй: тойрохын зэрэгцээ u = E/B хурдтай хажуу тийш зөөгдөнө (дрейф). «Дрейфтэй хамт хөдлөх»-ийг сонговол цахилгаан хүч алга болж, зөвхөн тойрог үлдэнэ. Яг v₀ = E/B хурдтай хөөргөвөл протон шулуун явна; хурд ялгагч ийм зарчмаар ажилладаг.',
  },
};

export default function CrossedFieldsSim() {
  const { lang, t: T } = useLang();
  const s = L[lang];
  const [E, setE] = useState(1); // kV/m
  const [B, setB] = useState(10); // mT
  const [v0, setV0] = useState(0); // 10⁵ m/s
  const [moving, setMoving] = useState(false);
  const [parts, setParts] = useState(true);
  const [running, setRunning] = useState(autoplay);
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);

  const field = { E: E * 1e3, B: B * 1e-3, qm: QM, v0: v0 * 1e5 };
  const { drift, period, radius, vmax } = crossedFieldsSummary(field);
  useEffect(() => {
    time.current = 0;
  }, [E, B, v0]);

  useFrame((dt) => {
    const c = canvas.current;
    if (!c) return;
    const total = TURNS * period;
    if (running) time.current = (time.current + dt * SLOW) % (total * 1.08); // a short pause at the end
    const now = Math.min(time.current, total);
    const { ctx, w, h } = fit(c, 0.56);
    const C = ink();

    const shift = moving ? drift : 0;
    const pos = (t: number) => {
      const p = crossedFields(field, t);
      return [p.x - shift * t, p.y] as const;
    };
    const n = 360;
    const pts = Array.from({ length: n + 1 }, (_, i) => pos((i / n) * total));
    const xs = pts.map((p) => p[0]),
      ys = pts.map((p) => p[1]);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const pad = 62;
    const sc = Math.min((w - 2 * pad) / Math.max(x1 - x0, 0.02), (h - 2 * pad) / Math.max(y1 - y0, 0.02));
    const X = (x: number) => w / 2 + (x - (x0 + x1) / 2) * sc;
    const Y = (y: number) => h / 2 - (y - (y0 + y1) / 2) * sc;

    // B out of the page: dots in circles; E: arrows at the left edge (gone in the drifting frame)
    ctx.strokeStyle = C.rule;
    ctx.fillStyle = C.rule;
    ctx.lineWidth = 1;
    for (let gx = 70; gx < w - 10; gx += 58)
      for (let gy = 26; gy < h - 10; gy += 58) {
        ctx.beginPath();
        ctx.arc(gx, gy, 4.5, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(gx, gy, 1.2, 0, 2 * Math.PI);
        ctx.fill();
      }
    ctx.font = C.sans;
    ctx.fillStyle = C.muted;
    ctx.fillText('B', 80, 22);
    if (E > 0 && !moving) {
      const tall = 18 + 26 * (E / 2);
      for (let gy = h - 24; gy > 60; gy -= 70) arrow(ctx, 20, gy, 20, gy - tall, C.muted, 6);
      ctx.fillStyle = C.muted;
      ctx.fillText('E', 28, h - 30);
    }

    // the whole path faintly, the part travelled in ink
    const line = (upto: number) => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => {
        if (i > upto) return;
        i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y));
      });
      ctx.stroke();
    };
    ctx.strokeStyle = C.muted;
    ctx.setLineDash([1.5, 4]);
    ctx.lineWidth = 1.2;
    line(n);
    ctx.setLineDash([]);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 1.8;
    line((now / total) * n);

    const p = crossedFields(field, now);
    const [px, py] = pos(now);
    const bx = X(px),
      by = Y(py);
    const k = 74 / Math.max(vmax, 1);
    const tip = (vx: number, vy: number, color: string, fx = bx, fy = by) => {
      if (Math.hypot(vx, vy) * k > 4) arrow(ctx, fx, fy, fx + vx * k, fy - vy * k, color);
    };
    if (parts && !moving) {
      tip(drift, 0, C.blue);
      tip(p.vx - drift, p.vy, C.red, bx + drift * k, by);
    }
    tip(p.vx - shift, p.vy, C.ink);
    ctx.beginPath();
    ctx.arc(bx, by, 6, 0, 2 * Math.PI);
    ctx.fillStyle = C.paper;
    ctx.fill();
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 3, by);
    ctx.lineTo(bx + 3, by);
    ctx.moveTo(bx, by - 3);
    ctx.lineTo(bx, by + 3);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // scale bar
    const step = niceStep(w / sc, 6);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(w - 16 - step * sc, h - 14);
    ctx.lineTo(w - 16, h - 14);
    ctx.stroke();
    ctx.font = C.mono;
    ctx.fillStyle = C.ink2;
    ctx.textAlign = 'right';
    ctx.fillText(`${fmt(step * 100)} cm`, w - 16, h - 20);
    ctx.textAlign = 'left';
  });

  const kms = (v: number) => `${fmt(v / 1e3)} km/s`;
  return (
    <figure className="figure">
      <div className="figure-grid">
        <div>
          <div className="canvas-frame">
            <canvas ref={canvas} role="img" aria-label={s.keyPath} />
          </div>
          <div className="key">
            <span>{s.keyV}</span>
            {parts && !moving && <span className="blue">{s.keyU}</span>}
            {parts && !moving && <span className="red">{s.keyC}</span>}
            <span className="dotted">{s.keyPath}</span>
          </div>
        </div>
        <div className="controls">
          <Slider label={s.E} value={E} min={0} max={2} step={0.05} onChange={setE} format={(v) => `${v.toFixed(2)} kV/m`} />
          <Slider label={s.B} value={B} min={5} max={20} step={0.5} onChange={setB} format={(v) => `${v.toFixed(1)} mT`} />
          <Slider label={s.v0} value={v0} min={-1} max={4} step={0.05} onChange={setV0} format={(v) => `${Math.round(v * 100)} km/s`} />
          <Check label={s.moving} checked={moving} onChange={setMoving} />
          <Check label={s.parts} checked={parts} onChange={setParts} />
          <div className="btn-row" style={{ marginTop: '0.8rem', flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => setRunning((r) => !r)}>
              {running ? T.pause : T.play}
            </button>
            <button className="btn ghost" onClick={() => setV0(0)}>
              {s.rest}
            </button>
            <button className="btn ghost" onClick={() => setV0(drift / 1e5)}>
              {s.straight}
            </button>
          </div>
          <table className="readout">
            <tbody>
              <tr>
                <th>{s.drift}</th>
                <td>{kms(drift)}</td>
              </tr>
              <tr>
                <th>{s.radius}</th>
                <td>{fmt(radius * 100)} cm</td>
              </tr>
              <tr>
                <th>{s.period}</th>
                <td>{fmt(period * 1e6)} µs</td>
              </tr>
              <tr>
                <th>{s.vmax}</th>
                <td>{kms(vmax)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}
