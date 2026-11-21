import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { DISCLAIMER_EN, DISCLAIMER_KO, KOREA_DESK } from "@/lib/content";
import { AS_OF_LABEL, QUESTIONS, GRADES, STRUCTURES, STRUCTURE_TABLE, COSTS, STORAGE_KEY, PRIVACY_URL } from "./data";
import { COPY } from "./copy";
import { buildCalendlyUrl, buildChecklist, buildRiskCards, evaluate, isCalendlyReady, isComplete, signalOf, track, type Evaluation } from "./logic";
import type { Answers, CompleteAnswers, OptionId, Qid, StructureKey } from "./types";

type Screen = "intro" | Qid | "result";
type Saved = {
  answers: Answers; screen: Screen; consentMarketing: boolean;
  leadId: string; startedAt: number; checked: string[];
};
const INITIAL: Saved = { answers: {}, screen: "intro", consentMarketing: false, leadId: "", startedAt: 0, checked: [] };

function restore(raw: string | null): Saved | undefined {
  if (!raw) return;
  const value: unknown = JSON.parse(raw);
  if (!value || typeof value !== "object") return;
  const v = value as Record<string, unknown>;
  const answers: Answers = {};
  if (v['answers'] && typeof v['answers'] === "object") {
    const source = v['answers'] as Record<string, unknown>;
    for (const q of QUESTIONS) {
      const option = q.options.find(o => o.id === source[q.id]);
      if (option) answers[q.id] = option.id;
    }
  }
  const screen = v['screen'];
  const index = QUESTIONS.findIndex(q => q.id === screen);
  const validQuestion = index >= 0 && QUESTIONS.slice(0, index).every(q => answers[q.id]);
  const safeScreen: Screen = screen === "result" && isComplete(answers) ? "result"
    : validQuestion ? QUESTIONS[index]?.id ?? "intro" : "intro";
  return {
    answers, screen: safeScreen,
    consentMarketing: v['consentMarketing'] === true,
    leadId: typeof v['leadId'] === "string" && /^[\da-f-]{36}$/i.test(v['leadId']) ? v['leadId'] : "",
    startedAt: typeof v['startedAt'] === "number" && Number.isFinite(v['startedAt']) ? v['startedAt'] : 0,
    checked: Array.isArray(v['checked']) ? v['checked'].filter((x): x is string => typeof x === "string") : [],
  };
}

function payload(e: Evaluation) {
  return { score: e.score, grade: e.grade, flags: e.flags.map(f => f.code), structure: e.structure.key };
}

function Booking({ e, answers, leadId }: { e: Evaluation; answers: CompleteAnswers; leadId: string }) {
  const [pending, setPending] = useState(false);
  function book() {
    track("cta_click", payload(e));
    if (!isCalendlyReady()) { setPending(true); return; }
    window.open(buildCalendlyUrl(e, answers, leadId), "_blank", "noopener,noreferrer");
    track("booking_open");
  }
  return <section className="entry-booking no-print">
    {COPY.bookingLines.map(line => <p key={line}>{line}</p>)}
    <Button className="entry-primary mt-5" onClick={book}>{COPY.booking} — {GRADES[e.grade].cta}<span aria-hidden="true">↗</span></Button>
    <p className="mt-3 text-muted-foreground">{COPY.bookingNote}</p>
    <div role="status" aria-live="polite">{pending && <>
      <p className="mt-4 font-medium">{COPY.bookingPending}</p>
      <p className="mt-2 text-muted-foreground">{COPY.pendingClarifier}</p>
      <Button variant="link" className="entry-link" onClick={() => { track("pdf_save"); window.print(); }}>{COPY.pdf}</Button>
      <p className="text-muted-foreground">{COPY.pdfHint}</p>
      <a className="entry-link inline-flex" href={KOREA_DESK} target="_blank" rel="noopener noreferrer">Brabners Korea Desk ↗</a>
    </>}</div>
  </section>;
}

