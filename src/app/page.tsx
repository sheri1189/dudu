import {
  ArrowRight, AudioLines, BadgeCheck, BarChart3, Briefcase, Check, Database, Globe2, GraduationCap, House, Languages, ListChecks,
  Mail, MessageCircleQuestion, Mic, Search, ShieldCheck, Store, Trash2, Undo2, Volume2,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { SiteFooter, SiteHeader } from '@/components/Chrome';
import { HowSteps, type Step } from '@/components/HowSteps';
import { CountUp, Parallax, Reveal } from '@/components/Motion';
import { Phone } from '@/components/Phone';
import { Showcase } from '@/components/Showcase';
import { StoreButtons } from '@/components/StoreButtons';
import { VoiceDemo } from '@/components/VoiceDemo';
import { sortedPosts, fmtPostDate } from '@/lib/blog';
import { FAQ } from '@/lib/faq';
import { FACTS, SITE } from '@/lib/site';

const PHRASES = [
  'I spent 20 on coffee yesterday',
  'A client paid me 300 today',
  'How much did I spend this week?',
  '15 on a taxi and 40 on groceries',
  'Show me this month’s report',
  'Salary came in, 2,400',
  'Add 500 for rent',
  'Undo that',
];

const STEPS: Step[] = [
  { icon: 'mic', title: 'Say it', text: 'Tap the microphone and speak the way you normally would. No commands to learn.' },
  { icon: 'wave', title: 'Dudu understands', text: 'Your voice becomes text, and Dudu works out whether you are adding an entry, asking a question or requesting a report.' },
  { icon: 'check', title: 'It is saved, checked', text: 'Amounts and dates are validated, and every total is calculated by the database. Undo stays for 10 seconds.' },
  { icon: 'volume', title: 'You hear it back', text: 'A short confirmation appears on screen and is spoken aloud, so you know it was right without looking.' },
];

const USE_CASES = [
  { icon: Briefcase, who: 'Freelancers', say: '“A client paid me 300 today”', text: 'Log payments the moment they land and see how your money moves between lumpy months.' },
  { icon: Store, who: 'Small shop owners', say: '“40 on stock, 15 on delivery”', text: 'Record costs between customers, hands full, without stopping to type.' },
  { icon: House, who: 'Households', say: '“120 on groceries and 60 on electricity”', text: 'Keep the family picture in one place, in the language you actually speak at home.' },
  { icon: GraduationCap, who: 'Students', say: '“How much did I spend this week?”', text: 'A quick check before the weekend, without a spreadsheet or a lecture.' },
];

const TRUST = [
  { icon: Database, title: 'Totals come from the database', text: 'AI understands your sentence. The numbers you see are calculated by the database, not guessed by a model.' },
  { icon: Undo2, title: 'Undo, or ask first', text: 'Save directly with a 10 second Undo, or have Dudu ask before saving anything. Your choice, any time.' },
  { icon: BadgeCheck, title: 'Verified accounts', text: 'Sign in with email verification and secure token authentication.' },
  { icon: Trash2, title: 'Delete it all in the app', text: 'Account deletion lives in Settings, where you can find it. Privacy policy and Terms are one tap away.' },
];

export default function Home() {
  const posts = sortedPosts().slice(0, 3);
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Dudu',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'iOS, Android',
    description: SITE.description,
    url: SITE.url,
  };

  return (
    <div className="min-h-screen bg-ink text-text">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <main>
        {/* ───────────── HERO ───────────── */}
        <section className="grain relative overflow-hidden px-5 pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] glow-amber opacity-70" aria-hidden />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[620px] w-[620px] glow-amber opacity-40" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs font-semibold text-soft">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-amber text-[#20140a]"><Mic className="h-3.5 w-3.5" aria-hidden /></span>
                  The voice-first income &amp; expense tracker
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-7 text-[2.9rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.6rem]">
                  {['Just', 'say', 'it.'].map((w, i) => <span key={w} className="word mr-[0.22em] inline-block" style={{ animationDelay: `${150 + i * 110}ms` }}>{w}</span>)}
                  <span className="serif-i shimmer mt-1 block text-[1.12em] font-normal leading-[1.02] tracking-normal">
                    {['Dudu', 'keeps', 'the', 'books.'].map((w, i) => <span key={w} className="word mr-[0.22em] inline-block" style={{ animationDelay: `${520 + i * 110}ms` }}>{w}</span>)}
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-soft sm:text-xl">
                  Tell Dudu what you spent or earned, in your own words. It saves the amount, date and category, answers back out loud, and lets you ask <span className="text-text">“how much did I spend this week?”</span>
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <StoreButtons />
                  <Link href="/#how" className="group inline-flex items-center gap-2 px-2 text-sm font-bold text-soft transition hover:text-amber">See how it works <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></Link>
                </div>
              </Reveal>
              <Reveal delay={320}>
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
                  <div><dt className="sr-only">Languages</dt><dd><p className="font-display text-3xl font-extrabold text-text"><CountUp to={8} /></p><p className="text-xs text-muted">language options</p></dd></div>
                  <div><dt className="sr-only">Currencies</dt><dd><p className="font-display text-3xl font-extrabold text-text"><CountUp to={10} /></p><p className="text-xs text-muted">currencies</p></dd></div>
                  <div><dt className="sr-only">Undo window</dt><dd><p className="font-display text-3xl font-extrabold text-text"><CountUp to={10} suffix="s" /></p><p className="text-xs text-muted">to undo any entry</p></dd></div>
                </dl>
              </Reveal>
            </div>

            {/* phones */}
            <Reveal from="zoom" delay={200} className="relative mx-auto aspect-[1/1.12] w-full max-w-[540px]">
              <div className="floaty-slow absolute left-[-3%] top-[24%] z-0 w-[36%] -rotate-[8deg] opacity-90"><Parallax speed={0.06}><Phone src="/screens/report.webp" alt="Dudu ledger report screen" /></Parallax></div>
              <div className="floaty absolute right-[-3%] top-[30%] z-0 w-[36%] rotate-[8deg] opacity-90"><Parallax speed={-0.05}><Phone src="/screens/entries.webp" alt="Dudu entries screen" /></Parallax></div>
              <div className="absolute left-[25%] top-[2%] z-10 w-[50%]"><Phone src="/screens/talk.webp" alt="Dudu Talk screen with the microphone button" priority /></div>

              <div className="glass-strong pop-in absolute left-0 top-[6%] z-20 max-w-[58%] px-4 py-3 text-sm shadow-2xl shadow-black/40 sm:left-[-4%]" style={{ animationDelay: '700ms' }}>
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber"><Mic className="h-3 w-3" aria-hidden /> You say</p>
                <p className="mt-1 font-semibold leading-snug">“I spent 20 on coffee yesterday”</p>
              </div>
              <div className="glass-strong pop-in absolute bottom-[8%] right-0 z-20 flex items-center gap-3 px-4 py-3 shadow-2xl shadow-black/40 sm:right-[-4%]" style={{ animationDelay: '1200ms' }}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-green/20 text-green"><Check className="h-5 w-5" aria-hidden /></span>
                <div><p className="text-sm font-bold">Saved · $20</p><p className="text-xs text-muted">Food &amp; Drinks · Yesterday</p></div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────── PHRASE MARQUEE ───────────── */}
        <section aria-label="Things you can say" className="hairline-top border-b border-line bg-ink-2 py-5">
          <div className="mask-x overflow-hidden">
            <ul className="marquee gap-4">
              {[...PHRASES, ...PHRASES].map((p, i) => (
                <li key={i} aria-hidden={i >= PHRASES.length} className="mr-4 flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full border border-line px-5 py-2.5 text-sm text-soft">
                  <Mic className="h-3.5 w-3.5 text-amber" aria-hidden /> “{p}”
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── HOW IT WORKS ───────────── */}
        <section id="how" className="relative scroll-mt-20 px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal from="blur" className="max-w-2xl">
              <p className="eyebrow">How it works</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">From a sentence to a <span className="serif-i grad-text text-[1.1em] font-normal">saved entry</span> in seconds.</h2>
              <p className="mt-5 text-lg leading-relaxed text-soft">No forms to fill. No commands to remember. Dudu does the sorting, you keep talking like a person.</p>
            </Reveal>
            <HowSteps steps={STEPS} />
          </div>
        </section>

        {/* ───────────── LIVE DEMO ───────────── */}
        <section id="demo" className="relative scroll-mt-20 overflow-hidden bg-ink-2 px-5 py-24 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <Reveal from="blur" className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">See it work</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Watch a sentence turn into <span className="serif-i grad-text text-[1.1em] font-normal">entries.</span></h2>
              <p className="mt-5 text-lg text-soft">Pick an example, or let it play. This is how Dudu reads what you say.</p>
            </Reveal>
            <Reveal className="mt-12" delay={100}><VoiceDemo /></Reveal>
          </div>
        </section>

        {/* ───────────── SHOWCASE ───────────── */}
        <section id="screens" className="relative scroll-mt-20 overflow-hidden px-5 py-24 sm:py-32">
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 glow-amber opacity-30" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <Reveal from="blur" className="mb-14 max-w-2xl">
              <p className="eyebrow">Inside the app</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Simple screens. <span className="serif-i grad-text text-[1.1em] font-normal">Nothing in the way.</span></h2>
            </Reveal>
            <Showcase />
          </div>
        </section>

        {/* ───────────── FEATURES BENTO ───────────── */}
        <section id="features" className="relative scroll-mt-20 border-t border-line bg-ink-2 px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal from="blur" className="max-w-2xl">
              <p className="eyebrow">Features</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Small things, <span className="serif-i grad-text text-[1.1em] font-normal">done properly.</span></h2>
            </Reveal>

            <div className="mt-14 grid auto-rows-auto gap-5 lg:grid-cols-6">
              {/* many at once */}
              <Reveal from="zoom" className="glass relative overflow-hidden p-7 lg:col-span-4">
                <p className="eyebrow">One sentence, many entries</p>
                <h3 className="mt-3 max-w-md text-2xl font-bold leading-snug sm:text-3xl">Say it all at once. Dudu splits it for you.</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">Lunch, a taxi and a client payment in a single breath become three clean entries, each with its own category.</p>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {[['Lunch', 'Food & Drinks', '-$20', 'text-red'], ['Taxi', 'Transport/Fuel', '-$15', 'text-red'], ['Client payment', 'Client Payment', '+$300', 'text-green']].map(([a, b, c, d]) => (
                    <div key={a} className="rounded-2xl border border-line bg-ink/60 p-4"><p className="font-semibold">{a}</p><p className="text-xs text-muted">{b}</p><p className={`mt-3 font-display text-xl font-bold ${d}`}>{c}</p></div>
                  ))}
                </div>
              </Reveal>

              {/* ask */}
              <Reveal from="zoom" delay={80} className="glass relative overflow-hidden p-7 lg:col-span-2">
                <p className="eyebrow">Ask your money</p>
                <h3 className="mt-3 text-2xl font-bold leading-snug">Questions, answered out loud.</h3>
                <div className="mt-5 space-y-3 text-sm">
                  <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-amber px-4 py-2.5 font-semibold text-[#20140a]">How much did I spend this week?</p>
                  <p className="w-fit max-w-[92%] rounded-2xl rounded-bl-md bg-ink-4 px-4 py-2.5 text-soft">You spent on food and transport mostly. Here is the total.</p>
                </div>
              </Reveal>

              {/* undo */}
              <Reveal from="zoom" className="glass flex flex-col p-7 lg:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal/15 text-teal"><Undo2 className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Save directly, or ask first</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">Saved entries show Undo for 10 seconds. Prefer to confirm each one? Switch to Ask first.</p>
                <div className="mt-auto flex items-center justify-between rounded-2xl border border-line bg-ink/60 px-4 py-3 text-sm"><span className="text-soft">Coffee · $20 saved</span><span className="font-bold text-amber">Undo · 10s</span></div>
              </Reveal>

              {/* report */}
              <Reveal from="zoom" delay={80} className="glass flex flex-col p-7 lg:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber"><BarChart3 className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">A ledger with a running balance</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">This week, this month, last month, this year or a custom range, with opening and closing balances.</p>
                <div className="mt-auto flex h-20 items-end gap-1.5 pt-5" aria-hidden>
                  {[38, 62, 44, 80, 55, 92, 70, 48, 66].map((h, i) => <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-amber/30 to-amber" style={{ height: `${h}%` }} />)}
                </div>
              </Reveal>

              {/* search */}
              <Reveal from="zoom" delay={160} className="glass flex flex-col p-7 lg:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-text"><Search className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Find anything fast</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">Search by description or person, and filter by income, expense or category.</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5 text-xs font-semibold">
                  {['All', 'Income', 'Expense', 'Food & Drinks'].map((c, i) => <span key={c} className={`rounded-full border px-3 py-1.5 ${i === 0 ? 'border-transparent bg-cream text-cream-ink' : 'border-line-2 text-soft'}`}>{c}</span>)}
                </div>
              </Reveal>

              {/* spoken replies */}
              <Reveal from="zoom" className="glass p-7 lg:col-span-3">
                <div className="flex items-start gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber"><Volume2 className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <h3 className="text-xl font-bold">Spoken replies, when you want them</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">Dudu confirms every entry on screen and out loud. Hands busy? You will hear it. In a quiet place? Switch spoken replies off in Settings.</p>
                  </div>
                </div>
              </Reveal>

              {/* manual */}
              <Reveal from="zoom" delay={80} className="glass p-7 lg:col-span-3">
                <div className="flex items-start gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber"><ListChecks className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <h3 className="text-xl font-bold">Manual entry, never an afterthought</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">Amount, a date in one tap, category chips, and an optional note on who you paid. Edit any entry later, however it was added.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────── LANGUAGES + CURRENCIES ───────────── */}
        <section id="languages" className="relative scroll-mt-20 overflow-hidden px-5 py-24 sm:py-32">
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow">Your language, your currency</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Speak the way <span className="serif-i grad-text text-[1.1em] font-normal">you speak.</span></h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-soft">Choose the language Dudu listens and replies in, or leave it on Automatic. Pick the currency amounts are shown and spoken in. Entries you already saved keep their numbers.</p>
              <div className="mt-8">
                <p className="flex items-center gap-2 text-sm font-bold text-text"><Languages className="h-4 w-4 text-amber" aria-hidden /> Languages</p>
                <ul className="mt-3 flex flex-wrap gap-2">{FACTS.languages.map((l) => <li key={l} className="rounded-full border border-line-2 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-soft">{l}</li>)}</ul>
              </div>
              <div className="mt-7">
                <p className="flex items-center gap-2 text-sm font-bold text-text"><Globe2 className="h-4 w-4 text-amber" aria-hidden /> Currencies</p>
                <ul className="mt-3 flex flex-wrap gap-2">{FACTS.currencies.map((c) => <li key={c} className="rounded-full bg-amber/10 px-4 py-2 text-sm font-bold text-amber">{c}</li>)}</ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative mx-auto max-w-[460px]">
                <div className="pointer-events-none absolute -inset-10 glow-amber opacity-60" aria-hidden />
                <div className="glass-strong relative overflow-hidden p-3 shadow-2xl shadow-black/50">
                  <Image src="/screens/settings-chips.webp" alt="Dudu settings showing language and currency choices" width={866} height={734} className="h-auto w-full rounded-[18px]" />
                </div>
                <div className="glass-strong floaty absolute -bottom-6 -left-4 flex items-center gap-3 px-4 py-3 shadow-2xl shadow-black/50 sm:-left-8">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-amber/20 text-amber"><Languages className="h-4 w-4" aria-hidden /></span>
                  <p className="text-sm font-bold">Dudu listens and replies in your language</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────── BUILT FOR (paper) ───────────── */}
        <section className="paper relative overflow-hidden px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal from="blur" className="max-w-2xl">
              <p className="eyebrow !text-[#b86a00]">Built for real life</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">For anyone whose hands are <span className="serif-i text-[1.1em] font-normal text-[#c4730a]">busy.</span></h2>
              <p className="muted mt-5 text-lg leading-relaxed">If tracking money feels like homework, Dudu turns it into a sentence.</p>
            </Reveal>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {USE_CASES.map((u, i) => {
                const Icon = u.icon;
                return (
                  <Reveal as="li" from="zoom" key={u.who} delay={i * 80} className="rounded-3xl border border-cream-line bg-white/70 p-6 shadow-[0_20px_50px_-30px_rgba(80,50,10,0.4)] transition hover:-translate-y-1.5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-ink text-amber"><Icon className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-6 text-xl font-bold">{u.who}</h3>
                    <p className="serif-i mt-3 text-xl leading-snug text-[#a85d00]">{u.say}</p>
                    <p className="muted mt-3 text-sm leading-relaxed">{u.text}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ───────────── TRUST ───────────── */}
        <section id="trust" className="relative scroll-mt-20 px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_1fr]">
              <Reveal from="blur">
                <p className="eyebrow">Numbers you can trust</p>
                <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">AI listens. <span className="serif-i grad-text text-[1.1em] font-normal">The database counts.</span></h2>
              </Reveal>
              <Reveal delay={100}><p className="text-lg leading-relaxed text-soft">Money is not the place for guesses. Dudu uses AI to understand what you meant, then hands the maths to ordinary, exact software.</p></Reveal>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST.map((t, i) => {
                const Icon = t.icon;
                return (
                  <Reveal as="li" from="zoom" key={t.title} delay={i * 80} className="glass p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/15 text-teal"><Icon className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-6 text-lg font-bold">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                  </Reveal>
                );
              })}
            </ul>
            <Reveal delay={120} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal" aria-hidden /> Read how your data is handled:</span>
              <Link href="/privacy" className="font-bold text-amber hover:underline">Privacy policy</Link>
              <Link href="/terms" className="font-bold text-amber hover:underline">Terms of service</Link>
              <Link href="/support#delete" className="font-bold text-amber hover:underline">Delete your account</Link>
            </Reveal>
          </div>
        </section>

        {/* ───────────── BLOG ───────────── */}
        <section id="blog" className="relative scroll-mt-20 border-t border-line bg-ink-2 px-5 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="eyebrow">From the blog</p>
                <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Better money habits, <span className="serif-i grad-text text-[1.1em] font-normal">in plain words.</span></h2>
              </div>
              <Link href="/blog" className="btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold">All articles <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 80}>
                  <Link href={`/blog/${p.slug}`} className="glass group flex h-full flex-col p-6 transition hover:-translate-y-1.5 hover:border-amber/40">
                    <span className="w-fit rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amber">{p.category}</span>
                    <h3 className="mt-5 flex-1 text-xl font-bold leading-snug group-hover:text-amber">{p.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    <p className="mt-5 flex items-center justify-between text-xs text-faint"><span>{fmtPostDate(p.date)}</span><span>{p.minutes} min read</span></p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section id="faq" className="relative scroll-mt-20 px-5 py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.4fr]">
            <Reveal from="blur">
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Good <span className="serif-i grad-text text-[1.1em] font-normal">questions.</span></h2>
              <p className="mt-5 text-soft">Cannot find yours? We read every email.</p>
              <a href={`mailto:${SITE.email}`} className="btn-ghost mt-6 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold"><MessageCircleQuestion className="h-4 w-4" aria-hidden /> Ask us</a>
            </Reveal>
            <Reveal delay={100}><Faq items={FAQ} /></Reveal>
          </div>
        </section>

        {/* ───────────── DOWNLOAD ───────────── */}
        <section id="download" className="relative scroll-mt-20 px-5 pb-24 sm:pb-32">
          <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-line-2 bg-gradient-to-br from-[#2a1d0d] via-ink-3 to-ink-2 px-6 py-16 sm:px-14 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[460px] w-[460px] glow-amber" aria-hidden />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <Reveal>
                  <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Your money, <span className="serif-i grad-text text-[1.1em] font-normal">one sentence away.</span></h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft">Get Dudu for iPhone and Android. Store links go live here the moment the app launches.</p>
                </Reveal>
                <Reveal delay={100}><StoreButtons className="mt-9" /></Reveal>
                <Reveal delay={160}>
                  <a href={`mailto:${SITE.email}?subject=Tell%20me%20when%20Dudu%20launches`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-soft hover:text-amber"><Mail className="h-4 w-4" aria-hidden /> Email me when it launches <ArrowRight className="h-4 w-4" aria-hidden /></a>
                </Reveal>
              </div>
              <Reveal delay={140} className="relative mx-auto hidden w-[62%] max-w-[260px] lg:block">
                <div className="floaty"><Phone src="/screens/talk.webp" alt="Dudu Talk screen" /></div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
