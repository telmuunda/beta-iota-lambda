import { useState } from 'react';
import { problems, notes, useProblemText, type Problem } from '../lib/content';
import { TOPICS, pick, topicNames, useLang, type Topic } from '../lib/i18n';
import { href } from '../lib/router';
import { parseNumber } from '../lib/number';
import { useTitle } from '../lib/title';
import { useSolved } from '../lib/progress';
import { Difficulty, Loading, Prose } from '../components/Prose';
import { Byline } from '../components/Byline';
import { Check } from '../components/Control';
import { simById } from '../sims';
import NotFound from './NotFound';

interface Filter {
  topic: Topic | 'all';
  level: number; // 0 = any
  unsolved: boolean;
}
// survives opening a problem and coming back
let lastFilter: Filter = { topic: 'all', level: 0, unsolved: false };

export function ProblemIndex() {
  const { lang, t } = useLang();
  const { solved } = useSolved();
  const [filter, setFilter] = useState(lastFilter);
  const change = (f: Partial<Filter>) => setFilter((lastFilter = { ...filter, ...f }));
  const { topic, level, unsolved } = filter;
  const used = TOPICS.filter((tp) => problems.some((p) => p.topic === tp));
  const done = problems.filter((p) => solved.includes(p.id)).length;
  const shown = problems.filter(
    (p) => (topic === 'all' || p.topic === topic) && (!level || p.difficulty === level) && !(unsolved && solved.includes(p.id)),
  );
  useTitle(t.problems);

  return (
    <>
      <p className="kicker">{t.problems}</p>
      <h1>{t.problems}</h1>
      <p className="lede">{t.problemsIntro}</p>
      <div className="filters" role="group" aria-label={t.topic}>
        <button aria-pressed={topic === 'all'} onClick={() => change({ topic: 'all' })}>
          {t.all} <span className="muted">{problems.length}</span>
        </button>
        {used.map((tp) => (
          <button key={tp} aria-pressed={topic === tp} onClick={() => change({ topic: tp })}>
            {topicNames[lang][tp]} <span className="muted">{problems.filter((p) => p.topic === tp).length}</span>
          </button>
        ))}
      </div>
      <div className="filters" role="group" aria-label={t.difficulty}>
        {[0, 1, 2, 3].map((l) => (
          <button key={l} aria-pressed={level === l} onClick={() => change({ level: l })}>
            {l ? (
              <>
                <Difficulty level={l} /> {t.level[l]}
              </>
            ) : (
              t.anyLevel
            )}
          </button>
        ))}
        {done > 0 && (
          <Check
            label={
              <>
                {t.hideSolved} <span className="muted">{`${done}/${problems.length}`}</span>
              </>
            }
            checked={unsolved}
            onChange={(v) => change({ unsolved: v })}
          />
        )}
      </div>
      <table className="ptable">
        <thead>
          <tr>
            <th>№</th>
            <th>{t.problemHead}</th>
            <th className="ptopic">{t.topic}</th>
            <th>{t.difficulty}</th>
            <th aria-label={t.solved}></th>
          </tr>
        </thead>
        <tbody>
          {shown.map((p) => (
            <tr key={p.id}>
              <td className="num">{p.number}</td>
              <td className="ptitle">
                <a href={href('problems', p.id)}>{pick(p.title, lang)}</a>
              </td>
              <td className="ptopic">{topicNames[lang][p.topic]}</td>
              <td>
                <Difficulty level={p.difficulty} label={t.level[p.difficulty]} />
              </td>
              <td className="done">{solved.includes(p.id) ? '✓ ' + t.solved : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length === 0 && <p className="muted sans">{t.noMatch}</p>}
    </>
  );
}

function AnswerBox({ p }: { p: Problem }) {
  const { t } = useLang();
  const { solved, markSolved } = useSolved();
  const [value, setValue] = useState('');
  const [verdict, setVerdict] = useState<'ok' | 'near' | 'no' | 'nan' | null>(solved.includes(p.id) ? 'ok' : null);
  if (p.answer === undefined) return null;

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const xs = parseNumber(value);
    if (!xs.length) return setVerdict('nan');
    const err = Math.min(...xs.map((x) => Math.abs(x - p.answer!))) / Math.abs(p.answer!);
    if (err <= p.tolerance) {
      setVerdict('ok');
      markSolved(p.id);
    } else setVerdict(err <= p.tolerance * 4 ? 'near' : 'no');
  };
  const msg = { ok: t.correct, near: t.close, no: t.wrong, nan: t.notNumber };

  return (
    <form className="answer-box" onSubmit={check}>
      <label htmlFor="ans">
        {t.yourAnswer}
        {p.unit && (
          <>
            {' '}
            ({t.expected} <span className="mono">{p.unit}</span>)
          </>
        )}
      </label>
      <div className="answer-row">
        <input id="ans" inputMode="decimal" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)} placeholder="0.00" />
        {p.unit && <span className="unit">{p.unit}</span>}
        <button className="btn" type="submit">
          {t.check}
        </button>
      </div>
      {verdict && (
        <p className={'verdict ' + (verdict === 'nan' ? 'no' : verdict)} role="status">
          {msg[verdict]}
        </p>
      )}
    </form>
  );
}

export function ProblemPage({ id }: { id: string }) {
  const { lang, t } = useLang();
  const idx = problems.findIndex((x) => x.id === id);
  const p = problems[idx];
  const text = useProblemText(id, lang);
  useTitle(p && `№${p.number} ${pick(p.title, lang)}`);
  if (!p) return <NotFound />;
  const sim = simById(p.sim);
  const linked = notes.filter((n) => p.notes.includes(n.id));
  const prev = problems[idx - 1],
    next = problems[idx + 1];

  return (
    <article>
      <a className="backlink" href={href('problems')}>
        ← {t.problems}
      </a>
      <p className="kicker">
        {t.problem} №{p.number}
      </p>
      <h1>{pick(p.title, lang)}</h1>
      <div className="problem-head">
        <span>{topicNames[lang][p.topic]}</span>
        <span>
          {t.difficulty} <Difficulty level={p.difficulty} /> <span className="muted">{t.level[p.difficulty]}</span>
        </span>
        {p.source && (
          <span>
            {t.source}: {p.source}
          </span>
        )}
        {p.authors.length > 0 && <Byline authors={p.authors} />}
      </div>
      <div className="statement">{text ? <Prose html={text.statement} /> : <Loading />}</div>
      <AnswerBox key={p.id} p={p} />
      {text?.hint && (
        <details className="fold">
          <summary>{t.showHint}</summary>
          <Prose html={text.hint} />
        </details>
      )}
      {text?.solution && (
        <details className="fold">
          <summary>{t.showSolution}</summary>
          <Prose html={text.solution} />
        </details>
      )}
      {(sim || linked.length > 0) && (
        <ul className="see-also">
          <li>{t.seeAlso}:</li>
          {linked.map((n) => (
            <li key={n.id}>
              <a href={href('notes', n.id)}>{pick(n.title, lang)}</a>
            </li>
          ))}
          {sim && (
            <li>
              <a href={href('lab', sim.id)}>{sim.title[lang]}</a>
            </li>
          )}
        </ul>
      )}
      <hr className="rule" />
      <nav className="sans" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
        {prev ? <a href={href('problems', prev.id)}>← №{prev.number}</a> : <span />}
        {next ? <a href={href('problems', next.id)}>№{next.number} →</a> : <span />}
      </nav>
    </article>
  );
}
