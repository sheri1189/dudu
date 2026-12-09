'use client';
import clsx from 'clsx';
import { BarChart3, Check, ListChecks, Mic, PenLine, Settings2, Wallet } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Phone } from './Phone';

const TABS = [
  { id: 'talk', icon: Mic, label: 'Talk', title: 'Tap, say it, done.', img: '/screens/talk.webp', alt: 'Dudu Talk screen with a large microphone button and this month’s totals',
    text: 'One big button. Say what happened in plain words and Dudu saves it, then answers you out loud. This month’s income, expense and balance sit right above.',
    points: ['Try saying: “I spent 20 on coffee yesterday”', 'One sentence can log several entries', 'Prefer silence? “Type instead” is one tap away'] },
  { id: 'entries', icon: ListChecks, label: 'Entries', title: 'Every day, in order.', img: '/screens/entries.webp', alt: 'Dudu Entries screen listing expenses grouped by day with daily totals',
    text: 'Your entries are grouped by day with a total for each one. A small microphone marks anything you added by voice, so you always know where it came from.',
    points: ['Search by description or by person', 'Filter by income, expense or category', 'Edit or remove any entry'] },
  { id: 'report', icon: BarChart3, label: 'Report', title: 'A ledger you can actually read.', img: '/screens/report.webp', alt: 'Dudu Ledger report with income, expense, balance and a running balance',
    text: 'Pick a period and see income, expense and balance at a glance, with expenses split by category. Opening and closing balances show how the period moved.',
    points: ['This week, this month, last month, this year or custom', 'Expenses by category', 'Opening balance, closing balance and running balance'] },
  { id: 'expense', icon: PenLine, label: 'Add expense', title: 'Typing is quick too.', img: '/screens/add-expense.webp', alt: 'Dudu Add entry form for an expense with amount, date shortcuts and category chips',
    text: 'When talking is not an option, a clean form takes over. Amount first, a date you can set in one tap, then a category chip. Everything else is optional.',
    points: ['Today, Yesterday and −7 days shortcuts', '11 expense categories', 'Note who or where you paid'] },
  { id: 'income', icon: Wallet, label: 'Add income', title: 'Money in, just as simple.', img: '/screens/add-income.webp', alt: 'Dudu Add entry form for income with Salary, Client Payment, Business, Gift and Refund categories',
    text: 'Income has its own categories, from salary and client payments to gifts and refunds, and a “from” field so you remember who paid you.',
    points: ['Salary, Client Payment, Business, Gift, Refund', 'Switch Expense / Income in one tap', 'Same fast form, same shortcuts'] },
  { id: 'settings', icon: Settings2, label: 'Settings', title: 'Yours to tune.', img: '/screens/settings.webp', alt: 'Dudu Settings with saving mode, language and currency options',
    text: 'Choose how Dudu saves, which language it listens and replies in, and which currency amounts are shown in. Your history keeps its original numbers.',
    points: ['Save directly or Ask first, with a 10 second Undo', '8 language options and 10 currencies', 'Spoken replies on or off, week start, timezone'] },
] as const;

export function Showcase() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % TABS.length), 6500);
    return () => clearTimeout(t);
  }, [i, auto, visible]);

  const tab = TABS[i];
  return (
    <div ref={root} className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
      {/* tab list */}
      <div className="order-2 min-w-0 lg:order-1">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-0" role="tablist" aria-label="App screens">
          {TABS.map((t, n) => {
            const Icon = t.icon;
            return (
              <button key={t.id} role="tab" aria-selected={n === i} onClick={() => { setAuto(false); setI(n); }}
                className={clsx('group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition lg:w-full', n === i ? 'border-amber/60 bg-amber/10' : 'border-line hover:border-line-2 hover:bg-white/[0.03]')}>
                <span className={clsx('grid h-9 w-9 place-items-center rounded-xl transition', n === i ? 'bg-amber text-[#20140a]' : 'bg-ink-4 text-muted group-hover:text-amber')}><Icon className="h-[18px] w-[18px]" aria-hidden /></span>
                <span className={clsx('text-sm font-bold lg:text-base', n === i ? 'text-text' : 'text-soft')}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* phone */}
      <div className="order-1 mx-auto w-[min(72vw,290px)] lg:order-2 lg:w-[300px]">
        <div className="relative">
          <div className="pointer-events-none absolute -inset-10 glow-amber opacity-70" aria-hidden />
          <div className="relative">
            <Phone src={TABS[0].img} alt="" className="invisible" />
            {TABS.map((t, n) => (
              <div key={t.id} className={clsx('absolute inset-0 transition-all duration-500', n === i ? 'scale-100 opacity-100' : 'pointer-events-none scale-[0.97] opacity-0')} aria-hidden={n !== i}>
                <Phone src={t.img} alt={t.alt} priority={n === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* copy */}
      <div className="order-3 min-h-[19rem] min-w-0" aria-live="polite">
        <p className="eyebrow">{tab.label}</p>
        <h3 key={tab.id} className="pop-in mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{tab.title}</h3>
        <p key={tab.id + 'p'} className="pop-in mt-4 leading-relaxed text-soft" style={{ animationDelay: '60ms' }}>{tab.text}</p>
        <ul key={tab.id + 'u'} className="pop-in mt-6 space-y-3" style={{ animationDelay: '120ms' }}>
          {tab.points.map((p) => <li key={p} className="flex gap-3 text-sm text-soft"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />{p}</li>)}
        </ul>
        <div className="mt-8 flex items-center gap-2" aria-hidden>
          {TABS.map((t, n) => <span key={t.id} className={clsx('h-1.5 rounded-full transition-all', n === i ? 'w-8 bg-amber' : 'w-1.5 bg-line-2')} />)}
        </div>
      </div>
    </div>
  );
}
