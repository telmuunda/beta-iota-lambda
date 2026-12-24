import { Suspense } from 'react';
import { notes, problems } from '../lib/content';
import { pick, topicNames, useLang } from '../lib/i18n';
import { href } from '../lib/router';
import { useTitle } from '../lib/title';
import { sims, simById } from '../sims';
import NotFound from './NotFound';

export function LabIndex() {
  const { lang, t } = useLang();
  useTitle(t.lab);
  return (
    <>
      <p className="kicker">{t.lab}</p>
      <h1>{t.lab}</h1>
      <p className="lede">{t.labIntro}</p>
      <ul className="notes-index">
        {sims.map((s, i) => (
          <li key={s.id}>
            <span className="topic">
              {t.fig} {i + 1} · {topicNames[lang][s.topic]}
            </span>
            <div>
              <a href={href('lab', s.id)}>{s.title[lang]}</a>
              <p>{s.blurb[lang]}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function LabPage({ id }: { id: string }) {
  const { lang, t } = useLang();
  const idx = sims.findIndex((s) => s.id === id);
  const sim = simById(id);
  useTitle(sim?.title[lang]);
  if (!sim) return <NotFound />;
  const linkedNotes = notes.filter((n) => n.sim === id);
  const linkedProblems = problems.filter((p) => p.sim === id);
  const { Component } = sim;
  return (
    <>
      <a className="backlink" href={href('lab')}>
        ← {t.lab}
      </a>
      <p className="kicker">
        {t.fig} {idx + 1} · {topicNames[lang][sim.topic]}
      </p>
      <h1>{sim.title[lang]}</h1>
      <p className="lede">{sim.blurb[lang]}</p>
      <Suspense fallback={<p className="muted">…</p>}>
        <Component />
      </Suspense>
      {linkedNotes.length + linkedProblems.length > 0 && (
        <ul className="see-also">
          <li>{t.seeAlso}:</li>
          {linkedNotes.map((n) => (
            <li key={n.id}>
              <a href={href('notes', n.id)}>{pick(n.title, lang)}</a>
            </li>
          ))}
          {linkedProblems.map((p) => (
            <li key={p.id}>
              <span className="mono muted">№{p.number}</span> <a href={href('problems', p.id)}>{pick(p.title, lang)}</a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