const STRUCTURE_KEYS: StructureKey[] = ["ltd", "branch", "none"];
function StructureComparison({ recommended }: { recommended: StructureKey }) {
  return <>
    <table className="entry-table entry-desktop-table">
      <caption className="sr-only">{COPY.comparison}</caption>
      <thead><tr><th scope="col">{COPY.costHeads[0]}</th>{STRUCTURE_KEYS.map(key => <th key={key} scope="col" className={key === recommended ? "entry-recommended" : ""}>{STRUCTURES[key].name}{key === recommended && <small className="block mt-2">{COPY.favourable}</small>}</th>)}</tr></thead>
      <tbody>{STRUCTURE_TABLE.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{STRUCTURE_KEYS.map(key => <td key={key} className={key === recommended ? "entry-recommended" : ""}>{row[key]}</td>)}</tr>)}</tbody>
    </table>
    <div className="entry-mobile-table">{STRUCTURE_KEYS.map(key => <section key={key} className={`entry-structure ${key === recommended ? "entry-recommended" : ""}`}>
      <h3 className="font-bold">{STRUCTURES[key].name}</h3>{key === recommended && <p className="font-medium mt-2">{COPY.favourable}</p>}
      <dl>{STRUCTURE_TABLE.map(row => <div key={row.label} className="mt-4"><dt className="font-medium">{row.label}</dt><dd className="mt-2 text-muted-foreground">{row[key]}</dd></div>)}</dl>
    </section>)}</div>
  </>;
}

