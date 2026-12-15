import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';
import { bankTransfer } from '@lib/site';
import {
  CourseSchedule,
  CourseSection,
} from '@components/content/CourseSections';

const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value: 'Montags, 10:15 bis 11:05 Uhr: 4., 11., 18. und 25. Januar 2027',
  },
  {
    term: 'Kosten',
    value: '15\u00a0€ pro Einzeltermin oder 50\u00a0€ für das 4er-Paket.',
  },
  {
    term: 'Zahlung',
    value: bankTransfer,
  },
];

export const metadata = pageMetadata({
  title: 'Tipps für die Wettbewerbsreizung',
  description:
    'Online-Webinare mit Alexander Smirnov: montags am 4., 11., 18. und 25. Januar 2027, jeweils 10:15 bis 11:05 Uhr.',
  path: '/kurse/wettbewerbsreizung',
});

export default function Page() {
  return (
    <CoursePage
      title="Tipps für die Wettbewerbsreizung"
      description="Wie findet man in der Wettbewerbsreizung die richtige Entscheidung?"
      facts={facts}
      currentHref="/kurse/wettbewerbsreizung"
      registration="die Webinarreihe Wettbewerbsreizung"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Wann sollte man weiterreizen, wann kontrieren und wann ist es besser,
          zu passen? In dieser Webinarreihe beschäftigen wir uns mit wichtigen
          Werkzeugen und Strategien für die Wettbewerbsreizung.
        </p>
        <p>
          Anhand typischer Spielsituationen lernen Sie, die Möglichkeiten besser
          einzuschätzen und fundierte Entscheidungen am Bridgetisch zu treffen.
        </p>
      </section>
      <CourseSection
        title="Inhalte der Reihe"
        items={[
          'Kontras in der Wettbewerbsreizung: Informations-, Stärke-, Negativ- und Responsivekontra',
          'Das Law of Total Tricks: Wann darf ich weiterreizen?',
          'Wichtige Konventionen und ihre praktische Anwendung',
          'Der Überruf: Möglichkeiten, Informationen und strategische Vorteile',
        ]}
      />
      <CourseSchedule
        items={[
          {
            date: '2027-01-04',
            topic:
              'Kontras in der Wettbewerbsreizung — Informationskontra, Stärkekontra, Negativkontra und Responsivekontra.',
          },
          {
            date: '2027-01-11',
            topic:
              'Das Law of Total Tricks — Wann darf ich weiterreizen? Wann sollte ich kontrieren und wann ist Passen die bessere Entscheidung?',
          },
          {
            date: '2027-01-18',
            topic:
              'Konventionen in der Wettbewerbsreizung — wichtige Vereinbarungen und ihre praktische Anwendung.',
          },
          {
            date: '2027-01-25',
            topic:
              'Die Bedeutung des Überrufs in der Wettbewerbsreizung — Möglichkeiten, Informationen und strategische Vorteile.',
          },
        ]}
      />
    </CoursePage>
  );
}
