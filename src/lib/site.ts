// One place for the facts that appear all over the site. Change them here.

export const SITE = {
  name: 'Dudu',
  tagline: 'Say it. Dudu keeps the books.',
  description:
    'Dudu is a voice-first income and expense tracker. Say what you spent or earned, and Dudu saves it. Ask how much you spent this week and hear the answer.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'hello@dudu.app',
  // Paste the real store links in .env.local when the app is live. Until then the buttons show "Soon".
  playUrl: process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? '',
  iosUrl: process.env.NEXT_PUBLIC_IOS_URL ?? '',
  builtBy: 'Centumlogics',
  builtByUrl: 'https://centumlogics.com',
} as const;

// Facts taken from the product itself. Keep these true.
export const FACTS = {
  languages: ['English', 'Español', 'Français', 'Deutsch', 'Italiano', 'Português', 'العربية', 'Automatic'],
  currencies: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'CHF', 'AED', 'SAR', 'INR', 'PKR'],
  undoSeconds: 10,
  categoriesExpense: ['Food & Drinks', 'Groceries', 'Transport/Fuel', 'Bills & Utilities', 'Rent', 'Shopping', 'Health', 'Education', 'Family', 'Entertainment', 'Other'],
  categoriesIncome: ['Salary', 'Client Payment', 'Business', 'Gift', 'Refund', 'Other'],
} as const;
