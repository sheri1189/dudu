import type { Metadata } from 'next';
import { DocPage, Sec } from '@/components/Doc';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Terms of service', description: 'The terms for using Dudu.', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <DocPage eyebrow="Legal" title="Terms of service" intro="By creating an account or using Dudu, you agree to these terms. Please read them." updated="December 2026">
      <Sec title="Using Dudu">
        <p>Dudu helps you record and review your own income and expenses. You must provide accurate account information and keep your sign-in details safe. You are responsible for activity under your account.</p>
      </Sec>
      <Sec title="Not financial advice">
        <p>Dudu is a record-keeping tool. Totals, reports and spoken answers are based on the entries you and the app have saved. They are not financial, tax, accounting or legal advice. Please check anything important yourself.</p>
      </Sec>
      <Sec title="Check what is saved">
        <p>Speech recognition can make mistakes. You are responsible for reviewing your entries. Use Undo, the “Ask first” saving mode, or edit an entry whenever something is not right.</p>
      </Sec>
      <Sec title="Acceptable use">
        <ul>
          <li>Do not misuse the service, try to break it, or access other people’s data.</li>
          <li>Do not use Dudu for anything unlawful.</li>
          <li>Do not reverse engineer or copy the app or its backend.</li>
        </ul>
      </Sec>
      <Sec title="Your data">
        <p>Your entries belong to you. Our <a href="/privacy">Privacy policy</a> explains how data is handled. You can delete your account from Settings at any time.</p>
      </Sec>
      <Sec title="Availability and changes">
        <p>We work to keep Dudu available and accurate, but we cannot promise it will always be uninterrupted or error free. We may change or discontinue features, and we may update these terms. Continuing to use Dudu after an update means you accept the new terms.</p>
      </Sec>
      <Sec title="Limits of liability">
        <p>To the extent the law allows, Dudu is provided as it is, and we are not liable for indirect or consequential losses arising from your use of the service. Nothing in these terms limits rights you have that cannot be limited by law.</p>
      </Sec>
      <Sec title="Contact">
        <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </Sec>
    </DocPage>
  );
}