export default function UkEntryCheckPage() {
  const [state, setState] = useState<Saved>(INITIAL);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [channel, setChannel] = useState("");
  const [privacyPending, setPrivacyPending] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const questionStarted = useRef(0);
  const { answers, screen } = state;
  const questionIndex = QUESTIONS.findIndex(q => q.id === screen);
  const question = QUESTIONS[questionIndex];
  const complete = isComplete(answers);
  const e = complete ? evaluate(answers) : undefined;

  useEffect(() => {
    let saved: Saved | undefined;
    try { saved = restore(localStorage.getItem(STORAGE_KEY)); } catch { /* Invalid or inaccessible storage starts a fresh session. */ }
    const restored = saved ?? { ...INITIAL };
    setState({ ...restored, leadId: restored.leadId || crypto.randomUUID() });
    setChannel(new URLSearchParams(window.location.search).get("src") ?? "");
    setReady(true);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch { setStorageError(true); }
  }, [state, ready]);

  useEffect(() => {
    if (!ready) return;
    questionStarted.current = Date.now();
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (screen === "intro") track("intro_view");
    if (screen === "result") {
      if (!isComplete(answers)) { setState(s => ({ ...s, screen: "intro" })); return; }
      track("report_view", payload(evaluate(answers)));
    }
    // Events fire on screen transitions, not consent/checklist changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, ready]);

  function reset() {
    if (timer.current) clearTimeout(timer.current);
    setTransitioning(false);
    try { localStorage.removeItem(STORAGE_KEY); } catch { setStorageError(true); }
    setState({ ...INITIAL, leadId: crypto.randomUUID() });
  }
  function start() {
    track("quiz_start");
    setState(s => ({ ...s, screen: "q1", startedAt: Date.now() }));
  }
  function choose(q: Qid, option: OptionId) {
    if (transitioning) return;
    const nextAnswers = { ...answers, [q]: option };
    track("q_answer", { q, option, elapsedMs: Date.now() - questionStarted.current });
    setState(s => ({ ...s, answers: nextAnswers }));
    setTransitioning(true);
    timer.current = setTimeout(() => {
      const next = QUESTIONS[questionIndex + 1];
      if (!next && isComplete(nextAnswers)) track("quiz_complete", payload(evaluate(nextAnswers)));
      setState(s => ({ ...s, screen: next?.id ?? (isComplete(nextAnswers) ? "result" : "intro") }));
      setTransitioning(false);
    }, 250);
  }
  function back() {
    if (timer.current) clearTimeout(timer.current);
    setTransitioning(false);
    setState(s => ({ ...s, screen: QUESTIONS[questionIndex - 1]?.id ?? "intro" }));
  }
  const cards = e ? buildRiskCards(e.flags) : [];
  const checklist = e && complete ? buildChecklist(answers, e.structure.key) : [];

  return <div className={`uk-entry-check ${screen === "result" ? "entry-report" : ""}`}>
    <div className="entry-wrap">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{screen === "intro" ? COPY.title : screen === "result" ? COPY.result : `${questionIndex + 1} / 5 · ${question?.title ?? ""}`}</div>
      {storageError && <p role="status" className="no-print mb-6 text-muted-foreground">{COPY.storageUnavailable}</p>}
      {screen === "intro" && <>
        <h1 ref={heading} tabIndex={-1} className="entry-h1">{COPY.channels[channel] ?? COPY.h1}</h1>
        <p className="mt-6 text-muted-foreground">{COPY.sub}</p>
        <Button className="entry-primary mt-8" onClick={start}>{COPY.start}<span aria-hidden="true">→</span></Button>
        <p className="mt-3 text-muted-foreground">{COPY.free}</p>
        <dl className="entry-trust">{COPY.trust.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <p className="text-muted-foreground">{COPY.introDisclaimer}</p>
      </>}
      {question && <>
        <div className="no-print mb-10">
          <div className="flex items-center justify-between mb-4"><Button variant="ghost" className="entry-link" onClick={back}><span aria-hidden="true">←</span>{COPY.back}</Button><span className="tabular-nums" aria-hidden="true">{questionIndex + 1} / 5</span></div>
          <progress className="entry-progress" aria-label={`${questionIndex + 1} / 5`} max={5} value={questionIndex + 1} />
        </div>
        <h1 ref={heading} tabIndex={-1} id="question-title" className="entry-h1">{question.title}</h1>
        <p id="question-help" className="mt-5 text-muted-foreground">{question.helper}</p>
        <p className="mt-2 text-muted-foreground">{COPY.unknown}</p>
        <fieldset className="mt-8 space-y-3" aria-labelledby="question-title" aria-describedby="question-help">
          {question.options.map(option => <label key={`${question.id}-${option.id}`} className={`entry-option ${answers[question.id] === option.id ? "entry-option-selected" : ""}`}>
            <input className="sr-only" type="radio" name={question.id} value={option.id} checked={answers[question.id] === option.id} disabled={transitioning} onChange={() => choose(question.id, option.id)} onClick={() => { if (answers[question.id] === option.id) choose(question.id, option.id); }} />
            <span className="entry-radio" aria-hidden="true" /><span><span className="block font-medium">{option.label}</span><span className="block mt-2 text-muted-foreground">{option.note}</span></span>
          </label>)}
        </fieldset>
      </>}
      {screen === "result" && e && complete && <>
        <div className="print-only"><h1>{COPY.result}</h1><p>{COPY.author} · {COPY.asOf} {AS_OF_LABEL}</p><p>점수 {e.score}{COPY.points} · {GRADES[e.grade].name}</p></div>
        <h1 ref={heading} tabIndex={-1} className="entry-h1 no-print">{COPY.result}</h1>
        <div className="entry-score mt-6"><span className="entry-score-number" data-testid="score">{e.score}<small>{COPY.points}</small></span><span className={`entry-grade entry-signal-${e.grade === "A" ? "good" : e.grade === "B" ? "warn" : "risk"}`} data-testid="grade">{GRADES[e.grade].name}</span></div>
        <p className="mt-4">{GRADES[e.grade].lead}</p>
        <div className="entry-score-band no-print" aria-label={`준비도 ${e.score}점`}>
          <span className={e.score < 50 ? "entry-band-current" : ""}>0~49{e.score < 50 && " ●"}</span><span className={e.score >= 50 && e.score < 75 ? "entry-band-current" : ""}>50~74{e.score >= 50 && e.score < 75 && " ●"}</span><span className={e.score >= 75 ? "entry-band-current" : ""}>75~100{e.score >= 75 && " ●"}</span>
        </div>
        {e.capped && <p className="mt-6 border-y py-4">{COPY.cap} — {e.flags.filter(f => f.cap).map(f => f.title).join(" · ")}. {COPY.capEnd}</p>}
        <section className="entry-section">
          <h2>{COPY.structure}</h2><h3 className="mt-5 text-xl font-bold" data-testid="structure">{STRUCTURES[e.structure.key].name}</h3>
          <p className="mt-3">{e.structure.reason}</p><p className="mt-2 font-medium">이 조건에서는 {STRUCTURES[e.structure.key].name}가 유리합니다.</p>
          <p className="mt-4 mb-4 text-muted-foreground">정부 수수료·제도 요건 · {COPY.asOf} {AS_OF_LABEL}</p>
          <StructureComparison recommended={e.structure.key} />
        </section>
        <section className="entry-section"><h2>{COPY.explanations}</h2><ol className="entry-explanations">{QUESTIONS.map(q => {
          const option = q.options.find(o => o.id === answers[q.id]);
          const signal = signalOf(q.id, answers[q.id]);
          return <li key={q.id}><span className={`entry-signal entry-signal-${signal}`}>{COPY.signals[signal]}</span><div><h3 className="font-medium">{q.title}</h3><p className="mt-2 text-muted-foreground">{option?.report}</p></div></li>;
        })}</ol></section>
        <section className="entry-section"><h2>{COPY.risks}</h2><div className="mt-5 space-y-4" data-testid="risk-cards">{cards.map(card => <article key={card.code} className="entry-risk-card" data-code={card.code}>
          <h3 className="font-bold text-lg">{card.title}</h3><p className="mt-3">{card.body}</p><p className="mt-3 text-muted-foreground"><b>{COPY.next}</b> — {card.action}</p>
        </article>)}</div><p className="mt-4 text-muted-foreground">정부 수수료·부담금·제도 요건 · {COPY.asOf} {AS_OF_LABEL}</p></section>
        <Booking e={e} answers={answers} leadId={state.leadId} />
        <section className="entry-section"><h2>{COPY.checklist}</h2><ol className="entry-checklist">{checklist.map((row, i) => <li key={row.id}>
          <label className="flex gap-3 cursor-pointer"><input type="checkbox" className="entry-checkbox" checked={state.checked.includes(row.id)} onChange={event => setState(s => ({ ...s, checked: event.target.checked ? [...s.checked, row.id] : s.checked.filter(id => id !== row.id) }))} /><span><span className="block font-medium">{i + 1}. {row.title}</span><span className="block mt-2 text-muted-foreground">{COPY.done} — {row.done}</span></span></label>
        </li>)}</ol></section>
        <section className="entry-section"><h2>{COPY.costs}</h2><p className="mt-3 mb-5 text-muted-foreground">{COPY.asOf} {AS_OF_LABEL}</p>
          <table className="entry-table entry-desktop-table"><caption className="sr-only">{COPY.costs}</caption><thead><tr>{COPY.costHeads.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{COSTS.map(cost => <tr key={cost.item}><th scope="row">{cost.item}</th><td>{cost.amount}</td><td>{cost.kind}</td></tr>)}</tbody></table>
          <dl className="entry-mobile-table">{COSTS.map(cost => <div key={cost.item} className="entry-cost-row"><dt className="font-bold">{cost.item}</dt><dd className="mt-2">{cost.amount}</dd><dd className="mt-2 text-muted-foreground">{cost.kind} · {AS_OF_LABEL}</dd></div>)}</dl>
        </section>
        <Booking e={e} answers={answers} leadId={state.leadId} />
        <section className="entry-section no-print"><Button variant="outline" className="entry-secondary" onClick={() => { track("pdf_save"); window.print(); }}><span aria-hidden="true">↓</span>{COPY.pdf}</Button><p className="mt-3 text-muted-foreground">{COPY.pdfHint}</p></section>
        <section className="mt-10 no-print"><label className="flex cursor-pointer items-start gap-3"><input type="checkbox" className="entry-checkbox" checked={state.consentMarketing} onChange={event => setState(s => ({ ...s, consentMarketing: event.target.checked }))} aria-describedby="consent-help" /><span>{COPY.consent}</span></label><p id="consent-help" className="mt-2 text-muted-foreground">{COPY.consentHelp}</p>
          {PRIVACY_URL !== "/privacy" ? <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="entry-link inline-flex">{COPY.privacy} ↗</a> : <Button variant="link" className="entry-link" onClick={() => setPrivacyPending(true)}>{COPY.privacy}</Button>}
          {privacyPending && <p role="status" className="text-muted-foreground">{COPY.privacyPending}</p>}
        </section>
        <section className="entry-section entry-disclaimer"><p>{COPY.disclaimer}</p><p className="mt-4">{DISCLAIMER_KO}</p><p className="mt-4" lang="en">{DISCLAIMER_EN}</p><a href={KOREA_DESK} target="_blank" rel="noopener noreferrer" className="entry-link no-print inline-flex">Brabners Korea Desk ↗</a></section>
        <footer className="entry-section border-t pt-6"><p>{COPY.author} · {COPY.asOf} {AS_OF_LABEL}</p>{/* Regulatory wording: add only after official confirmation. */}</footer>
        <p className="print-only entry-print-footnote">{COPY.printFootnote}</p>
      </>}
      {screen !== "intro" && <Button variant="link" className="entry-link mt-8 no-print" onClick={reset}>{COPY.reset}</Button>}
    </div>
  </div>;
}