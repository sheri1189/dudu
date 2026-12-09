'use client';
import clsx from 'clsx';
import { ArrowDownLeft, ArrowUpRight, Check, Mic, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Entry = { type: 'expense' | 'income'; title: string; cat: string; amount: number; date: string };
type Scenario =
  | { id: string; chip: string; say: string; kind: 'log'; entries: Entry[]; reply: string }
  | { id: string; chip: string; say: string; kind: 'ask'; big: string; caption: string; rows: [string, string][]; reply: string }
  | { id: string; chip: string; say: string; kind: 'report'; income: string; expense: string; balance: string; reply: string };

// Sample numbers for illustration only.
const SCENARIOS: Scenario[] = [
  { id: 'one', chip: 'Log one thing', say: 'I spent 20 on coffee yesterday', kind: 'log', entries: [{ type: 'expense', title: 'Coffee', cat: 'Food & Drinks', amount: 20, date: 'Yesterday' }], reply: 'Saved. $20 for coffee, yesterday.' },
  { id: 'many', chip: 'Log many at once', say: '20 on lunch, 15 on a taxi and a client paid me 300', kind: 'log', entries: [
    { type: 'expense', title: 'Lunch', cat: 'Food & Drinks', amount: 20, date: 'Today' },
    { type: 'expense', title: 'Taxi', cat: 'Transport/Fuel', amount: 15, date: 'Today' },
    { type: 'income', title: 'Client payment', cat: 'Client Payment', amount: 300, date: 'Today' },
  ], reply: 'Saved 3 entries. Two expenses and one income.' },
  { id: 'ask', chip: 'Ask a question', say: 'How much did I spend this week?', kind: 'ask', big: '$184', caption: 'spent this week', rows: [['Food & Drinks', '$92'], ['Transport/Fuel', '$54'], ['Other', '$38']], reply: 'You spent $184 this week. Most of it went to Food & Drinks.' },
  { id: 'report', chip: 'Get a report', say: 'Show me this month’s report', kind: 'report', income: '$2,400', expense: '$1,126', balance: '$1,274', reply: 'Here is this month. You are $1,274 up.' },
];

type Phase = 'idle' | 'listen' | 'type' | 'think' | 'done';
const STEPS = ['Listen', 'Understand', 'Save', 'Reply'];

export function VoiceDemo() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [typed, setTyped] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const sc = SCENARIOS[idx];

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // One scenario = listen → type the sentence → think → show result → (auto) next.
  useEffect(() => {
    if (reduced) { setPhase('done'); setTyped(sc.say.length); return; }
    if (!visible) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const t = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    setPhase('listen'); setTyped(0);
    t(() => setPhase('type'), 1100);
    const per = 38;
    for (let i = 1; i <= sc.say.length; i++) t(() => setTyped(i), 1100 + i * per);
    const afterType = 1100 + sc.say.length * per + 350;
    t(() => setPhase('think'), afterType);
    t(() => setPhase('done'), afterType + 800);
    if (auto) t(() => setIdx((i) => (i + 1) % SCENARIOS.length), afterType + 800 + 4800);
    return () => timers.forEach(clearTimeout);
  }, [idx, visible, auto, reduced, sc.say.length]);

  const step = phase === 'idle' || phase === 'listen' ? 0 : phase === 'type' ? 0 : phase === 'think' ? 1 : 3;
  const done = phase === 'done';

  return (
    <div ref={root} className="glass-strong relative overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 glow-amber" aria-hidden />

      {/* scenario chips */}
      <div className="no-scrollbar relative -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Demo examples">
        {SCENARIOS.map((s, i) => (
          <button key={s.id} role="tab" aria-selected={i === idx} onClick={() => { setAuto(false); setIdx(i); }}
            className={clsx('shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition', i === idx ? 'border-amber bg-amber text-[#20140a]' : 'border-line-2 text-soft hover:border-amber/60 hover:text-text')}>
            {s.chip}
          </button>
        ))}
      </div>

      <div className="relative mt-6 grid gap-5 lg:grid-cols-2">
        {/* YOU SAY */}
        <div className="rounded-3xl border border-line bg-ink/60 p-5 sm:p-7">
          <p className="eyebrow">You say</p>
          <div className="mt-5 flex items-center gap-4">
            <div className="relative grid h-16 w-16 shrink-0 place-items-center">
              {phase === 'listen' && <span className="mic-ring absolute inset-0 rounded-full bg-amber/40" />}
              <span className={clsx('relative grid h-16 w-16 place-items-center rounded-full transition', phase === 'listen' ? 'btn-amber' : 'bg-ink-4 text-amber')}><Mic className="h-7 w-7" aria-hidden /></span>
            </div>
            <div className="flex h-10 flex-1 items-center gap-[3px]" aria-hidden>
              {Array.from({ length: 28 }).map((_, i) => (
                <span key={i} className={clsx('block w-[3px] flex-1 rounded-full', phase === 'listen' || phase === 'type' ? 'wave-bar bg-amber' : 'h-1 bg-line-2')}
                  style={phase === 'listen' || phase === 'type' ? { height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 9) * 0.09}s`, animationDuration: `${0.7 + (i % 5) * 0.12}s` } : undefined} />
              ))}
            </div>
          </div>
          <p className="mt-6 min-h-[5.5rem] text-[1.45rem] font-medium leading-snug sm:text-[1.7rem]" aria-live="polite">
            <span className="serif-i text-soft">“</span>
            <span>{sc.say.slice(0, typed)}</span>
            {phase === 'type' && <span className="caret ml-0.5 inline-block h-6 w-[2px] translate-y-1 bg-amber" />}
            {(typed >= sc.say.length) && <span className="serif-i text-soft">”</span>}
          </p>
          <ol className="mt-4 flex flex-wrap gap-2" aria-label="Steps">
            {STEPS.map((s, i) => (
              <li key={s} className={clsx('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition', i <= step && phase !== 'idle' ? 'bg-amber/15 text-amber' : 'bg-white/5 text-faint')}>
                {i < step || (done && i <= 3) ? <Check className="h-3 w-3" aria-hidden /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                {s}
              </li>
            ))}
          </ol>
        </div>

        {/* DUDU DOES */}
        <div className="rounded-3xl border border-line bg-ink/60 p-5 sm:p-7">
          <p className="eyebrow">Dudu does</p>
          <div className="mt-5 min-h-[15rem]">
            {phase === 'think' && <p className="pop-in text-sm font-semibold text-muted">Understanding what you said…</p>}
            {!done && phase !== 'think' && <p className="text-sm text-faint">Waiting for you to speak…</p>}
            {done && sc.kind === 'log' && (
              <ul className="space-y-2.5">
                {sc.entries.map((e, i) => (
                  <li key={i} className="pop-in flex items-center gap-3 rounded-2xl border border-line bg-ink-3 p-3.5" style={{ animationDelay: `${i * 140}ms` }}>
                    <span className={clsx('grid h-10 w-10 shrink-0 place-items-center rounded-full', e.type === 'expense' ? 'bg-red/15 text-red' : 'bg-green/15 text-green')}>
                      {e.type === 'expense' ? <ArrowUpRight className="h-5 w-5" aria-hidden /> : <ArrowDownLeft className="h-5 w-5" aria-hidden />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{e.title}</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted"><Mic className="h-3 w-3" aria-hidden /> {e.cat} · {e.date}</span>
                    </span>
                    <span className={clsx('font-display text-lg font-bold', e.type === 'expense' ? 'text-red' : 'text-green')}>{e.type === 'expense' ? '-' : '+'}${e.amount}</span>
                  </li>
                ))}
              </ul>
            )}
            {done && sc.kind === 'ask' && (
              <div className="pop-in rounded-2xl border border-line bg-ink-3 p-5">
                <p className="font-display text-5xl font-extrabold tracking-tight text-amber">{sc.big}</p>
                <p className="text-sm text-muted">{sc.caption}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {sc.rows.map(([k, v]) => <li key={k} className="flex justify-between border-t border-line pt-2"><span className="text-soft">{k}</span><span className="font-semibold">{v}</span></li>)}
                </ul>
              </div>
            )}
            {done && sc.kind === 'report' && (
              <div className="pop-in grid grid-cols-3 gap-2.5">
                {[['Income', sc.income, 'text-green'], ['Expense', sc.expense, 'text-red'], ['Balance', sc.balance, 'text-text']].map(([k, v, c]) => (
                  <div key={k} className="rounded-2xl border border-line bg-ink-3 p-3.5"><p className="text-[10px] font-bold uppercase tracking-widest text-muted">{k}</p><p className={clsx('mt-1.5 font-display text-lg font-bold sm:text-xl', c)}>{v}</p></div>
                ))}
              </div>
            )}
          </div>
          {done && (
            <div className="pop-in mt-3 flex items-start gap-3 rounded-2xl bg-amber/10 p-3.5 text-sm" style={{ animationDelay: '300ms' }}>
              <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
              <p className="text-soft"><span className="font-semibold text-text">Dudu says: </span>{sc.reply}</p>
            </div>
          )}
        </div>
      </div>
      <p className="relative mt-4 text-center text-xs text-faint">Sample amounts, to show how it works.</p>
    </div>
  );
}
