import { useRef, useState, type PointerEvent } from 'react';
import { useLang, type Lang } from '../lib/i18n';
import { Check, Slider } from '../components/Control';
import { arrow, fit, fmt, ink, useFrame } from './canvas';
import { missingOrders, slitEnvelope, slitIntensity, slitPhase } from './physics';

const SCREEN = 2; // m, slits to screen
const HALF = 40; // mm of screen shown on each side
const PAD = 14;

const L: Record<Lang, Record<string, string>> = {
  en: {
    N: 'Number of slits N',
    d: 'Slit spacing d',
    a: 'Slit width a',
    lambda: 'Wavelength λ',
    probe: 'Point on the screen y',
    env: 'Show the single-slit envelope',
    screen: 'screen, 2 m away',
    phasors: 'phasors at y',
    spacing: 'Fringe spacing λL/d',
    zero: 'First zero of one slit λL/a',
    missing: 'Missing orders',
    none: 'none',
    here: 'I / I₀ at y',
    keyI: 'intensity',
    keyEnv: 'one slit alone',
    keySum: 'sum of the phasors',
    caption:
      'Light passes N equal slits and falls on a screen. Each slit sends one phasor to the point y; neighbours are turned by δ = 2πd sin θ/λ. Drag on the screen and watch the chain: straight at a maximum, closed into a polygon at a zero. More slits make the maxima narrower but do not move them. The width of a slit sets the dashed envelope, and an order that falls on its zero is missing.',
  },
  mn: {
    N: 'Ангархайн тоо N',
    d: 'Ангархай хоорондын зай d',
    a: 'Ангархайн өргөн a',
    lambda: 'Долгионы урт λ',
    probe: 'Дэлгэц дээрх цэг y',
    env: 'Нэг ангархайн бүрхүүлийг харуулах',
    screen: 'дэлгэц, 2 м зайд',
    phasors: 'y цэг дэх фазорууд',
    spacing: 'Зурвасын зай λL/d',
    zero: 'Нэг ангархайн эхний тэг λL/a',
    missing: 'Алга болсон эрэмбэ',
    none: 'байхгүй',
    here: 'y цэг дэх I / I₀',
    keyI: 'эрчим',
    keyEnv: 'ганц ангархай',
    keySum: 'фазоруудын нийлбэр',
    caption:
      'Гэрэл N ижил ангархайгаар нэвтэрч дэлгэц дээр тусна. Ангархай бүр y цэгт нэг фазор илгээх ба хөрш фазорууд δ = 2πd sin θ/λ өнцгөөр эргэсэн байна. Дэлгэц дээр чирээд гинжийг ажигла: максимумд шулуун, тэгд битүү олон өнцөгт болно. Ангархай олон байх тусам максимумууд нарийсах боловч байраа өөрчлөхгүй. Ангархайн өргөн тасархай бүрхүүлийг тодорхойлох ба түүний тэг дээр таарсан эрэмбэ алга болно.',
  },
};

