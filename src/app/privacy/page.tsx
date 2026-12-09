import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage, Sec } from '@/components/Doc';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy policy', description: 'What Dudu collects, why, and how you can delete it.', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <DocPage eyebrow="Legal" title="Privacy policy" intro="Dudu is a voice-first income and expense tracker. This page explains what we collect, why, and the choices you have." updated="December 2026">
      <Sec title="What we collect">
        <ul>
          <li><b>Account details:</b> your name and email address, and your sign-in credentials, which are stored securely.</li>
          <li><b>Your entries:</b> the income and expenses you add, with amount, date, category, description and who you paid or who paid you.</li>
          <li><b>Voice:</b> when you tap the microphone, a short voice clip is sent to be turned into text so Dudu can act on what you said.</li>
          <li><b>Settings:</b> your language, currency, saving mode, week start and timezone.</li>
        </ul>
      </Sec>
      <Sec title="How we use it">
        <p>To run Dudu for you: saving your entries, answering your questions, building your reports and speaking replies back. We use your email to verify your account and to contact you about your account or about the service.</p>
        <p>Totals and reports are calculated from your stored entries. We do not sell your personal data.</p>
      </Sec>
      <Sec title="Voice and AI processing">
        <p>To understand a spoken request, the voice clip is converted to text by a speech recognition service, and the text is interpreted by a language model that chooses an action, such as adding an entry or showing a report. The app then validates the amounts and dates and carries out the action. Service providers act on our behalf to provide these features.</p>
      </Sec>
      <Sec title="Where your data is kept">
        <p>Your account and entries are stored in a database operated for Dudu. Data is protected in transit, and access is limited to what is needed to run and support the service.</p>
      </Sec>
      <Sec id="delete" title="Your choices and deleting your data">
        <ul>
          <li>You can edit or remove any entry in the app.</li>
          <li>You can delete your account from <b>Settings, then Delete account</b>. This removes your account and the data stored with it.</li>
          <li>If you cannot access the app, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will help you delete your account.</li>
        </ul>
        <p>More on this in <Link href="/support#delete">Support</Link>.</p>
      </Sec>
      <Sec title="Children">
        <p>Dudu is not directed at children under 13, and we do not knowingly collect their personal information.</p>
      </Sec>
      <Sec title="Changes">
        <p>If we change this policy in a meaningful way, we will update the date at the top of this page and, where appropriate, tell you in the app.</p>
      </Sec>
      <Sec title="Contact">
        <p>Questions about privacy: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </Sec>
    </DocPage>
  );
}
