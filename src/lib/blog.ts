// Blog posts live here as plain data, so the site needs no database and no admin panel.
// To add a post: copy one object, change the slug, and add it to POSTS. The pages sort by date.

export type Block =
  | { t: 'h2'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'note'; title: string; text: string }
  | { t: 'table'; head: string[]; rows: string[][] };

export const CATEGORIES = ['Voice tracking', 'Money habits', 'Freelancers', 'Guides'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // YYYY-MM-DD
  minutes: number;
  takeaways: string[];
  body: Block[];
}

export const GENERAL_NOTE = 'General information about everyday money habits, not financial, tax or legal advice. Rules and needs differ by country and by person.';

export const POSTS: Post[] = [
  {
    slug: 'why-voice-is-the-fastest-way-to-log-expenses',
    title: 'Why voice is the fastest way to log an expense',
    excerpt: 'Most people do not quit expense tracking because it is hard. They quit because it is slow, and slow things get skipped. Here is why speaking changes that.',
    category: 'Voice tracking',
    date: '2026-12-08',
    minutes: 5,
    takeaways: [
      'Tracking fails at the moment of friction, not at the moment of intent.',
      'Speaking a sentence is faster than opening a form and filling four fields.',
      'The best system is the one you will still use in three months.',
    ],
    body: [
      { t: 'p', text: 'Almost everyone who starts tracking their spending has the same first week. You are motivated, you log everything, and you feel in control. By week three, a few entries are missing. By week six, the app is closed for good. The reason is rarely willpower. It is friction.' },
      { t: 'h2', text: 'Where the friction hides' },
      { t: 'p', text: 'Adding one expense in a typical app means unlocking your phone, finding the app, tapping add, typing an amount, choosing a category, maybe a date, then saving. Each step is small. Together they take long enough that you think “I will do it later”. Later is when you have forgotten the amount, the day, or the whole purchase.' },
      { t: 'h2', text: 'What speaking removes' },
      { t: 'ul', items: [
        'The form. You do not pick fields, you just describe what happened.',
        'The keyboard. Numbers, names and words come out of your mouth faster than they go through your thumbs.',
        'The decision about where each detail goes. The amount, the date and the category are worked out from the sentence.',
      ] },
      { t: 'p', text: 'A sentence like “I spent 20 on coffee yesterday” carries an amount, a category hint and a date. Said out loud, it takes about three seconds. Typed into a form, the same entry usually takes ten times longer.' },
      { t: 'h2', text: 'The honest limits' },
      { t: 'p', text: 'Voice is not perfect everywhere. On a loud train, in a quiet meeting or in a language you do not speak much, typing is better. That is why a good voice tracker keeps a fast manual form as a fallback, and lets you check and undo what it saved.' },
      { t: 'note', title: 'A useful rule', text: 'Log within a few minutes of spending. A voice note on the way out of the shop beats a perfect spreadsheet you update on Sunday from memory.' },
      { t: 'h2', text: 'Make it a habit in three steps' },
      { t: 'ol', items: [
        'Pick one trigger, such as paying for something or getting a message about a payment.',
        'Say the entry straight away, in plain words. Do not worry about the exact wording.',
        'Glance at the confirmation. If something is off, fix it now, while you still remember.',
      ] },
      { t: 'p', text: 'Do this for two weeks and the habit stops needing effort. That is the real goal: not a beautiful chart, but a record that is complete enough to trust.' },
    ],
  },
  {
    slug: 'how-to-track-expenses-without-a-spreadsheet',
    title: 'How to track your expenses without a spreadsheet',
    excerpt: 'You do not need formulas, tabs or colour codes to know where your money goes. A simple method that works with any tool, including your voice.',
    category: 'Guides',
    date: '2026-12-05',
    minutes: 6,
    takeaways: [
      'Track three things per entry: amount, date, category. Everything else is optional.',
      'Use a short list of categories. Under ten is plenty.',
      'Review weekly. A record you never read does nothing.',
    ],
    body: [
      { t: 'p', text: 'Spreadsheets are powerful, which is exactly why many people give up on them. You set up columns, build a summary tab, and then have to keep feeding it. If you want the benefits of tracking without the upkeep, start smaller.' },
      { t: 'h2', text: 'The only three fields that matter' },
      { t: 'table', head: ['Field', 'Why it matters', 'Example'], rows: [
        ['Amount', 'The number everything else is built from', '20'],
        ['Date', 'Lets you see weeks and months, not just a pile', 'Yesterday'],
        ['Category', 'Shows where the money actually goes', 'Food & Drinks'],
      ] },
      { t: 'p', text: 'A note about who you paid, or who paid you, is useful but optional. Add it when it helps you remember, skip it when it does not.' },
      { t: 'h2', text: 'Keep categories short' },
      { t: 'p', text: 'People often create thirty categories and then cannot decide which one fits. A short list is faster to use and easier to read. Food, groceries, transport, bills, rent, shopping, health, education, family, entertainment and “other” cover almost everything a normal month contains.' },
      { t: 'h2', text: 'A routine that survives busy weeks' },
      { t: 'ol', items: [
        'Log as you spend, in the moment, even if it is rough.',
        'Once a week, scan your entries for anything missing or wrong.',
        'Once a month, look at the total per category and ask one question: is anything here a surprise?',
      ] },
      { t: 'note', title: 'Start before you are ready', text: 'You do not need to catch up on the past. Begin with today. Three weeks of honest data are worth more than a perfect history you never finish.' },
      { t: 'h2', text: 'When a spreadsheet still makes sense' },
      { t: 'p', text: 'If you run a business with invoices, tax categories or several accounts, a spreadsheet or accounting tool is still the right home for the final books. A simple tracker is for the daily record and for awareness. You can export or copy the totals into bigger tools when you need them.' },
    ],
  },
  {
    slug: 'five-minute-weekly-money-check-in',
    title: 'The five-minute weekly money check-in',
    excerpt: 'One short habit that catches overspending early, without budgets, guilt or a finance degree.',
    category: 'Money habits',
    date: '2026-12-02',
    minutes: 4,
    takeaways: [
      'A weekly look beats a monthly panic.',
      'Ask three questions, then stop. Short habits last.',
      'Change one thing at a time.',
    ],
    body: [
      { t: 'p', text: 'Most money stress comes from not knowing. Not from the number itself, but from the vague feeling that something is going wrong. A short weekly check-in replaces the vague feeling with facts, and facts are easy to act on.' },
      { t: 'h2', text: 'Pick a fixed time' },
      { t: 'p', text: 'Sunday evening, Friday lunch, Monday coffee. The exact slot matters less than keeping it the same. Set a reminder if you need one. Five minutes is enough.' },
      { t: 'h2', text: 'The three questions' },
      { t: 'ol', items: [
        'How much did I spend this week, and how much came in?',
        'Which category was bigger than I expected?',
        'Is there one small thing I want to do differently next week?',
      ] },
      { t: 'p', text: 'Notice what is missing: no target, no judgement. You are only looking. If a voice tracker can answer “How much did I spend this week?” out loud, the first question takes a few seconds.' },
      { t: 'h2', text: 'Look for patterns, not single purchases' },
      { t: 'p', text: 'One expensive dinner is not a problem. Eight small food orders in one week might be a pattern. Weekly totals per category make patterns visible long before they become a habit you resent.' },
      { t: 'note', title: 'One change at a time', text: 'If you decide to cut something, choose one category and one change. “Cook at home on two evenings” is better than “spend less on everything”.' },
      { t: 'h2', text: 'Keep the good news too' },
      { t: 'p', text: 'If income arrived, or a bill was lower than usual, notice that as well. A check-in that only finds problems is a check-in you will start to avoid.' },
    ],
  },
  {
    slug: 'expense-tracking-for-freelancers',
    title: 'Expense tracking for freelancers: keep money in and out clear',
    excerpt: 'Irregular income makes freelancers feel richer or poorer than they are. Tracking client payments and costs separately fixes the picture.',
    category: 'Freelancers',
    date: '2026-11-28',
    minutes: 6,
    takeaways: [
      'Log every client payment as income, with the client name.',
      'Separate business costs from personal spending as early as you can.',
      'A running balance shows the real picture in lumpy months.',
    ],
    body: [
      { t: 'p', text: 'A freelancer’s month can look like a feast followed by a famine. A large payment lands, you feel fine, and three weeks later you are tight on cash with no clear idea why. Good tracking does not make income steadier, but it makes the swings understandable.' },
      { t: 'h2', text: 'Record income with a name' },
      { t: 'p', text: 'Log each payment as income and note who paid. After a few months you can see which clients pay on time, which are late, and how much of your income depends on one person. That last number matters more than most people expect.' },
      { t: 'h2', text: 'Separate business from personal' },
      { t: 'table', head: ['Looks like business', 'Looks like personal', 'Gray area'], rows: [
        ['Software subscriptions', 'Groceries', 'Phone plan'],
        ['Equipment, tools', 'Rent for your home', 'Internet at home'],
        ['Client travel', 'Entertainment', 'Coworking day passes'],
      ] },
      { t: 'p', text: 'You do not need perfect accounting to start. Even a note in the description, such as “client travel” or “tools”, makes year-end work much easier. Where the line is blurry, pick a rule and stick to it.' },
      { t: 'h2', text: 'Watch the running balance' },
      { t: 'p', text: 'A ledger that shows opening balance, closing balance and a running balance for a period answers a more useful question than “did I earn a lot?”. It answers “how did my money move this month?”.' },
      { t: 'note', title: 'Taxes', text: 'Tax rules depend on your country and situation. A simple tracker helps you gather the numbers, but ask a qualified accountant what you must keep and report.' },
      { t: 'h2', text: 'A simple monthly routine' },
      { t: 'ol', items: [
        'Log every payment received and every business cost as it happens.',
        'At month end, open the ledger report for the month.',
        'Note the closing balance, and set aside what you need for bills and taxes before spending the rest.',
      ] },
    ],
  },
  {
    slug: 'expense-categories-that-actually-help',
    title: 'Expense categories that actually help you',
    excerpt: 'Too many categories make tracking tiring. Too few hide the truth. Here is a short list that works for most people.',
    category: 'Guides',
    date: '2026-11-24',
    minutes: 5,
    takeaways: [
      'Aim for 8 to 12 categories. More than that slows you down.',
      'Make categories about decisions you can change, not just labels.',
      'Keep “Other” small. If it grows, split it.',
    ],
    body: [
      { t: 'p', text: 'A category is only useful if it helps you answer a question. “Where did my money go?” needs categories that match how you think about spending. “Miscellaneous” answers nothing.' },
      { t: 'h2', text: 'A starter set' },
      { t: 'table', head: ['Category', 'What goes in it'], rows: [
        ['Food & Drinks', 'Cafés, restaurants, takeaway, delivery'],
        ['Groceries', 'Supermarket and market shopping'],
        ['Transport/Fuel', 'Taxis, public transport, petrol, parking'],
        ['Bills & Utilities', 'Electricity, internet, phone, water'],
        ['Rent', 'Rent or home loan payments'],
        ['Shopping', 'Clothes, electronics, things for the house'],
        ['Health', 'Doctor, medicine, gym'],
        ['Education', 'Courses, books, school costs'],
        ['Family', 'Money for or spent on relatives'],
        ['Entertainment', 'Films, games, trips, subscriptions for fun'],
        ['Other', 'Anything that truly fits nowhere'],
      ] },
      { t: 'h2', text: 'Separate food at home from food out' },
      { t: 'p', text: 'This split is the most useful one for many people. Groceries tend to be steady. Eating out is where a month can quietly get away from you. Seeing them apart makes the second one easy to notice.' },
      { t: 'h2', text: 'Income needs categories too' },
      { t: 'ul', items: ['Salary', 'Client payment', 'Business', 'Gift', 'Refund', 'Other'] },
      { t: 'p', text: 'Knowing that a refund is a refund, not “income”, stops your monthly picture from looking better than it really is.' },
      { t: 'note', title: 'Watch your “Other”', text: 'If “Other” is one of your top three categories at month end, look inside it. There is probably a real category hiding there.' },
    ],
  },
  {
    slug: 'why-totals-should-come-from-a-database-not-an-ai',
    title: 'Why your totals should come from a database, not an AI',
    excerpt: 'AI is great at understanding a spoken sentence. It is the wrong tool for adding up your money. Here is how a trustworthy voice tracker splits the two jobs.',
    category: 'Voice tracking',
    date: '2026-11-20',
    minutes: 5,
    takeaways: [
      'AI should understand what you said. It should not do the arithmetic.',
      'Totals and reports should be computed by the database, every time.',
      'You should always be able to check and undo what was saved.',
    ],
    body: [
      { t: 'p', text: 'Language models are impressive at turning messy speech into structure. They are also capable of confident mistakes, and a wrong total in a money app is a serious problem. The safest design uses AI where it is strong, and ordinary software where it is exact.' },
      { t: 'h2', text: 'Two jobs, two tools' },
      { t: 'table', head: ['Job', 'Best tool', 'Why'], rows: [
        ['Understand “20 on lunch, 15 on a taxi”', 'AI language model', 'Speech is messy and varied'],
        ['Check the amount and date are valid', 'Application code', 'Rules are clear and testable'],
        ['Add up this week’s spending', 'Database', 'It sums exactly, every time'],
        ['Tell you the answer out loud', 'Text to speech', 'Reads the real, computed figure'],
      ] },
      { t: 'h2', text: 'How a voice entry should flow' },
      { t: 'ol', items: [
        'Your voice is recorded as a short clip.',
        'It is turned into text.',
        'A language model decides which single action you meant: add an entry, ask for totals, request a report, undo, or answer a question.',
        'The server validates the amount and date and carries out the action. Calculations happen in the database.',
        'A short confirmation appears on screen and is spoken back.',
      ] },
      { t: 'p', text: 'Notice that the model never produces a final number you did not say. It picks an action. The software does the rest, which keeps your figures consistent with what is stored.' },
      { t: 'h2', text: 'Why undo and confirmation matter' },
      { t: 'p', text: 'Even a good transcript can mishear “fifteen” as “fifty”. That is why Dudu lets you choose between saving directly with a ten second Undo, or asking first before anything is saved. You decide how much you want to check.' },
      { t: 'note', title: 'What to look for in any voice finance app', text: 'Ask whether totals are calculated by the system or by the AI, whether you can undo, and whether you can delete your account and data from inside the app.' },
    ],
  },
];

export function getPost(slug: string) { return POSTS.find((p) => p.slug === slug); }
export function sortedPosts() { return [...POSTS].sort((a, b) => b.date.localeCompare(a.date)); }
export function related(p: Post, n = 3) {
  const same = sortedPosts().filter((x) => x.slug !== p.slug && x.category === p.category);
  const rest = sortedPosts().filter((x) => x.slug !== p.slug && x.category !== p.category);
  return [...same, ...rest].slice(0, n);
}
export function fmtPostDate(d: string) { return new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
export function slugify(t: string) { return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