/** Approximate colour of a wavelength in nm, scaled by brightness 0…1. */
function colour(nm: number, k: number) {
  let r = 0,
    g = 0,
    b = 0;
  if (nm < 440) [r, b] = [(440 - nm) / 60, 1];
  else if (nm < 490) [g, b] = [(nm - 440) / 50, 1];
  else if (nm < 510) [g, b] = [1, (510 - nm) / 20];
  else if (nm < 580) [r, g] = [(nm - 510) / 70, 1];
  else if (nm < 645) [r, g] = [1, (645 - nm) / 65];
  else r = 1;
  const c = (x: number) => Math.round(255 * k * x);
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

export default function InterferenceSim() {
  const { lang } = useLang();
  const s = L[lang];
  const [N, setN] = useState(2);
  const [d, setD] = useState(100); // µm
  const [a, setA] = useState(25); // µm
  const [nm, setNm] = useState(633);
  const [y, setY] = useState(8); // mm
  const [showEnv, setShowEnv] = useState(true);
  const left = useRef<HTMLCanvasElement>(null);
  const right = useRef<HTMLCanvasElement>(null);

  const slits = { N, d: d * 1e-6, a: Math.min(a, d) * 1e-6, lambda: nm * 1e-9 };
  const sinAt = (mm: number) => Math.sin(Math.atan((mm * 1e-3) / SCREEN));
  const sin = sinAt(y);
  const delta = slitPhase(slits, sin);
  const here = slitIntensity(slits, sin);
  const spacing = ((slits.lambda * SCREEN) / slits.d) * 1e3;
  const zero = ((slits.lambda * SCREEN) / slits.a) * 1e3;
  const missing = N > 1 ? missingOrders(slits, 20).slice(0, 3) : [];

  const drag = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.buttons) return;
    const box = e.currentTarget.getBoundingClientRect();
    const mm = ((e.clientX - box.left - PAD) / (box.width - 2 * PAD)) * 2 * HALF - HALF;
    setY(Math.round(Math.max(-HALF, Math.min(HALF, mm)) * 10) / 10);
  };

  useFrame(() => {
    const C = ink();
    if (left.current) {
      const { ctx, w, h } = fit(left.current, 0.9);
      const X = (mm: number) => PAD + ((mm + HALF) / (2 * HALF)) * (w - 2 * PAD);
      ctx.font = C.sans;
      ctx.fillStyle = C.ink2;
      ctx.fillText(s.screen, PAD, 18);

      // the screen itself, as the eye would see it
      const top = 28,
        strip = h * 0.2;
      for (let px = Math.ceil(X(-HALF)); px < X(HALF); px++) {
        const mm = ((px - PAD) / (w - 2 * PAD)) * 2 * HALF - HALF;
        ctx.fillStyle = colour(nm, Math.pow(slitIntensity(slits, sinAt(mm)), 0.6)); // the eye is not linear
        ctx.fillRect(px, top, 1.5, strip);
      }

      // I(y)
      const base = h - 28,
        high = base - (top + strip + 22);
      const curve = (f: (sin: number) => number) => {
        ctx.beginPath();
        for (let i = 0; i <= 800; i++) {
          const mm = -HALF + (i / 800) * 2 * HALF;
          const Y = base - f(sinAt(mm)) * high;
          i ? ctx.lineTo(X(mm), Y) : ctx.moveTo(X(mm), Y);
        }
        ctx.stroke();
      };
      ctx.strokeStyle = C.rule;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(PAD, base);
      ctx.lineTo(w - PAD, base);
      ctx.stroke();
      ctx.font = C.mono;
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'center';
      for (let mm = -30; mm <= 30; mm += 15) {
        ctx.beginPath();
        ctx.moveTo(X(mm), base);
        ctx.lineTo(X(mm), base + 4);
        ctx.stroke();
        ctx.fillText(mm === 30 ? '30 mm' : String(mm).replace('-', '−'), X(mm), base + 17);
      }
      ctx.textAlign = 'left';
      if (showEnv && N > 1) {
        ctx.strokeStyle = C.blue;
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.3;
        curve((sn) => slitEnvelope(slits, sn));
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.6;
      curve((sn) => slitIntensity(slits, sn));

      // the chosen point
      ctx.strokeStyle = C.red;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(X(y), top + strip + 4);
      ctx.lineTo(X(y), base);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = C.red;
      ctx.beginPath();
      ctx.arc(X(y), base - here * high, 4, 0, 2 * Math.PI);
      ctx.fill();
    }

    if (right.current) {
      const { ctx, w, h } = fit(right.current, 0.9);
      ctx.font = C.sans;
      ctx.fillStyle = C.ink2;
      ctx.fillText(s.phasors, PAD, 18);
      if (N > 1) {
        const turn = ((((delta * 180) / Math.PI) % 360) + 540) % 360 - 180;
        ctx.font = C.mono;
        ctx.fillStyle = C.muted;
        ctx.fillText(`δ = ${String(Math.round(turn) || 0).replace('-', '−')}°`, PAD, 36);
      }
      const len = ((w - 2 * PAD) * 0.86 * Math.sqrt(slitEnvelope(slits, sin))) / N;
      const pts: [number, number][] = [[0, 0]];
      for (let i = 0; i < N; i++) {
        const [px, py] = pts[i];
        pts.push([px + len * Math.cos(i * delta), py - len * Math.sin(i * delta)]);
      }
      const xs = pts.map((p) => p[0]),
        ys = pts.map((p) => p[1]);
      const ox = w / 2 - (Math.min(...xs) + Math.max(...xs)) / 2;
      const oy = h / 2 + 14 - (Math.min(...ys) + Math.max(...ys)) / 2;
      const at = (i: number): [number, number] => [pts[i][0] + ox, pts[i][1] + oy];
      const head = Math.min(7, len * 0.4);
      for (let i = 0; i < N; i++) arrow(ctx, ...at(i), ...at(i + 1), C.ink, head);
      const [x1, y1] = at(0),
        [x2, y2] = at(N);
      if (Math.hypot(x2 - x1, y2 - y1) > 3) {
        ctx.globalAlpha = 0.85;
        arrow(ctx, x1, y1 + 5, x2, y2 + 5, C.red, 8);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = C.red;
        ctx.beginPath();
        ctx.arc(x1, y1, 3.5, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  });

  return (
    <figure className="figure">
      <div className="figure-grid">
        <div>
          <div className="canvas-frame canvas-pair">
            <div>
              <canvas ref={left} role="img" aria-label={`${s.screen}: ${s.keyI}`} onPointerDown={drag} onPointerMove={drag} style={{ cursor: 'ew-resize' }} />
            </div>
            <div>
              <canvas ref={right} role="img" aria-label={s.phasors} />
            </div>
          </div>
          <div className="key">
            <span>{s.keyI}</span>
            {showEnv && N > 1 && <span className="dashed blue">{s.keyEnv}</span>}
            <span className="red">{s.keySum}</span>
          </div>
        </div>
        <div className="controls">
          <Slider label={s.N} value={N} min={1} max={8} step={1} onChange={setN} />
          <Slider label={s.d} value={d} min={50} max={300} step={5} onChange={setD} format={(v) => `${v} µm`} />
          <Slider label={s.a} value={Math.min(a, d)} min={5} max={100} step={5} onChange={setA} format={(v) => `${v} µm`} />
          <Slider label={s.lambda} value={nm} min={400} max={700} step={1} onChange={setNm} format={(v) => `${v} nm`} />
          <Slider label={s.probe} value={y} min={-HALF} max={HALF} step={0.1} onChange={setY} format={(v) => `${v.toFixed(1)} mm`} />
          <Check label={s.env} checked={showEnv} onChange={setShowEnv} />
          <table className="readout">
            <tbody>
              <tr>
                <th>{s.spacing}</th>
                <td>{N > 1 ? `${fmt(spacing)} mm` : '—'}</td>
              </tr>
              <tr>
                <th>{s.zero}</th>
                <td>{fmt(zero)} mm</td>
              </tr>
              <tr>
                <th>{s.missing}</th>
                <td>{missing.length ? missing.map((m) => '±' + m).join(', ') + '…' : N > 1 ? s.none : '—'}</td>
              </tr>
              <tr>
                <th>{s.here}</th>
                <td>{here.toFixed(3)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}
